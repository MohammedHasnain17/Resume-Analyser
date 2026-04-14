import { Link } from 'react-router-dom';
import { ArrowRight, Target, Zap, TrendingUp, CheckCircle2, BarChart3, Shield, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'ATS Score Analysis',
    desc: 'Get your exact match score against any job description using the same algorithms real companies use.'
  },
  {
    icon: Zap,
    title: 'Skill Gap Detection',
    desc: 'Instantly identify which skills you\'re missing and which you have — presented with visual clarity.'
  },
  {
    icon: TrendingUp,
    title: 'AI Improvement Tips',
    desc: 'Receive specific, prioritized recommendations written by AI trained on thousands of successful resumes.'
  },
  {
    icon: BarChart3,
    title: 'Visual Dashboards',
    desc: 'Interactive charts showing skill match %, resume strength, experience alignment, and more.'
  },
  {
    icon: Shield,
    title: 'Private & Secure',
    desc: 'Your resume data is encrypted and only accessible to you. We never share or sell your information.'
  },
  {
    icon: Sparkles,
    title: 'Keyword Optimization',
    desc: 'Discover the exact keywords recruiters and ATS systems are scanning for in each application.'
  }
];

const stats = [
  { value: '94%', label: 'Average ATS improvement after 3 analyses' },
  { value: '3.2×', label: 'More interview callbacks reported by users' },
  { value: '<30s', label: 'Time to get your complete analysis' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-brand-400/5 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
          <div className="text-center max-w-4xl mx-auto animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-400/10 border border-brand-400/20 text-brand-400 text-sm font-mono mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
              Powered by GPT-4 · Free to start
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Stop guessing.
              <br />
              <span className="text-gradient">Start scoring.</span>
            </h1>

            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Upload your resume, paste any job description, and get a complete
              ATS analysis with skill gaps, missing keywords, and AI-powered
              improvement suggestions — in under 30 seconds.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register" className="btn-primary text-base px-8 py-4 glow-brand">
                Analyze My Resume Free
                <ArrowRight size={18} />
              </Link>
              <Link to="/login" className="btn-secondary text-base px-8 py-4">
                Sign In
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-zinc-500">
              {['No credit card required', 'Instant results', 'PDF upload support'].map(item => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-brand-400" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Hero visual - mock UI preview */}
          <div className="mt-20 max-w-4xl mx-auto">
            <div className="card p-6 border-gradient animate-fade-in" style={{ '--bg-color': '#09090b' }}>
              <div className="grid grid-cols-3 gap-4 mb-6">
                {[
                  { label: 'ATS Score', value: '82', color: 'text-emerald-400' },
                  { label: 'Skill Match', value: '74%', color: 'text-brand-400' },
                  { label: 'Missing Skills', value: '6', color: 'text-red-400' }
                ].map(stat => (
                  <div key={stat.label} className="text-center p-4 bg-zinc-950/60 rounded-xl border border-zinc-800/50">
                    <div className={`text-3xl font-display font-bold ${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-zinc-500 mt-1 font-mono">{stat.label}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {[
                  { label: 'React.js', match: true },
                  { label: 'TypeScript', match: true },
                  { label: 'AWS', match: false },
                  { label: 'Kubernetes', match: false },
                  { label: 'Node.js', match: true },
                ].map(skill => (
                  <div key={skill.label} className="flex items-center justify-between">
                    <span className="text-sm text-zinc-400">{skill.label}</span>
                    <span className={`text-xs font-mono px-2 py-0.5 rounded-md border ${skill.match ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-red-400 bg-red-500/10 border-red-500/20'}`}>
                      {skill.match ? '✓ Matched' : '✗ Missing'}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-800/40 bg-zinc-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-3 gap-8 text-center">
            {stats.map(stat => (
              <div key={stat.value}>
                <div className="text-4xl font-display font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="section-label mb-3">Why SkillScan AI</p>
            <h2 className="text-4xl font-display font-bold text-zinc-100">
              Everything you need to land the interview
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div key={feature.title} className="card p-6 hover:border-zinc-700/60 transition-all duration-300 group stagger-item">
                <div className="w-10 h-10 rounded-xl bg-brand-400/10 border border-brand-400/20 flex items-center justify-center mb-4 group-hover:bg-brand-400/15 transition-colors">
                  <feature.icon size={18} className="text-brand-400" />
                </div>
                <h3 className="font-display font-semibold text-zinc-100 mb-2">{feature.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-zinc-800/40">
        <div className="max-w-2xl mx-auto text-center px-4">
          <h2 className="text-4xl font-display font-bold mb-4">
            Ready to optimize your resume?
          </h2>
          <p className="text-zinc-400 mb-8">
            Join thousands of job seekers getting more interviews with AI-powered resume analysis.
          </p>
          <Link to="/register" className="btn-primary text-base px-8 py-4 glow-brand mx-auto justify-center">
            Get Started — It's Free
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800/40 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-zinc-600 text-sm font-mono">
          © 2025 SkillScan AI · Built for job seekers worldwide
        </div>
      </footer>
    </div>
  );
}
