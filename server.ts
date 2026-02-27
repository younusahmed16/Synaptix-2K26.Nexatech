import express from 'express';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import db from './db';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || 'mock-key' });

  // Auth Routes
  app.post('/api/auth/register', (req, res) => {
    const { name, email, password, role, skills } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO users (name, email, password, role, skills) VALUES (?, ?, ?, ?, ?)');
      const info = stmt.run(name, email, password, role || 'student', JSON.stringify(skills || []));
      res.json({ id: info.lastInsertRowid, name, email, role, skills });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    try {
      const stmt = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?');
      const user = stmt.get(email, password) as any;
      if (user) {
        res.json({ 
          id: user.id, 
          name: user.name, 
          email: user.email, 
          role: user.role, 
          skills: JSON.parse(user.skills),
          company: user.company,
          contactPreferences: user.contactPreferences
        });
      } else {
        res.status(401).json({ error: 'Invalid credentials' });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.post('/api/auth/admin/login', (req, res) => {
    const { email, password } = req.body;
    try {
      const stmt = db.prepare("SELECT * FROM users WHERE email = ? AND password = ? AND role = 'admin'");
      const user = stmt.get(email, password) as any;
      if (user) {
        res.json({ id: user.id, name: user.name, email: user.email, role: user.role, skills: JSON.parse(user.skills) });
      } else {
        res.status(401).json({ error: 'Invalid admin credentials' });
      }
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // User Profile Routes
  app.put('/api/users/:id', (req, res) => {
    const { name, company, contactPreferences } = req.body;
    try {
      const stmt = db.prepare('UPDATE users SET name = ?, company = ?, contactPreferences = ? WHERE id = ?');
      stmt.run(name, company || '', contactPreferences || '', req.params.id);
      
      const updatedUser = db.prepare('SELECT * FROM users WHERE id = ?').get(req.params.id) as any;
      res.json({ 
        id: updatedUser.id, 
        name: updatedUser.name, 
        email: updatedUser.email, 
        role: updatedUser.role, 
        skills: JSON.parse(updatedUser.skills),
        company: updatedUser.company,
        contactPreferences: updatedUser.contactPreferences
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Opportunities Routes
  app.post('/api/opportunities', (req, res) => {
    const { recruiterId, title, company, description, requiredSkills } = req.body;
    try {
      const stmt = db.prepare('INSERT INTO opportunities (recruiterId, title, company, description, requiredSkills) VALUES (?, ?, ?, ?, ?)');
      const info = stmt.run(recruiterId, title, company, description, JSON.stringify(requiredSkills || []));
      res.json({ id: info.lastInsertRowid, title, company });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get('/api/opportunities', (req, res) => {
    try {
      const stmt = db.prepare('SELECT * FROM opportunities ORDER BY id DESC');
      const opps = stmt.all().map((o: any) => ({ ...o, requiredSkills: JSON.parse(o.requiredSkills) }));
      res.json(opps);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get('/api/opportunities/recruiter/:recruiterId', (req, res) => {
    try {
      const stmt = db.prepare('SELECT * FROM opportunities WHERE recruiterId = ? ORDER BY id DESC');
      const opps = stmt.all(req.params.recruiterId).map((o: any) => ({ ...o, requiredSkills: JSON.parse(o.requiredSkills) }));
      res.json(opps);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Matches Routes
  app.get('/api/matches/:userId', (req, res) => {
    try {
      const stmt = db.prepare(`
        SELECT m.*, o.title, o.company 
        FROM matches m 
        JOIN opportunities o ON m.opportunityId = o.id 
        WHERE m.userId = ?
        ORDER BY m.score DESC
      `);
      const matches = stmt.all(req.params.userId).map((m: any) => ({
        ...m,
        missingSkills: JSON.parse(m.missingSkills)
      }));
      res.json(matches);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get('/api/matches/opportunity/:opportunityId', (req, res) => {
    try {
      const stmt = db.prepare(`
        SELECT m.*, u.name, u.email, u.skills 
        FROM matches m 
        JOIN users u ON m.userId = u.id 
        WHERE m.opportunityId = ?
        ORDER BY m.score DESC
      `);
      const matches = stmt.all(req.params.opportunityId).map((m: any) => ({
        ...m,
        missingSkills: JSON.parse(m.missingSkills),
        skills: JSON.parse(m.skills)
      }));
      res.json(matches);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // Admin Routes
  app.get('/api/admin/students', (req, res) => {
    try {
      const stmt = db.prepare("SELECT id, name, email, role, skills FROM users WHERE role = 'student' ORDER BY id DESC");
      const students = stmt.all().map((u: any) => ({ ...u, skills: JSON.parse(u.skills) }));
      res.json(students);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  // AI Match Scoring Function Example
  async function calculateMatchScore(studentSkills: string[], requiredSkills: string[]) {
    try {
      const prompt = `
        Evaluate the match between a candidate's skills and a job's required skills.
        Candidate Skills: ${studentSkills.join(', ')}
        Required Skills: ${requiredSkills.join(', ')}
        
        Provide a JSON response with:
        - score: overall match percentage (0-100)
        - skillMatch: percentage of required skills met
        - explanation: a brief explanation of why they match and what they are missing
        - missingSkills: array of skills they need to improve
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      return JSON.parse(response.text || '{}');
    } catch (error) {
      console.error('Error calculating match:', error);
      return {
        score: 0,
        skillMatch: 0,
        explanation: "Error calculating match.",
        missingSkills: []
      };
    }
  }

  // API Route to Trigger AI Match
  app.post('/api/match', async (req, res) => {
    const { userId, opportunityId } = req.body;
    
    try {
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId) as any;
      const opp = db.prepare('SELECT * FROM opportunities WHERE id = ?').get(opportunityId) as any;

      if (!user || !opp) {
        return res.status(404).json({ error: 'User or Opportunity not found' });
      }

      // Check if match already exists
      const existingMatch = db.prepare('SELECT * FROM matches WHERE userId = ? AND opportunityId = ?').get(userId, opportunityId);
      if (existingMatch) {
        return res.json({ message: 'Match already calculated', match: existingMatch });
      }

      const matchResult = await calculateMatchScore(JSON.parse(user.skills), JSON.parse(opp.requiredSkills));
      
      const stmt = db.prepare('INSERT INTO matches (userId, opportunityId, score, skillMatch, explanation, missingSkills) VALUES (?, ?, ?, ?, ?, ?)');
      const info = stmt.run(userId, opportunityId, matchResult.score, matchResult.skillMatch, matchResult.explanation, JSON.stringify(matchResult.missingSkills || []));

      res.json({
        id: info.lastInsertRowid,
        candidate: user.name,
        opportunity: opp.title,
        matchDetails: matchResult
      });
    } catch (error: any) {
      console.error('Error calculating match:', error);
      res.status(500).json({ error: 'Failed to calculate match' });
    }
  });

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'SkillBridge AI Backend Running' });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
