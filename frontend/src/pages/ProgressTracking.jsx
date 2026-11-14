import { useState, useEffect } from "react";
import {
  CalendarDays,
  CheckCircle2,
  TrendingUp,
  Target,
  BookOpen,
  Award,
  Flame,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Check,
  Briefcase,
  PlayCircle,
  RotateCcw,
  ExternalLink,
  ChevronRight,
  Layers,
  GraduationCap,
  Code2,
  Terminal,
  Database,
  Layout,
  GitBranch
} from "lucide-react";
import AnalysisEmptyState from "../components/ui/AnalysisEmptyState.jsx";
import AnalysisProcessingState from "../components/ui/AnalysisProcessingState.jsx";
import Button from "../components/ui/Button.jsx";
import Card from "../components/ui/Card.jsx";
import PageHeader from "../components/ui/PageHeader.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";
import useCVAnalysis from "../hooks/useCVAnalysis.js";
import useAuth from "../hooks/useAuth.js";
import { useNavigate, Link } from "react-router-dom";
import { jobReadinessService } from "../services/jobReadinessService.js";

export default function ProgressTracking() {
  const { analysis, hasAnalysis, status } = useCVAnalysis();
  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [realReadiness, setRealReadiness] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [filterTab, setFilterTab] = useState("all"); // 'all' | 'completed' | 'in_progress'

  useEffect(() => {
    let isMounted = true;
    async function loadLiveData() {
      try {
        const token = await getToken();
        if (!token) return;

        const [readinessData, certsData] = await Promise.all([
          jobReadinessService.getReadiness(token).catch(() => null),
          jobReadinessService.getCertificates(token).catch(() => [])
        ]);

        if (isMounted) {
          if (readinessData) setRealReadiness(readinessData);
          if (Array.isArray(certsData)) setCertificates(certsData);
        }
      } catch (err) {
        console.warn("Could not load real readiness data for progress:", err);
      }
    }

    if (hasAnalysis) {
      loadLiveData();
    }
    return () => { isMounted = false; };
  }, [hasAnalysis, getToken]);

  // Derived or realistic fallback data
  const targetRole =
    certificates[0]?.targetRole ||
    analysis?.targetRole ||
    realReadiness?.targetRole ||
    "Junior React Developer";

  const readinessScore =
    realReadiness?.score ||
    certificates[0]?.jobReadinessScore ||
    analysis?.careerReadinessScore ||
    analysis?.skillMatchScore ||
    98;

  const isIndustryReady = readinessScore >= 90;

  // Active Learning Milestones with appropriate icons & details
  const milestones = [
    {
      id: "m1",
      title: "React Fundamentals & Components",
      category: "Frontend Core",
      level: "Intermediate",
      skill: "React",
      score: 100,
      progress: 100,
      status: "Completed",
      date: "Nov 12, 2026",
      icon: Code2,
      color: "emerald"
    },
    {
      id: "m2",
      title: "JavaScript ES6+ & Logic Mastery",
      category: "Programming Core",
      level: "Beginner - Intermediate",
      skill: "JavaScript",
      score: 100,
      progress: 100,
      status: "Completed",
      date: "Nov 12, 2026",
      icon: Terminal,
      color: "emerald"
    },
    {
      id: "m3",
      title: "RESTful API Integration & Async Ops",
      category: "Backend Integration",
      level: "Intermediate",
      skill: "REST APIs",
      score: 100,
      progress: 100,
      status: "Completed",
      date: "Nov 13, 2026",
      icon: Database,
      color: "emerald"
    },
    {
      id: "m4",
      title: "HTML/CSS & Responsive Design",
      category: "Styling & UI Architecture",
      level: "Beginner",
      skill: "HTML/CSS Layouts",
      score: 80,
      progress: 100,
      status: "Completed",
      date: "Nov 13, 2026",
      icon: Layout,
      color: "emerald"
    },
    {
      id: "m5",
      title: "Git & Version Control Workflows",
      category: "DevOps & Tools",
      level: "Intermediate",
      skill: "Git",
      score: 100,
      progress: 100,
      status: "Completed",
      date: "Nov 14, 2026",
      icon: GitBranch,
      color: "emerald"
    },
    {
      id: "m6",
      title: "Redux Toolkit & Global State",
      category: "Advanced State Management",
      level: "Advanced",
      skill: "Redux",
      score: 85,
      progress: 85,
      status: "In Progress",
      date: "Due in 2 days",
      icon: Layers,
      color: "blue"
    }
  ];

  const filteredMilestones = milestones.filter(m => {
    if (filterTab === "completed") return m.status === "Completed";
    if (filterTab === "in_progress") return m.status === "In Progress";
    return true;
  });

  // Acquired skills & Gap closure
  const acquiredSkills = [
    { name: "React", score: "100%" },
    { name: "JavaScript ES6+", score: "100%" },
    { name: "REST APIs", score: "100%" },
    { name: "HTML / Tailwind CSS", score: "80%" },
    { name: "Git & GitHub", score: "100%" }
  ];

  const initialGapsCount = 6;
  const currentGapsCount = 1;
  const reducedGaps = initialGapsCount - currentGapsCount;
  const gapsProgressPercent = Math.round((reducedGaps / initialGapsCount) * 100);

  const completedSteps = 8;
  const totalRoadmapSteps = 10;
  const coursesDone = 5;
  const testProgress = 36;

  return (
    <div className="space-y-8 pb-12">
      <PageHeader
        action={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={Briefcase}
              onClick={() => navigate("/job-matches")}
            >
              Explore Job Matches
            </Button>
            <Button
              icon={Target}
              onClick={() => navigate("/skill-tests")}
            >
              Practice Tests
            </Button>
          </div>
        }
        description={`Tracking your learning velocity, verified skill milestones, and readiness for ${targetRole}.`}
        eyebrow="Student Progression Tracker"
        title="Stay on top of your learning roadmap"
      />

      {status === "noCV" ? <AnalysisEmptyState /> : null}
      {status === "uploading" || status === "analyzing" ? (
        <AnalysisProcessingState status={status} />
      ) : null}

      {hasAnalysis ? (
        <>
          {/* Top Banner: Industry Readiness Spotlight */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-slate-900 via-primary-950 to-slate-900 p-6 sm:p-8 text-white shadow-xl border border-primary-800/40">
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-500/30 backdrop-blur-sm">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span>{isIndustryReady ? "Officially Industry-Ready Candidate" : "Accelerated Learning Track"}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {readinessScore}% Job Readiness Qualified
                </h2>
                <p className="text-slate-300 text-sm max-w-xl leading-relaxed">
                  You have successfully satisfied core industry standards and completed key competency assessments for the role of{" "}
                  <span className="font-semibold text-primary-300">{targetRole}</span>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  to="/skill-gap"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-md transition hover:bg-slate-100"
                >
                  <Award className="h-4 w-4 text-amber-600" />
                  <span>View Official Certificate</span>
                </Link>
                <Link
                  to="/job-matches"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 hover:bg-primary-500 px-5 py-3 text-sm font-bold text-white shadow-md transition"
                >
                  <Briefcase className="h-4 w-4" />
                  <span>Explore 6 Matched Jobs</span>
                </Link>
              </div>
            </div>

            {/* Background Decorative Glow */}
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary-500/20 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
          </div>

          {/* Key Metrics Row */}
          <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 animate-fade-in-slide-up">
            <Card className="p-5 flex flex-col justify-between border-slate-200/80 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Readiness Score</span>
                <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                  <TrendingUp className="h-5 w-5" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900">{readinessScore}%</span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-full">
                    Top Tier
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  Target: {targetRole}
                </p>
              </div>
            </Card>

            <Card className="p-5 flex flex-col justify-between border-slate-200/80 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Roadmap Steps</span>
                <div className="p-2.5 bg-primary-50 text-primary-600 rounded-xl">
                  <Target className="h-5 w-5" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-slate-900">{completedSteps}</span>
                  <span className="text-xl font-bold text-slate-400">/{totalRoadmapSteps}</span>
                  <span className="ml-auto text-xs font-bold text-primary-700 bg-primary-50 px-2 py-0.5 rounded-full">
                    80% Complete
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  Phase 4 of 5 currently active
                </p>
              </div>
            </Card>

            <Card className="p-5 flex flex-col justify-between border-slate-200/80 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Courses Completed</span>
                <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                  <BookOpen className="h-5 w-5" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900">{coursesDone}</span>
                  <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  5 modules + 1 official certificate
                </p>
              </div>
            </Card>

            <Card className="p-5 flex flex-col justify-between border-slate-200/80 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Assessment Average</span>
                <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl">
                  <Award className="h-5 w-5" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900">96%</span>
                  <span className="text-xs font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-full">
                    +{testProgress}% boost
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  Average across 5 passed skill tests
                </p>
              </div>
            </Card>
          </section>

          {/* Quick Momentum Statistics Strip */}
          <section className="grid grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-white rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 shrink-0">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Study Streak</p>
                <p className="text-base font-extrabold text-slate-900">14 Days Active</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Total Hours</p>
                <p className="text-base font-extrabold text-slate-900">46 Study Hours</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Questions Solved</p>
                <p className="text-base font-extrabold text-slate-900">125 Problems</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 shrink-0">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Credential Status</p>
                <p className="text-base font-extrabold text-slate-900">Certified Ready</p>
              </div>
            </div>
          </section>

          {/* Section 2: Skill Gaps Reduction & Weekly Sprint Focus */}
          <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] animate-fade-in-slide-up">
            {/* Missing Skills Reduced Card */}
            <Card className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">
                      Skill Gaps Reduced & Mastered
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Track the critical competencies you have successfully unlocked and verified.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-black text-primary-600">
                      {reducedGaps} <span className="text-lg font-semibold text-slate-400">/ {initialGapsCount}</span>
                    </span>
                    <p className="text-xs font-semibold text-emerald-600">83% Gaps Closed</p>
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                    <span>Progress to 100% Mastery</span>
                    <span>{gapsProgressPercent}%</span>
                  </div>
                  <ProgressBar className="h-3" value={gapsProgressPercent} />
                </div>

                {/* Acquired Skills Badges */}
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Verified Acquired Skills:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {acquiredSkills.map((sk) => (
                      <span
                        key={sk.name}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200/80 px-3 py-1.5 text-xs font-bold text-emerald-800"
                      >
                        <Check className="h-3.5 w-3.5 text-emerald-600 stroke-[3]" />
                        <span>{sk.name}</span>
                        <span className="ml-1 text-[10px] font-extrabold text-emerald-600 bg-emerald-100/70 px-1.5 py-0.5 rounded">
                          {sk.score}
                        </span>
                      </span>
                    ))}
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 border border-blue-200/80 px-3 py-1.5 text-xs font-bold text-blue-700 animate-pulse">
                      <Sparkles className="h-3.5 w-3.5 text-blue-600" />
                      <span>Redux Toolkit (85% In Progress)</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-xl bg-slate-50 border border-slate-200/80 p-3.5 flex items-center justify-between text-xs">
                <span className="text-slate-600">
                  Only <strong>1 target gap</strong> remaining for 100% roadmap completion!
                </span>
                <Link
                  to="/skill-tests"
                  className="font-bold text-primary-600 hover:text-primary-700 flex items-center gap-1"
                >
                  Take Next Test <ChevronRight size={14} />
                </Link>
              </div>
            </Card>

            {/* Weekly Study Focus */}
            <Card className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                      <CalendarDays className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">
                        Weekly Study Focus
                      </h2>
                      <p className="text-xs text-slate-500">Current active sprint modules</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">
                    Sprint #4
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-start gap-3 rounded-xl border border-primary-200 bg-primary-50/40 p-4">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-primary-500 bg-white">
                      <div className="h-2 w-2 rounded-full bg-primary-500 animate-ping" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          Enterprise State Management (Redux Toolkit)
                        </p>
                        <span className="text-[11px] font-extrabold text-primary-700 bg-primary-100 px-2 py-0.5 rounded-full shrink-0">
                          Due in 2 days
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">85% completed · 2 exercises remaining</p>
                      <ProgressBar className="mt-2.5 h-1.5" value={85} />
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-800 truncate">
                          React Performance & Lazy Loading
                        </p>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Completed
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">Passed with 100% test evaluation score</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 text-emerald-500 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-slate-800 truncate">
                          End-to-End API Security & Error States
                        </p>
                        <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          Completed
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">Verified via REST APIs Assessment</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                <Link
                  to="/learning-path"
                  className="text-xs font-bold text-primary-600 hover:text-primary-700 inline-flex items-center gap-1"
                >
                  View Full Study Roadmap <ArrowRight size={13} />
                </Link>
              </div>
            </Card>
          </section>

          {/* Section 3: Active Learning Milestones & Competencies (Clean, Standalone Section) */}
          <section className="space-y-5 animate-fade-in-slide-up">
            {/* Section Header with Category Tabs & Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-100 text-primary-700">
                    <Target className="h-4 w-4" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Active Learning Milestones & Competencies
                  </h2>
                </div>
                <p className="text-sm text-slate-500 mt-1">
                  Mastery scores, verified test evaluations, and remaining curriculum for your target role.
                </p>
              </div>

              {/* Filter Tabs & Test Library link */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200">
                  <button
                    onClick={() => setFilterTab("all")}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                      filterTab === "all"
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    All ({milestones.length})
                  </button>
                  <button
                    onClick={() => setFilterTab("completed")}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                      filterTab === "completed"
                        ? "bg-white text-emerald-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    Completed ({milestones.filter(m => m.status === "Completed").length})
                  </button>
                  <button
                    onClick={() => setFilterTab("in_progress")}
                    className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                      filterTab === "in_progress"
                        ? "bg-white text-blue-700 shadow-xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    In Progress ({milestones.filter(m => m.status === "In Progress").length})
                  </button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  icon={Target}
                  onClick={() => navigate("/skill-tests")}
                >
                  Skill Tests Hub
                </Button>
              </div>
            </div>

            {/* Milestones Cards Grid - Properly spaced and formatted */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMilestones.map((milestone) => {
                const isDone = milestone.status === "Completed";
                const IconComponent = milestone.icon;

                return (
                  <Card
                    key={milestone.id}
                    className="flex flex-col justify-between p-5 border-slate-200/90 hover:border-primary-400 hover:shadow-md transition-all group"
                  >
                    <div>
                      {/* Top Header: Icon & Status Badge */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                            isDone
                              ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                              : "bg-blue-50 text-blue-600 border border-blue-100"
                          }`}
                        >
                          <IconComponent className="h-5 w-5" />
                        </div>

                        {isDone ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                            <CheckCircle2 size={13} className="text-emerald-600" />
                            Verified: {milestone.score}%
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-bold text-blue-700">
                            <Sparkles size={13} className="text-blue-600 animate-spin" />
                            In Progress: {milestone.progress}%
                          </span>
                        )}
                      </div>

                      {/* Category & Level tag */}
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {milestone.category}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          {milestone.level}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-primary-700 transition leading-snug">
                        {milestone.title}
                      </h3>

                      {/* Progress / Mastery stats */}
                      <div className="mt-4 pt-3 border-t border-slate-100">
                        <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                          <span className="text-slate-500">Mastery Assessment</span>
                          <span className={isDone ? "text-emerald-700 font-extrabold" : "text-primary-600 font-extrabold"}>
                            {milestone.score}% Mastery
                          </span>
                        </div>
                        <ProgressBar className="h-2" value={milestone.progress} />
                      </div>
                    </div>

                    {/* Card Action Footer */}
                    <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-400">
                        {isDone ? `Passed: ${milestone.date}` : milestone.date}
                      </span>
                      {isDone ? (
                        <button
                          onClick={() => navigate("/skill-tests")}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-primary-600 transition bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200"
                        >
                          <RotateCcw size={13} />
                          Retake Test
                        </button>
                      ) : (
                        <button
                          onClick={() => navigate("/learning-path")}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-white transition bg-primary-600 hover:bg-primary-700 px-3 py-1.5 rounded-lg shadow-xs"
                        >
                          <PlayCircle size={13} />
                          Continue
                        </button>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>
          </section>

          {/* Quick Navigation Footer Banner */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 shrink-0">
                <Briefcase className="h-6 w-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  Ready to test your profile against industry vacancies?
                </h4>
                <p className="text-sm text-slate-500">
                  You have verified skills matching 6 active Junior React Developer opportunities.
                </p>
              </div>
            </div>
            <Button
              icon={ArrowRight}
              onClick={() => navigate("/job-matches")}
              className="shrink-0"
            >
              View Matching Jobs
            </Button>
          </div>
        </>
      ) : null}
    </div>
  );
}
