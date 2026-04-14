import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell
} from 'recharts';
import ScoreCircle from '../components/ScoreCircle';
import ProgressBar from '../components/ProgressBar';
import {
  CheckCircle2, XCircle, AlertTriangle, Lightbulb,
  TrendingUp, ArrowLeft, Target, Star, ChevronDown, ChevronUp,
  Briefcase, Building2
} from 'lucide-react';

const priorityConfig = {
  high: { color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', label: 'High Priority' },
  medium: { color: 'text-brand-400', bg: 'bg-brand-400/10', border: 'border-brand-400/20', label: 'Medium' },
  low: { color: 'text-zinc-400', bg: 'bg-zinc-500/10', border: 'border-zinc-600/20', label: 'Low' },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-zinc-900 border border-zinc-700 rounded-xl p-3 shadow-xl">
        <p className="text-zinc-300 text-sm font-medium">{label}</p>
        <p className="text-brand-400 font-mono font-bold">{payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

export default function ResultsPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedTip, setExpandedTip] = useState(null);
  const [showFullFeedback, setShowFullFeedback] = useState(false);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const res = await axios.get(`/analyze/${id}`);
        setData(res.data.analysis);
      } catch (err) {
        toast.error(err.response?.data?.error || 'Failed to load analysis');
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="spinner mx-auto" style={{ width: 40, height: 40 }} />
          <p className="text-zinc-500">Loading your analysis...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="text-zinc-400 mb-4">Analysis not found</p>
          <Link to="/dashboard" className="btn-primary">Go to Dashboard</Link>
        </div>
      </div>
    );
  }

  const radarData = [
    { subject: 'ATS', value: data.atsScore },
    { subject: 'Skills', value: data.skillMatchPercentage },
    { subject: 'Strength', value: data.resumeStrengthScore },
    { subject: 'Experience', value: data.experienceMatch },
    { subject: 'Education', value: data.educationMatch },
  ];

  const barData = [
    { name: 'ATS Score', value: data.atsScore },
    { name: 'Skill Match', value: data.skillMatchPercentage },
    { name: 'Resume Strength', value: data.resumeStrengthScore },
    { name: 'Experience', value: data.experienceMatch },
    { name: 'Education', value: data.educationMatch },
  ];

  const barColors = ['#e5c424', '#22d3ee', '#10b981', '#f97316', '#a78bfa'];

  const feedbackParagraphs = data.aiFeedback?.split('\n\n').filter(Boolean) || [];

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back nav */}
        <div className="mb-6 animate-fade-in">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors text-sm">
            <ArrowLeft size={15} />
            New Analysis
          </Link>
        </div>

        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="section-label mb-2">Analysis Results</p>
              <h1 className="text-3xl font-display font-bold text-zinc-100">
                {data.jobTitle || 'Resume Analysis'}
              </h1>
              {data.company && (
                <div className="flex items-center gap-2 mt-2 text-zinc-500">
                  <Building2 size={14} />
                  <span className="text-sm">{data.company}</span>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <Link to="/history" className="btn-secondary text-sm py-2 px-4">
                View History
              </Link>
              <Link to="/dashboard" className="btn-primary text-sm py-2 px-4">
                New Analysis
              </Link>
            </div>
          </div>
        </div>

        {/* Score Overview */}
        <div className="card p-8 mb-6 animate-slide-up" style={{ animationDelay: '0.05s' }}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
            <ScoreCircle score={data.atsScore} label="ATS Score" />
            <ScoreCircle score={data.skillMatchPercentage} label="Skill Match" />
            <ScoreCircle score={data.resumeStrengthScore} label="Resume Strength" />
            <ScoreCircle score={data.experienceMatch} label="Experience" />
            <ScoreCircle score={data.educationMatch} label="Education" />
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Bar Chart */}
          <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="font-display font-semibold text-zinc-200 mb-6 flex items-center gap-2">
              <BarChart3Icon size={16} className="text-brand-400" />
              Score Breakdown
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="name" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={index} fill={barColors[index]} fillOpacity={0.9} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Radar Chart */}
          <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <h3 className="font-display font-semibold text-zinc-200 mb-6 flex items-center gap-2">
              <Target size={16} className="text-brand-400" />
              Competency Radar
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#71717a', fontSize: 12 }} />
                <Radar
                  name="Score"
                  dataKey="value"
                  stroke="#e5c424"
                  fill="#e5c424"
                  fillOpacity={0.15}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="font-display font-semibold text-zinc-200 mb-6">Detailed Scores</h3>
          <div className="space-y-4">
            <ProgressBar value={data.atsScore} label="ATS Compatibility Score" />
            <ProgressBar value={data.skillMatchPercentage} label="Skill Match Percentage" />
            <ProgressBar value={data.resumeStrengthScore} label="Overall Resume Strength" />
            <ProgressBar value={data.experienceMatch} label="Experience Alignment" />
            <ProgressBar value={data.educationMatch} label="Education Match" />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Matched Skills */}
          <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.25s' }}>
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <h3 className="font-display font-semibold text-zinc-200">
                Matched Skills
                <span className="ml-2 text-sm font-mono text-emerald-400 font-normal">({data.matchedSkills?.length || 0})</span>
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.matchedSkills?.length > 0 ? data.matchedSkills.map((skill, i) => (
                <span key={i} className="skill-tag-match stagger-item">{skill}</span>
              )) : (
                <p className="text-sm text-zinc-600 italic">No matched skills found</p>
              )}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <div className="flex items-center gap-2 mb-5">
              <XCircle size={16} className="text-red-400" />
              <h3 className="font-display font-semibold text-zinc-200">
                Missing Skills
                <span className="ml-2 text-sm font-mono text-red-400 font-normal">({data.missingSkills?.length || 0})</span>
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.missingSkills?.length > 0 ? data.missingSkills.map((skill, i) => (
                <span key={i} className="skill-tag-missing stagger-item">{skill}</span>
              )) : (
                <p className="text-sm text-zinc-600 italic">Great! No critical missing skills.</p>
              )}
            </div>
          </div>
        </div>

        {/* Missing Keywords */}
        {data.missingKeywords?.length > 0 && (
          <div className="card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.32s' }}>
            <div className="flex items-center gap-2 mb-5">
              <AlertTriangle size={16} className="text-amber-400" />
              <h3 className="font-display font-semibold text-zinc-200">
                Missing Keywords
                <span className="ml-2 text-sm font-mono text-amber-400 font-normal">({data.missingKeywords.length})</span>
              </h3>
              <span className="text-xs text-zinc-600 ml-auto">Add these to improve ATS ranking</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.missingKeywords.map((kw, i) => (
                <span key={i} className="skill-tag-keyword stagger-item">{kw}</span>
              ))}
            </div>
          </div>
        )}

        {/* Strengths & Weaknesses */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.35s' }}>
            <div className="flex items-center gap-2 mb-5">
              <Star size={16} className="text-brand-400" />
              <h3 className="font-display font-semibold text-zinc-200">Strengths</h3>
            </div>
            <ul className="space-y-3">
              {data.strengths?.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-400 stagger-item">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.38s' }}>
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp size={16} className="text-orange-400" />
              <h3 className="font-display font-semibold text-zinc-200">Areas to Improve</h3>
            </div>
            <ul className="space-y-3">
              {data.weaknesses?.map((w, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-400 stagger-item">
                  <AlertTriangle size={14} className="text-orange-400 shrink-0 mt-0.5" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Improvement Tips */}
        {data.improvementTips?.length > 0 && (
          <div className="card p-6 mb-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-2 mb-6">
              <Lightbulb size={16} className="text-brand-400" />
              <h3 className="font-display font-semibold text-zinc-200">Improvement Action Plan</h3>
            </div>
            <div className="space-y-3">
              {data.improvementTips
                .sort((a, b) => {
                  const order = { high: 0, medium: 1, low: 2 };
                  return order[a.priority] - order[b.priority];
                })
                .map((tip, i) => {
                  const cfg = priorityConfig[tip.priority] || priorityConfig.medium;
                  const isOpen = expandedTip === i;
                  return (
                    <div key={i} className={`rounded-xl border ${cfg.border} ${cfg.bg} overflow-hidden stagger-item`}>
                      <button
                        onClick={() => setExpandedTip(isOpen ? null : i)}
                        className="w-full flex items-center justify-between p-4 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded-md border ${cfg.bg} ${cfg.border} ${cfg.color}`}>
                            {cfg.label}
                          </span>
                          <span className="text-sm font-medium text-zinc-300">{tip.category}</span>
                        </div>
                        {isOpen ? <ChevronUp size={15} className="text-zinc-500" /> : <ChevronDown size={15} className="text-zinc-500" />}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-sm text-zinc-400 border-t border-zinc-800/50 pt-3">
                          {tip.tip}
                        </div>
                      )}
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* AI Feedback */}
        <div className="card p-6 animate-slide-up" style={{ animationDelay: '0.45s' }}>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded-lg bg-brand-400 flex items-center justify-center">
              <span className="text-zinc-950 text-xs font-bold">AI</span>
            </div>
            <h3 className="font-display font-semibold text-zinc-200">AI Career Coach Feedback</h3>
          </div>
          <div className="space-y-4">
            {feedbackParagraphs.slice(0, showFullFeedback ? undefined : 2).map((para, i) => (
              <p key={i} className="text-sm text-zinc-400 leading-relaxed">{para}</p>
            ))}
          </div>
          {feedbackParagraphs.length > 2 && (
            <button
              onClick={() => setShowFullFeedback(!showFullFeedback)}
              className="mt-4 text-sm text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1"
            >
              {showFullFeedback ? (
                <><ChevronUp size={14} /> Show less</>
              ) : (
                <><ChevronDown size={14} /> Read full feedback</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Inline icon since BarChart3 might not render in all Lucide versions
const BarChart3Icon = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M3 3v18h18"/>
    <path d="M18 17V9"/>
    <path d="M13 17V5"/>
    <path d="M8 17v-3"/>
  </svg>
);
