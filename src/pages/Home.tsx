import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { BrainCircuit, CheckCircle2, ChevronRight, BarChart3, Target, ShieldCheck, ArrowRight, Star, Users, Zap } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-br from-slate-50 to-indigo-50/50 dark:from-slate-950 dark:to-indigo-950/20">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/noise/1920/1080')] opacity-[0.02] mix-blend-overlay pointer-events-none"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="max-w-2xl"
            >
              <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium mb-6">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-400 animate-pulse"></span>
                Skill-First Opportunity Matching
              </motion.div>
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]">
                Intelligent. Fair. <br />
                <span className="gradient-text">Skill-Based Matching.</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                Data-driven opportunity allocation that evaluates real competencies instead of keyword bias. We connect ambitious talent with forward-thinking companies using explainable AI.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="rounded-xl text-base h-14 px-8 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  <Link to="/discover" className="flex items-center gap-2">
                    Discover Opportunities <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl text-base h-14 px-8 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Link to="/register">Create Student Profile</Link>
                </Button>
              </motion.div>
              <motion.div variants={fadeInUp} className="mt-6 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <span>Are you hiring?</span>
                <Link to="/login" className="text-primary hover:underline font-medium flex items-center gap-1">
                  Company Login <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-3xl opacity-50 animate-pulse"></div>
              <div className="relative glass rounded-2xl p-8 shadow-2xl border border-white/40 dark:border-slate-800/60 overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <BrainCircuit className="w-64 h-64 text-primary" />
                </div>
                
                {/* Floating Skill Tags */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} className="absolute top-12 right-12 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow-md border border-slate-100 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span> React
                </motion.div>
                <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }} className="absolute bottom-24 left-8 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow-md border border-slate-100 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span> Python
                </motion.div>
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }} className="absolute top-32 left-12 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg shadow-md border border-slate-100 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span> AI/ML
                </motion.div>

                <div className="relative z-10 space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-700 pb-4">
                    <div>
                      <h3 className="font-semibold text-lg text-slate-900 dark:text-white">AI Match Analysis</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">Processing candidate profile...</p>
                    </div>
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <BrainCircuit className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { label: 'Semantic Similarity', value: 92, color: 'bg-primary' },
                      { label: 'Skill Overlap', value: 88, color: 'bg-emerald-500' },
                      { label: 'Experience Relevance', value: 75, color: 'bg-sky-500' }
                    ].map((stat, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="font-medium text-slate-700 dark:text-slate-300">{stat.label}</span>
                          <span className="text-slate-500 dark:text-slate-400">{stat.value}%</span>
                        </div>
                        <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${stat.value}%` }}
                            transition={{ duration: 1, delay: 0.5 + (i * 0.2) }}
                            className={`h-full ${stat.color} rounded-full`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 p-4 rounded-xl text-sm flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                      <p><strong>Strong Match:</strong> Candidate shows exceptional alignment in core technical requirements and demonstrates high growth potential based on recent project trajectory.</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Section */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">The Future of Hiring is Transparent</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">We replace biased keyword filtering with intelligent, explainable skill evaluation.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <BrainCircuit className="w-8 h-8 text-primary" />,
                title: 'AI Skill Matching',
                description: 'We evaluate skills with proficiency scoring and semantic embeddings, understanding context beyond just keywords.'
              },
              {
                icon: <BarChart3 className="w-8 h-8 text-emerald-500" />,
                title: 'Transparent Match Insights',
                description: 'Every match includes a detailed breakdown explaining exactly WHY it was recommended, for both sides.'
              },
              {
                icon: <ShieldCheck className="w-8 h-8 text-sky-500" />,
                title: 'Bias-Reduced Allocation',
                description: 'Blind, skill-focused evaluation prevents unfair screening and promotes genuine meritocracy.'
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="group p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">How SkillBridge Works</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">A seamless process designed to highlight your true capabilities.</p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
            
            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: '01', title: 'Create Profile', desc: 'Build your skill-first profile.' },
                { step: '02', title: 'AI Analysis', desc: 'We map your competencies.' },
                { step: '03', title: 'Smart Match', desc: 'Connect with right roles.' },
                { step: '04', title: 'Transparent Results', desc: 'See exactly why you matched.' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-white dark:bg-slate-800 border-4 border-slate-50 dark:border-slate-950 shadow-md flex items-center justify-center text-xl font-bold text-primary mb-6 relative z-10">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live Match Demo Section */}
      <section className="py-24 bg-white dark:bg-slate-950 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Explainable AI Matching</h2>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  We don't just give you a score. We show you exactly how our AI evaluated your profile against the opportunity requirements.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Identify Skill Gaps</h4>
                    <p className="text-slate-600 dark:text-slate-400">See exactly which skills you need to improve to increase your match score for specific roles.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0">
                    <Zap className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Growth Potential</h4>
                    <p className="text-slate-600 dark:text-slate-400">Our models evaluate not just what you know, but your trajectory and ability to learn new adjacent skills.</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="rounded-xl">View Sample Insights</Button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Sarah Chen</h3>
                  <p className="text-slate-500 dark:text-slate-400">Frontend Engineering Intern</p>
                </div>
                <div className="text-right">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white font-bold text-2xl shadow-lg shadow-primary/30">
                    88<span className="text-sm">%</span>
                  </div>
                  <p className="text-xs font-medium text-slate-500 mt-2 uppercase tracking-wider">Match Score</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-500 mb-1">Skill Match</p>
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white">40<span className="text-sm text-slate-500">/50%</span></p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-500 mb-1">Experience</p>
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white">20<span className="text-sm text-slate-500">/25%</span></p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-500 mb-1">Semantic Sim.</p>
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white">18<span className="text-sm text-slate-500">/15%</span></p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-500 mb-1">Growth Pot.</p>
                  <p className="text-2xl font-semibold text-slate-900 dark:text-white">10<span className="text-sm text-slate-500">/10%</span></p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-semibold text-slate-900 dark:text-white mb-4">Skill Alignment</h4>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={[
                      { subject: 'React', A: 90, fullMark: 100 },
                      { subject: 'TypeScript', A: 85, fullMark: 100 },
                      { subject: 'UI/UX', A: 75, fullMark: 100 },
                      { subject: 'Node.js', A: 60, fullMark: 100 },
                      { subject: 'Docker', A: 40, fullMark: 100 },
                    ]}>
                      <PolarGrid stroke="#e2e8f0" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 12 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Sarah" dataKey="A" stroke="#4F46E5" fill="#4F46E5" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/50 p-4 rounded-xl">
                <h4 className="text-sm font-semibold text-amber-800 dark:text-amber-400 mb-2 flex items-center gap-2">
                  <Target className="w-4 h-4" /> Skill Gap Identified
                </h4>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  Improving <strong>Docker</strong> proficiency could boost match score by +7% for this specific role.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* For Companies Section */}
      <section id="companies" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/1920/1080')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/20 to-transparent"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Find Candidates Based on <span className="text-emerald-400">Capability</span> — Not Keywords.
              </h2>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Stop losing great talent to rigid ATS filters. Our AI evaluates the true depth of a candidate's skills, experience, and potential to find the perfect fit for your team.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  'Weighted skill evaluation tailored to your needs',
                  'Skill-only blind mode to eliminate unconscious bias',
                  'Match confidence scoring for reliable shortlisting',
                  'Candidate ranking dashboard with explainable insights'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Button size="lg" className="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white border-none h-14 px-8 text-base">
                <Link to="/post-opportunity">Post an Opportunity</Link>
              </Button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 backdrop-blur-md border border-slate-700 p-6 rounded-2xl shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-4">
                <h3 className="font-semibold text-lg">Top Ranked Candidates</h3>
                <span className="text-sm text-slate-400">Frontend Role</span>
              </div>
              
              <div className="space-y-4">
                {[
                  { name: 'Sarah Chen', score: 88, skills: ['React', 'TS', 'UI/UX'] },
                  { name: 'Alex Rivera', score: 85, skills: ['Vue', 'JS', 'CSS'] },
                  { name: 'Jordan Lee', score: 82, skills: ['React', 'Node', 'AWS'] }
                ].map((candidate, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center font-bold text-slate-300">
                        {candidate.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{candidate.name}</h4>
                        <div className="flex gap-2 mt-1">
                          {candidate.skills.map(skill => (
                            <span key={skill} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-emerald-400 font-bold text-lg">{candidate.score}%</div>
                      <div className="text-xs text-slate-400">Match</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Trusted by Talent and Teams</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400">See how transparent matching is changing careers and companies.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "I finally got an interview based on what I can actually build, not just the keywords on my resume. The skill gap analysis helped me focus my learning.",
                author: "Priya Patel",
                role: "Software Engineering Student",
                avatar: "https://picsum.photos/seed/priya/100/100"
              },
              {
                quote: "SkillBridge found us a candidate who didn't have a traditional CS degree but had exactly the practical React skills we needed. Best hire this year.",
                author: "Marcus Johnson",
                role: "CTO, TechFlow Startup",
                avatar: "https://picsum.photos/seed/marcus/100/100"
              },
              {
                quote: "The explainable AI insights make my job so much easier. I can confidently present candidates to hiring managers knowing exactly why they are a match.",
                author: "Elena Rodriguez",
                role: "Senior Tech Recruiter",
                avatar: "https://picsum.photos/seed/elena/100/100"
              }
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-8 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.author} className="w-12 h-12 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{testimonial.author}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent"></div>
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/noise2/1920/1080')] opacity-10 mix-blend-overlay"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Experience Transparent Matching?</h2>
            <p className="text-xl text-white/80 mb-10">Join thousands of students and companies building the future of skill-first hiring.</p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button size="lg" className="rounded-xl bg-white text-primary hover:bg-slate-50 h-14 px-8 text-base font-semibold">
                <Link to="/register">Join as Student</Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-xl border-white/30 text-white hover:bg-white/10 h-14 px-8 text-base">
                <Link to="/login">Hire Talent</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
