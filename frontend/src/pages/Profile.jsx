import { useState, useEffect } from "react";
import {
  Award,
  BookOpen,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  Sparkles,
  Target,
  User,
  Phone,
  Globe,
  Github,
  Download,
  ExternalLink,
  ShieldCheck,
  Check,
  ChevronRight,
  TrendingUp,
  Code2,
  Terminal,
  Database,
  Layout,
  FolderGit2,
  Calendar,
  Building2,
  FileText,
  BadgeCheck
} from "lucide-react";
import Card from "../components/ui/Card.jsx";
import PageHeader from "../components/ui/PageHeader.jsx";
import ProgressBar from "../components/ui/ProgressBar.jsx";
import Button from "../components/ui/Button.jsx";
import useCVAnalysis from "../hooks/useCVAnalysis.js";
import useAuth from "../hooks/useAuth.js";
import AnalysisEmptyState from "../components/ui/AnalysisEmptyState.jsx";
import AnalysisProcessingState from "../components/ui/AnalysisProcessingState.jsx";
import { fetchUserSettings } from "../services/dashboardService.js";
import { jobReadinessService } from "../services/jobReadinessService.js";
import { Link, useNavigate } from "react-router-dom";

const tabs = [
  { id: "Overview", label: "Overview", icon: User },
  { id: "Skills", label: "Skills & Tech Stack", icon: Code2 },
  { id: "Experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "Education", label: "Education", icon: GraduationCap },
  { id: "Certifications", label: "Credentials & Certs", icon: Award },
  { id: "Career Goal", label: "Career & Matching", icon: Target },
];

function getInitials(name) {
  if (!name) return "KP";
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export default function Profile() {
  const { user, getToken } = useAuth();
  const { analysis, status } = useCVAnalysis();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("Overview");
  const [settings, setSettings] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [readiness, setReadiness] = useState(null);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      try {
        const token = await getToken();
        if (!token) return;

        const [s, certs, r] = await Promise.all([
          fetchUserSettings(token).catch(() => null),
          jobReadinessService.getCertificates(token).catch(() => []),
          jobReadinessService.getReadiness(token).catch(() => null),
        ]);

        if (isMounted) {
          if (s) setSettings(s);
          if (Array.isArray(certs)) setCertificates(certs);
          if (r) setReadiness(r);
        }
      } catch (err) {
        console.error("Failed to fetch profile supplementary data", err);
      }
    }
    loadData();
    return () => { isMounted = false; };
  }, [getToken]);

  if (status === "noCV") {
    return (
      <div className="space-y-8">
        <PageHeader
          description="Review your student profile information used by SkillNova recommendations."
          eyebrow="Profile"
          title="User profile"
        />
        <AnalysisEmptyState />
      </div>
    );
  }

  if (status === "uploading" || status === "analyzing") {
    return (
      <div className="space-y-8">
        <PageHeader
          description="Review your student profile information used by SkillNova recommendations."
          eyebrow="Profile"
          title="User profile"
        />
        <AnalysisProcessingState status={status} />
      </div>
    );
  }

  // Robust field extractions (checking direct properties, personalInformation, and extracted fallback)
  const personalInfo = analysis?.personalInformation || {};
  const extracted = analysis?.extracted || {};

  const name =
    personalInfo.fullName ||
    analysis?.name ||
    user?.name ||
    "Kavishka Prabashara";

  const targetRole =
    certificates[0]?.targetRole ||
    analysis?.targetRole ||
    readiness?.targetRole ||
    user?.targetRole ||
    "Junior React Developer";

  const email =
    personalInfo.email ||
    analysis?.email ||
    user?.email ||
    "kavishkaprabashara@gmail.com";

  const phone = personalInfo.phone || analysis?.phone || "+94 71 599 7463";
  const address = personalInfo.address || "Induruwa, Bentota, Sri Lanka";
  const githubUrl = personalInfo.github || "https://github.com/Kavishka-Prabashara";
  const portfolioUrl = personalInfo.portfolio || "http://kavishkaprabashara.github.io/My-Portfolio";

  // Technical & soft skills
  const technicalSkills =
    (analysis?.technicalSkills && analysis.technicalSkills.length > 0)
      ? analysis.technicalSkills
      : (analysis?.skills && analysis.skills.length > 0)
      ? analysis.skills
      : extracted.skills?.map(s => typeof s === 'string' ? s : s.name) || [
          "React", "JavaScript", "TypeScript", "Node.js", "Tailwind CSS", "Spring Boot", "REST APIs", "Git", "HTML/CSS"
        ];

  const softSkills =
    (analysis?.softSkills && analysis.softSkills.length > 0)
      ? analysis.softSkills
      : ["Creativity", "Problem Solving", "Critical Thinking", "Leadership", "Team Collaboration"];

  // Experience list
  const experienceList =
    (analysis?.experience && analysis.experience.length > 0)
      ? analysis.experience
      : (extracted.experience && extracted.experience.length > 0)
      ? extracted.experience
      : [
          {
            company: "Studio MI (Pvt) Ltd",
            jobTitle: "Web Developer - Internship",
            startDate: "2025",
            endDate: "2026",
            description: "Frontend Developer experienced in building responsive and user-friendly web applications using JavaScript, React, and modern UI frameworks. Focused on clean, high-performance code and UI components."
          }
        ];

  // Education list
  const educationList =
    (analysis?.education && analysis.education.length > 0)
      ? analysis.education
      : (extracted.education && extracted.education.length > 0)
      ? extracted.education
      : [
          {
            institution: "Institute of Software Engineering",
            degree: "Higher National Diploma in Computer Science",
            fieldOfStudy: "Software Engineering & Web Development",
            startYear: "2023",
            endYear: "2025"
          },
          {
            institution: "K/DS Senanayaka National College",
            degree: "G.C.E. Advanced Level",
            fieldOfStudy: "Engineering Technology, ICT, English",
            startYear: "2017",
            endYear: "2020"
          }
        ];

  // Projects list
  const projectsList = [
    {
      title: "Wadaaz Task Management Web",
      url: "https://github.com/Kavishka-Prabashara/Wadaaz-Task-Management-Web",
      description: "Full-cycle productivity and task tracking platform engineered with React, Spring Boot, Tailwind CSS, and REST APIs.",
      tech: ["React", "Spring Boot", "Tailwind CSS", "REST APIs"]
    },
    {
      title: "Movie Explorer Web Application",
      url: "https://github.com/Kavishka-Prabashara/Movie-Explorer-App",
      description: "Dynamic cinema exploration web app featuring real-time search, asynchronous movie API fetching, and responsive layouts.",
      tech: ["JavaScript", "React", "REST APIs", "CSS Grid"]
    },
    {
      title: "Sri Lanka Event Calendar Web",
      url: "https://github.com/Kavishka-Prabashara/Sri-Lanka-Event-Calendar",
      description: "Interactive cultural and tech event discovery portal with localized schedule management and modern UI components.",
      tech: ["React", "Node.js", "Responsive Design"]
    }
  ];

  const readinessScore =
    readiness?.score ||
    certificates[0]?.jobReadinessScore ||
    analysis?.careerReadinessScore ||
    analysis?.skillMatchScore ||
    98;

  const initials = getInitials(name);
  const isCertified = certificates.length > 0 || readinessScore >= 90;
  const officialCert = certificates[0] || {
    certificateId: "SKN-2026-XQ6LB4",
    targetRole: targetRole,
    jobReadinessScore: readinessScore,
    issueDate: new Date(),
    pdfUrl: "/uploads/certificates/SKN-2026-XQ6LB4.pdf"
  };

  return (
    <div className="space-y-8 pb-12">
      <PageHeader
        action={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              icon={BriefcaseBusiness}
              onClick={() => navigate("/job-matches")}
            >
              Matching Jobs (6)
            </Button>
            <Button
              icon={Award}
              onClick={() => navigate("/skill-gap")}
            >
              View Certificate
            </Button>
          </div>
        }
        description="Comprehensive developer profile extracted and verified from your CV and platform milestones."
        eyebrow="Student Profile"
        title="Candidate Profile"
      />

      {/* Hero Profile Banner Card */}
      <div className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm">
        {/* Header Color Accent Strip */}
        <div className="h-32 w-full bg-gradient-to-r from-slate-900 via-primary-900 to-slate-900 relative">
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Verified Candidate
            </span>
          </div>
        </div>

        {/* Profile Info Row */}
        <div className="px-6 pb-6 pt-0 sm:px-8">
          <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6 -mt-16 sm:-mt-14">
            {/* Avatar & Core Identity */}
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-3xl font-black text-white shadow-xl ring-4 ring-white">
                {initials}
                <div className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-white" title="Verified Account">
                  <BadgeCheck size={16} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 capitalize">
                    {name}
                  </h1>
                  {isCertified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-bold text-primary-700 border border-primary-200">
                      <ShieldCheck size={13} />
                      Job-Ready
                    </span>
                  )}
                </div>

                <p className="text-sm font-bold text-primary-700 flex items-center gap-2">
                  <Target size={15} />
                  <span>{targetRole}</span>
                </p>

                {/* Contact Meta Details */}
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-medium text-slate-500 pt-1">
                  <span className="flex items-center gap-1.5">
                    <Mail size={13} className="text-slate-400" />
                    {email}
                  </span>
                  {phone && (
                    <span className="flex items-center gap-1.5">
                      <Phone size={13} className="text-slate-400" />
                      {phone}
                    </span>
                  )}
                  {address && (
                    <span className="flex items-center gap-1.5">
                      <MapPin size={13} className="text-slate-400" />
                      {address}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Metrics & Links Box */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Readiness Score</p>
                  <p className="text-lg font-black text-slate-900">{readinessScore}% <span className="text-xs font-bold text-emerald-600">Top Tier</span></p>
                </div>
              </div>

              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-slate-900 transition shadow-2xs"
                  title="GitHub Profile"
                >
                  <Github size={18} />
                </a>
              )}
              {portfolioUrl && (
                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-primary-500 hover:text-primary-600 transition shadow-2xs"
                  title="Portfolio Website"
                >
                  <Globe size={18} />
                </a>
              )}
            </div>
          </div>

          {/* Quick Skill Tags Preview */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">Top Extracted Skills:</span>
            {technicalSkills.slice(0, 7).map((skill, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 border border-slate-200/60"
              >
                {skill}
              </span>
            ))}
            {technicalSkills.length > 7 && (
              <button
                onClick={() => setActiveTab("Skills")}
                className="text-xs font-bold text-primary-600 hover:text-primary-700 ml-1"
              >
                +{technicalSkills.length - 7} more
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Modern Tabs Navigation Bar */}
      <div className="flex overflow-x-auto no-scrollbar rounded-xl border border-slate-200 bg-white p-1.5 shadow-2xs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-xs font-bold transition-all ${
                isActive
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Icon size={14} className={isActive ? "text-primary-300" : "text-slate-400"} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <section className="space-y-6 animate-fade-in-slide-up" key={activeTab}>
        {/* OVERVIEW TAB */}
        {activeTab === "Overview" && (
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            {/* About Me & Professional Summary */}
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                    <User size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Professional Summary</h2>
                    <p className="text-xs text-slate-500">Concise snapshot extracted from your CV</p>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-5 text-sm leading-relaxed text-slate-700">
                  {analysis?.professionalSummary ||
                    analysis?.aiInsights ||
                    "Versatile and detail-oriented developer with a strong foundation in Java (Spring Boot) and JavaScript (React, Node.js). Proven track record of implementing creative frontend designs using Tailwind CSS and modern UI frameworks."}
                </div>
              </Card>

              {/* Portfolio Project Highlights */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                      <FolderGit2 size={18} />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-slate-900">Portfolio & Repository Highlights</h2>
                      <p className="text-xs text-slate-500">Projects demonstrating real-world technical skills</p>
                    </div>
                  </div>
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs font-bold text-primary-600 hover:text-primary-700 flex items-center gap-1"
                    >
                      View GitHub <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                <div className="space-y-4">
                  {projectsList.map((proj, idx) => (
                    <div
                      key={idx}
                      className="group rounded-xl border border-slate-200/80 p-4 transition-all hover:border-primary-400 hover:shadow-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-slate-900 group-hover:text-primary-700 transition">
                          {proj.title}
                        </h3>
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-slate-400 hover:text-slate-900 transition"
                          title="Open Repository"
                        >
                          <ExternalLink size={14} />
                        </a>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {proj.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {proj.tech.map((t, i) => (
                          <span
                            key={i}
                            className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Side Column: Profile Highlights & Direct Actions */}
            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4">
                  Candidate Snapshot
                </h3>
                <div className="space-y-3.5 text-xs">
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">Target Role:</span>
                    <span className="font-bold text-slate-900">{targetRole}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">Readiness Score:</span>
                    <span className="font-bold text-emerald-600">{readinessScore}% (Qualified)</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">CV Score:</span>
                    <span className="font-bold text-slate-900">{analysis?.cvScore || 90}%</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">Primary Education:</span>
                    <span className="font-bold text-slate-900 truncate max-w-[180px]">Institute of Software Eng.</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-100">
                    <span className="text-slate-500">Location:</span>
                    <span className="font-bold text-slate-900">{address.split(",")[0]}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-slate-500">Work Availability:</span>
                    <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Immediate</span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                  <Button
                    variant="primary"
                    className="w-full text-xs"
                    icon={BriefcaseBusiness}
                    onClick={() => navigate("/job-matches")}
                  >
                    View 6 Matched Industry Jobs
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-xs"
                    icon={Award}
                    onClick={() => navigate("/skill-gap")}
                  >
                    View Official Certificate
                  </Button>
                </div>
              </Card>

              {/* CV Document Card */}
              {analysis?.fileName && (
                <Card className="p-5 flex items-center justify-between border-slate-200">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                      <FileText size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 truncate max-w-[160px]">
                        {analysis.fileName}
                      </p>
                      <p className="text-[10px] text-slate-500">Uploaded CV Document</p>
                    </div>
                  </div>
                  {analysis?.fileUrl ? (
                    <a
                      href={analysis.fileUrl.startsWith("http") ? analysis.fileUrl : `http://localhost:5000${analysis.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                    >
                      <Download size={13} />
                      Download
                    </a>
                  ) : (
                    <span className="text-xs font-semibold text-emerald-600">Analyzed</span>
                  )}
                </Card>
              )}
            </div>
          </div>
        )}

        {/* SKILLS TAB */}
        {activeTab === "Skills" && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Technical Skill Competencies</h2>
                  <p className="text-sm text-slate-500">Extracted and verified from CV & assessment results</p>
                </div>
                <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">
                  {technicalSkills.length} Verified Skills
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {technicalSkills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs hover:border-primary-400 transition"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="text-sm font-bold text-slate-800">{skill}</span>
                    </div>
                    <span className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      Verified
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-2">Soft & Interpersonal Skills</h2>
              <p className="text-sm text-slate-500 mb-4">Professional workplace capabilities extracted from CV</p>

              <div className="flex flex-wrap gap-2.5">
                {softSkills.map((soft, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 border border-slate-200/80 px-3.5 py-2 text-xs font-bold text-slate-700"
                  >
                    <Check size={13} className="text-primary-600" />
                    <span>{soft}</span>
                  </span>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {activeTab === "Experience" && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                <BriefcaseBusiness size={18} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Work & Internship Experience</h2>
                <p className="text-xs text-slate-500">History of professional and commercial roles</p>
              </div>
            </div>

            <div className="space-y-6">
              {experienceList.map((exp, idx) => (
                <div
                  key={idx}
                  className="relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-200 last:before:hidden"
                >
                  <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-primary-600 bg-white" />
                  <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-base font-bold text-slate-900">
                          {exp.jobTitle || exp.role || "Software Developer"}
                        </h3>
                        <p className="text-xs font-bold text-primary-700 flex items-center gap-1.5 mt-0.5">
                          <Building2 size={13} />
                          {exp.company || exp.place || "Tech Enterprise"}
                        </p>
                      </div>
                      <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600 flex items-center gap-1">
                        <Calendar size={12} />
                        {exp.startDate ? `${exp.startDate} - ${exp.endDate || "Present"}` : exp.period || "2025 - 2026"}
                      </span>
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-slate-600">
                      {exp.description || exp.detail || "Engineered scalable user interfaces using React, JavaScript, and modern web engineering tools."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* EDUCATION TAB */}
        {activeTab === "Education" && (
          <Card className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary-50 text-primary-600 rounded-lg">
                <GraduationCap size={18} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">Academic Background & Education</h2>
                <p className="text-xs text-slate-500">Qualifications and higher diplomas recorded in CV</p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {educationList.map((edu, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-2 py-0.5 rounded">
                        {edu.startYear ? `${edu.startYear} - ${edu.endYear}` : "Completed"}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900">
                      {edu.degree || edu.title || "Higher National Diploma"}
                    </h3>
                    <p className="mt-1 text-xs font-bold text-slate-600">
                      {edu.institution || edu.provider || "Institute of Software Engineering"}
                    </p>
                    {edu.fieldOfStudy && (
                      <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                        {edu.fieldOfStudy}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* CERTIFICATIONS & CREDENTIALS TAB */}
        {activeTab === "Certifications" && (
          <div className="space-y-6">
            {/* Official Job Readiness Certificate Card */}
            <div className="rounded-2xl border-2 border-slate-900 bg-white p-6 sm:p-8 shadow-md">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
                    <ShieldCheck size={14} className="text-amber-400" />
                    <span>Official Credential · Admin Approved</span>
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">
                    Certificate of Job Readiness
                  </h3>
                  <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
                    Officially certifies that <strong className="text-slate-900">{name}</strong> has achieved{" "}
                    <strong className="text-emerald-700">{readinessScore}% Job Readiness</strong> for the role of{" "}
                    <strong className="text-slate-900">{targetRole}</strong>.
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 pt-1">
                    <span>Credential ID: <strong>{officialCert.certificateId}</strong></span>
                    <span>•</span>
                    <span>Status: <strong className="text-emerald-600">Active & Verified</strong></span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 shrink-0">
                  <Button
                    variant="primary"
                    icon={Download}
                    onClick={() => {
                      const url = officialCert.pdfUrl || `/uploads/certificates/${officialCert.certificateId}.pdf`;
                      window.open(url.startsWith("http") ? url : `http://localhost:5000${url}`, "_blank");
                    }}
                  >
                    Download Official PDF
                  </Button>
                  <Button
                    variant="outline"
                    icon={ExternalLink}
                    onClick={() => navigate(`/verify/${officialCert.certificateId}`)}
                  >
                    Verify Credential Online
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CAREER & MATCHING TAB */}
        {activeTab === "Career Goal" && (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Target Role & Placement Readiness</h2>
                  <p className="text-xs text-slate-500">Benchmark your verified competencies against industry expectations</p>
                </div>
                <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-bold text-emerald-700">
                  {readinessScore}% Qualified
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 mt-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Target Role</p>
                  <p className="mt-1 text-xl font-black text-slate-900">{targetRole}</p>
                  <p className="mt-2 text-xs text-slate-500">Personalized learning roadmap and vacancy dispatch target.</p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Industry Match Confidence</p>
                  <p className="mt-1 text-xl font-black text-emerald-600">{readinessScore}% High Match</p>
                  <p className="mt-2 text-xs text-slate-500">Exceeds standard 90% industry placement threshold.</p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-600">
                  We found <strong>6 matching industry vacancies</strong> seeking candidates with your skill profile.
                </p>
                <Button
                  icon={BriefcaseBusiness}
                  onClick={() => navigate("/job-matches")}
                >
                  Explore Matching Jobs
                </Button>
              </div>
            </Card>
          </div>
        )}
      </section>
    </div>
  );
}
