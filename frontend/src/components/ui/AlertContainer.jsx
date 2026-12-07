import { useEffect, useState } from "react";
import { useAlert } from "../../context/AlertContext.jsx";
import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from "lucide-react";

const iconMap = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const colorMap = {
  success: {
    bg: "bg-emerald-50 border-emerald-200",
    text: "text-emerald-800",
    icon: "text-emerald-500",
    progress: "bg-emerald-500",
    close: "text-emerald-400 hover:text-emerald-600",
  },
  error: {
    bg: "bg-red-50 border-red-200",
    text: "text-red-800",
    icon: "text-red-500",
    progress: "bg-red-500",
    close: "text-red-400 hover:text-red-600",
  },
  warning: {
    bg: "bg-amber-50 border-amber-200",
    text: "text-amber-800",
    icon: "text-amber-500",
    progress: "bg-amber-500",
    close: "text-amber-400 hover:text-amber-600",
  },
  info: {
    bg: "bg-blue-50 border-blue-200",
    text: "text-blue-800",
    icon: "text-blue-500",
    progress: "bg-blue-500",
    close: "text-blue-400 hover:text-blue-600",
  },
};

function AlertItem({ alert, onRemove }) {
  const [isExiting, setIsExiting] = useState(false);
  const [progress, setProgress] = useState(100);
  const colors = colorMap[alert.type] || colorMap.info;
  const Icon = iconMap[alert.type] || Info;
  const duration = 10000;

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
      if (remaining <= 0) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  function handleClose() {
    setIsExiting(true);
    setTimeout(() => onRemove(alert.id), 300);
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border shadow-lg transition-all duration-300 ${
        isExiting ? "translate-x-full opacity-0" : "translate-x-0 opacity-100"
      } ${colors.bg}`}
      style={{ animation: isExiting ? "none" : "slideInRight 0.4s ease-out" }}
    >
      <div className="flex items-start gap-3.5 px-5 py-4">
        <Icon className={`mt-0.5 h-6 w-6 flex-shrink-0 ${colors.icon}`} />
        <p className={`flex-1 text-base font-medium leading-snug ${colors.text}`}>{alert.message}</p>
        <button onClick={handleClose} className={`flex-shrink-0 ${colors.close}`}>
          <X className="h-5 w-5" />
        </button>
      </div>
      {/* Progress bar showing 10s countdown */}
      <div className="h-1.5 w-full bg-black/5">
        <div
          className={`h-full transition-all duration-100 ease-linear ${colors.progress}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

export default function AlertContainer() {
  const { alerts, removeAlert } = useAlert();

  if (alerts.length === 0) return null;

  return (
    <>
      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
      <div className="fixed top-28 right-5 z-[9999] flex w-[28rem] max-w-[calc(100vw-2rem)] flex-col gap-3">
        {alerts.map((alert) => (
          <AlertItem key={alert.id} alert={alert} onRemove={removeAlert} />
        ))}
      </div>
    </>
  );
}
