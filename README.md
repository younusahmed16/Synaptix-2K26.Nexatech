# SkillBridge AI

SkillBridge AI is a smart, transparent, skill-first opportunity matching platform. It connects ambitious talent with forward-thinking companies using explainable AI to evaluate real competencies instead of keyword bias.

## Features

- **AI Skill Matching**: Evaluates skills with proficiency scoring and semantic embeddings.
- **Transparent Match Insights**: Every match includes a detailed breakdown explaining exactly WHY it was recommended.
- **Bias-Reduced Allocation**: Blind, skill-focused evaluation prevents unfair screening.
- **Student Dashboard**: View recommended matches, skill gap analysis, and profile completion.
- **Recruiter Dashboard**: Manage active opportunities and discover top-ranked candidates.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion, Recharts, Lucide React
- **Backend**: Express, Node.js
- **Database**: SQLite (via `better-sqlite3`)
- **AI**: Gemini API (@google/genai)

## How to Run Locally on Your Laptop

To run this project as a real website on your own laptop, follow these steps:

### Prerequisites
1. Install [Node.js](https://nodejs.org/) (v18 or higher recommended).
2. Get a free [Gemini API Key](https://aistudio.google.com/app/apikey).

### Setup Instructions

1. **Clone or Download the Project**:
   Download all the files in this project to a folder on your laptop.

2. **Install Dependencies**:
   Open a terminal in the project folder and run:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a file named `.env` in the root folder (next to `package.json`) and add your Gemini API Key:
   ```env
   GEMINI_API_KEY="your_api_key_here"
   ```

4. **Run the Development Server**:
   In your terminal, run:
   ```bash
   npm run dev
   ```
   This command starts both the Express backend (which connects to the SQLite database) and the Vite frontend.

5. **Open in Browser**:
   Open your web browser and navigate to:
   ```
   http://localhost:3000
   ```

### How to Test the Flow
1. **Register as a Recruiter**: Go to `/register`, select "Recruiter", and create an account.
2. **Post an Opportunity**: From the recruiter dashboard, click "Post New Opportunity" and add a job with required skills (e.g., "React, TypeScript, Node.js").
3. **Register as a Student**: Open an incognito window or log out, go to `/register`, select "Student", and enter your skills (e.g., "React, JavaScript, CSS").
4. **Calculate Match**: On the student dashboard, you will see the opportunity. Click "Calculate Match". The backend will use the Gemini API to compare your skills with the job requirements and generate a score and explanation!
5. **View Candidates**: Log back in as the recruiter, click on the opportunity, and you will see the student ranked with their AI match score.

## Deployment

To deploy this to a production server (like Vercel, Render, or Heroku):

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Start the Production Server**:
   ```bash
   npm start
   ```

## Pitch

SkillBridge AI revolutionizes hiring by replacing biased keyword filtering with intelligent, explainable skill evaluation. We connect ambitious talent with forward-thinking companies using data-driven opportunity allocation that evaluates real competencies. Our transparent match insights explain exactly why a candidate is recommended, highlighting skill overlap, experience relevance, and growth potential, ensuring a fair and meritocratic hiring process.
