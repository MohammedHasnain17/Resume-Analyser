import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  History, ChevronRight, Trash2, LayoutDashboard,
  Target, Calendar, Building2, TrendingUp
} from 'lucide-react';

const ScoreBadge = ({ score }) => {
  const color = score >= 80 ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    : score >= 65 ? 'text-brand-400 bg-brand-400/10 border-brand-400/20'
    : score >= 50 ? 'text-orange-400 bg-orange-500/10 border-orange-500/20'
    : 'text-red-400 bg-red-500/10 border-red-500/20';

  return (
    <span className={`text-sm font-mono font-bold px-2.5 py-1 rounded-lg border ${color}`}>
      {score}
    </span>
  );
};

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);

  const fetchHistory = async (p = 1) => {
    try {
      const res = await axios.get(`/history?page=${p}&limit=10`);
      setAnalyses(res.data.analyses);
      setPagination(res.data.pagination);
    } catch (err) {
      toast.error('Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(page);
  }, [page]);

  const handleDelete = async (id) => {
    if (!confirm('Delete this analysis?')) return;
    setDeleting(id);
    try {
      await axios.delete(`/history/${id}`);
      setAnalyses(prev => prev.filter(a => a._id !== id));
      toast.success('Analysis deleted');
    } catch (err) {
      toast.error('Failed to delete');
    } finally {
      setDeleting(null);
    }
  };

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="spinner" style={{ width: 32, height: 32 }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up flex items-center justify-between">
          <div>
            <p className="section-label mb-2">Analysis History</p>
            <h1 className="text-3xl font-display font-bold text-zinc-100">Past Analyses</h1>
            {pagination && (
              <p className="text-zinc-500 mt-1 text-sm">{pagination.total} total analyses</p>
            )}
          </div>
          <Link to="/dashboard" className="btn-primary text-sm py-2 px-4">
            <LayoutDashboard size={15} />
            New Analysis
          </Link>
        </div>

        {analyses.length === 0 ? (
          <div className="card p-16 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-2xl bg-zinc-800 flex items-center justify-center mx-auto mb-4">
              <History size={24} className="text-zinc-600" />
            </div>
            <h3 className="font-display font-semibold text-zinc-400 mb-2">No analyses yet</h3>
            <p className="text-zinc-600 text-sm mb-6">
              Upload your resume and start analyzing job descriptions to see results here.
            </p>
            <Link to="/dashboard" className="btn-primary justify-center mx-auto">
              Start Analyzing
              <ChevronRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {analyses.map((analysis, i) => (
              <div
                key={analysis._id}
                className="card p-5 hover:border-zinc-700/60 transition-all duration-200 animate-slide-up stagger-item"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <ScoreBadge score={analysis.atsScore} />
                      <h3 className="font-display font-semibold text-zinc-200 truncate">
                        {analysis.jobTitle || 'Resume Analysis'}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
                      {analysis.company && (
                        <span className="flex items-center gap-1">
                          <Building2 size={11} />
                          {analysis.company}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Calendar size={11} />
                        {formatDate(analysis.createdAt)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target size={11} />
                        Skill match: <span className="font-mono text-zinc-400 ml-0.5">{analysis.skillMatchPercentage}%</span>
                      </span>
                      <span className="flex items-center gap-1">
                        <TrendingUp size={11} />
                        {analysis.matchedSkills?.length || 0} matched · {analysis.missingSkills?.length || 0} missing
                      </span>
                    </div>

                    {/* Mini progress bar */}
                    <div className="mt-3 h-1.5 bg-zinc-800 rounded-full overflow-hidden w-48">
                      <div
                        className={`h-full rounded-full transition-all ${
                          analysis.atsScore >= 80 ? 'bg-emerald-500'
                          : analysis.atsScore >= 65 ? 'bg-brand-400'
                          : analysis.atsScore >= 50 ? 'bg-orange-500'
                          : 'bg-red-500'
                        }`}
                        style={{ width: `${analysis.atsScore}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleDelete(analysis._id)}
                      disabled={deleting === analysis._id}
                      className="p-2 rounded-lg text-zinc-600 hover:text-red-400 hover:bg-red-400/10 transition-all"
                      title="Delete"
                    >
                      {deleting === analysis._id
                        ? <div className="spinner" style={{ width: 16, height: 16 }} />
                        : <Trash2 size={15} />
                      }
                    </button>
                    <Link
                      to={`/results/${analysis._id}`}
                      className="flex items-center gap-1.5 text-sm text-brand-400 hover:text-brand-300 transition-colors px-3 py-2 rounded-lg hover:bg-brand-400/5"
                    >
                      View <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {pagination && pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-secondary text-sm py-2 px-4 disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm text-zinc-500 font-mono">
                  {page} / {pagination.pages}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(pagination.pages, p + 1))}
                  disabled={!pagination.hasMore}
                  className="btn-secondary text-sm py-2 px-4 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
