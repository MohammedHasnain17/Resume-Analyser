import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  Upload, FileText, Briefcase, Sparkles, X, CheckCircle,
  AlertCircle, ChevronRight, Info
} from 'lucide-react';

const MAX_JD_CHARS = 5000;

export default function DashboardPage() {
  const { user, updateUserCount } = useAuth();
  const navigate = useNavigate();

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [jobDescription, setJobDescription] = useState('');
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const fileInputRef = useRef();

  const handleFileSelect = useCallback(async (file) => {
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('File too large. Maximum 5MB allowed.');
      return;
    }

    setResumeFile(file);
    setFileName(file.name);
    setUploading(true);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const res = await axios.post('/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setResumeText(res.data.resumeText);
      setWordCount(res.data.wordCount);
      toast.success(`Resume parsed! ${res.data.wordCount} words extracted.`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to parse PDF');
      setResumeFile(null);
      setFileName('');
    } finally {
      setUploading(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  }, [handleFileSelect]);

  const handleAnalyze = async () => {
    if (!resumeText) {
      toast.error('Please upload your resume first');
      return;
    }
    if (!jobDescription.trim()) {
      toast.error('Please paste a job description');
      return;
    }
    if (jobDescription.trim().length < 50) {
      toast.error('Job description is too short. Please paste the full JD.');
      return;
    }

    setAnalyzing(true);
    try {
      const res = await axios.post('/analyze', {
        resumeText,
        jobDescription: jobDescription.trim(),
        fileName
      });

      updateUserCount();
      toast.success('Analysis complete!');
      navigate(`/results/${res.data.analysisId}`);
    } catch (err) {
      const error = err.response?.data?.error || 'Analysis failed. Please try again.';
      toast.error(error);
    } finally {
      setAnalyzing(false);
    }
  };

  const clearResume = () => {
    setResumeFile(null);
    setResumeText('');
    setFileName('');
    setWordCount(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const isReady = resumeText && jobDescription.trim().length >= 50;

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 animate-slide-up">
          <p className="section-label mb-2">Dashboard</p>
          <h1 className="text-3xl font-display font-bold text-zinc-100">
            Analyze Your Resume
          </h1>
          <p className="text-zinc-500 mt-2">
            Upload your resume and paste a job description to get your ATS score and improvement plan.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Resume Upload */}
          <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center gap-2 mb-4">
              <FileText size={16} className="text-brand-400" />
              <h2 className="font-display font-semibold text-zinc-200">Your Resume</h2>
            </div>

            {!resumeText ? (
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => fileInputRef.current?.click()}
                className={`card p-8 border-dashed cursor-pointer transition-all duration-200 min-h-[280px] flex flex-col items-center justify-center text-center
                  ${dragOver
                    ? 'border-brand-400/60 bg-brand-400/5'
                    : 'hover:border-zinc-700 hover:bg-zinc-800/30'
                  }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={e => handleFileSelect(e.target.files[0])}
                />

                {uploading ? (
                  <div className="flex flex-col items-center gap-3">
                    <div className="spinner" style={{ width: 32, height: 32 }} />
                    <p className="text-zinc-400">Parsing your PDF...</p>
                  </div>
                ) : (
                  <>
                    <div className="w-16 h-16 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4">
                      <Upload size={24} className="text-zinc-400" />
                    </div>
                    <p className="font-medium text-zinc-300 mb-1">
                      {dragOver ? 'Drop it here!' : 'Drop your PDF here'}
                    </p>
                    <p className="text-sm text-zinc-500 mb-4">or click to browse files</p>
                    <span className="text-xs font-mono text-zinc-600 bg-zinc-900 px-3 py-1 rounded-lg border border-zinc-800">
                      PDF only · Max 5MB
                    </span>
                  </>
                )}
              </div>
            ) : (
              <div className="card p-5 min-h-[280px]">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                      <CheckCircle size={18} className="text-emerald-400" />
                    </div>
                    <div>
                      <p className="font-medium text-zinc-200 text-sm">{fileName}</p>
                      <p className="text-xs text-zinc-500 font-mono">{wordCount} words extracted</p>
                    </div>
                  </div>
                  <button
                    onClick={clearResume}
                    className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-zinc-300 transition-all"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="bg-zinc-950/60 rounded-xl p-4 max-h-48 overflow-y-auto border border-zinc-800/50">
                  <p className="text-xs text-zinc-500 font-mono leading-relaxed whitespace-pre-wrap">
                    {resumeText.slice(0, 600)}
                    {resumeText.length > 600 && '...\n\n[Full resume extracted]'}
                  </p>
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-4 text-xs text-zinc-500 hover:text-zinc-300 transition-colors flex items-center gap-1"
                >
                  <Upload size={12} /> Upload different file
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={e => handleFileSelect(e.target.files[0])}
                />
              </div>
            )}
          </div>

          {/* Job Description */}
          <div className="animate-slide-up" style={{ animationDelay: '0.15s' }}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-brand-400" />
                <h2 className="font-display font-semibold text-zinc-200">Job Description</h2>
              </div>
              <span className="text-xs font-mono text-zinc-600">
                {jobDescription.length}/{MAX_JD_CHARS}
              </span>
            </div>

            <textarea
              className="input-field min-h-[280px] resize-none font-mono text-sm leading-relaxed"
              placeholder="Paste the full job description here...

Example:
We are looking for a Senior Software Engineer to join our team. The ideal candidate will have:
• 5+ years of experience with React.js
• Strong knowledge of Node.js and REST APIs
• Experience with AWS services
• TypeScript proficiency
..."
              value={jobDescription}
              onChange={e => {
                if (e.target.value.length <= MAX_JD_CHARS) {
                  setJobDescription(e.target.value);
                }
              }}
            />

            {jobDescription.length > 0 && jobDescription.length < 50 && (
              <p className="mt-2 text-xs text-orange-400 flex items-center gap-1">
                <AlertCircle size={12} />
                Please paste the full job description for accurate analysis
              </p>
            )}
          </div>
        </div>

        {/* Analyze Button */}
        <div className="mt-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="card p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info size={16} className="text-zinc-500 mt-0.5 shrink-0" />
              <p className="text-sm text-zinc-500">
                Analysis uses AI to compare your resume against the JD and generate a detailed report.
                <br />
                <span className="text-zinc-600">Takes about 15–30 seconds.</span>
              </p>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={!isReady || analyzing}
              className="btn-primary px-8 py-4 shrink-0 text-base"
              style={isReady ? { boxShadow: '0 0 30px rgba(228, 196, 36, 0.2)' } : {}}
            >
              {analyzing ? (
                <>
                  <div className="spinner" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={18} />
                  Analyze Resume
                  <ChevronRight size={16} />
                </>
              )}
            </button>
          </div>

          {!isReady && (
            <div className="mt-3 flex gap-4 text-xs text-zinc-600 justify-center">
              <span className={`flex items-center gap-1 ${resumeText ? 'text-emerald-500' : ''}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${resumeText ? 'bg-emerald-500' : 'bg-zinc-700'}`} />
                Resume uploaded
              </span>
              <span className={`flex items-center gap-1 ${jobDescription.length >= 50 ? 'text-emerald-500' : ''}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${jobDescription.length >= 50 ? 'bg-emerald-500' : 'bg-zinc-700'}`} />
                Job description added
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
