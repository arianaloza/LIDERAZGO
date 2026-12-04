import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  GraduationCap,
  Layers,
  Minimize2,
  RefreshCw,
  Send,
  Shield,
  Sparkles,
  Terminal,
  Timer,
  UserCheck,
} from "lucide-react";
import Logo from "../../shared/Logo";
import FormulaSheetModal from "./FormulaSheetModal";
import ChapterPracticeModal from "./ChapterPracticeModal";
import ChapterSandboxModal from "./ChapterSandboxModal";

export type RetoTheme = "tortuga" | "matrix" | "cyber";

export const THEME_STYLES: Record<
  RetoTheme,
  {
    bgMain: string;
    bgCard: string;
    bgCardSubtle: string;
    accentText: string;
    accentBg: string;
    accentBgLight: string;
    badgeClass: string;
    accentBorder: string;
    buttonActive: string;
    sliderAccent: string;
    titleGradient: string;
    progressBar: string;
  }
> = {
  tortuga: {
    bgMain: "bg-[#0B1512] text-[#F1F5F9]",
    bgCard: "bg-[#0d1e19] border border-emerald-500/20 shadow-[0_4px_24px_rgba(16,185,129,0.06)]",
    bgCardSubtle: "bg-[#071310] border border-emerald-500/15",
    accentText: "text-emerald-400",
    accentBg: "bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]",
    accentBgLight: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    badgeClass: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30",
    accentBorder: "border-emerald-500/30",
    buttonActive: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/50 shadow-[inset_0_0_12px_rgba(16,185,129,0.2)]",
    sliderAccent: "accent-emerald-500",
    titleGradient: "from-emerald-300 via-emerald-400 to-teal-400",
    progressBar: "bg-gradient-to-r from-emerald-500 to-teal-400",
  },
  matrix: {
    bgMain: "bg-black text-[#00FF66] font-mono",
    bgCard: "bg-black border border-[#00FF66]/40 shadow-[0_0_24px_rgba(0,255,102,0.12)]",
    bgCardSubtle: "bg-zinc-950 border border-[#00FF66]/20",
    accentText: "text-[#00FF66]",
    accentBg: "bg-[#00FF66] hover:bg-[#33FF88] text-black font-black shadow-[0_0_20px_rgba(0,255,102,0.3)]",
    accentBgLight: "bg-[#00FF66]/10 text-[#00FF66] border border-[#00FF66]/30",
    badgeClass: "bg-black text-[#00FF66] border border-[#00FF66]/50 font-mono",
    accentBorder: "border-[#00FF66]/40",
    buttonActive: "bg-[#00FF66]/20 text-[#00FF66] border border-[#00FF66]/70 shadow-[inset_0_0_12px_rgba(0,255,102,0.25)]",
    sliderAccent: "accent-[#00FF66]",
    titleGradient: "from-[#00FF66] via-green-400 to-emerald-400",
    progressBar: "bg-[#00FF66]",
  },
  cyber: {
    bgMain: "bg-[#030612] text-[#E0E7FF]",
    bgCard: "bg-[#080D26]/90 backdrop-blur-md border border-[#00D2FF]/30 shadow-[0_0_25px_rgba(0,210,255,0.08)]",
    bgCardSubtle: "bg-[#050818] border border-[#00D2FF]/20",
    accentText: "text-[#00D2FF]",
    accentBg: "bg-[#00D2FF] hover:bg-[#33E2FF] text-[#030612] font-black shadow-[0_0_20px_rgba(0,210,255,0.4)]",
    accentBgLight: "bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/30",
    badgeClass: "bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/30",
    accentBorder: "border-[#00D2FF]/30",
    buttonActive: "bg-[#00D2FF]/20 text-[#00D2FF] border border-[#00D2FF]/60 shadow-[inset_0_0_12px_rgba(0,210,255,0.25)]",
    sliderAccent: "accent-[#00D2FF]",
    titleGradient: "from-[#00D2FF] via-cyan-300 to-indigo-400",
    progressBar: "bg-gradient-to-r from-[#00D2FF] to-indigo-400",
  },
};

export interface TutorialStep {
  side: "left" | "right" | "all";
  title: string;
  instruction: string;
}

export interface MissionTheory {
  concept: string;
  exampleTitle: string;
  exampleSteps: string[];
}

export interface MissionExplanation {
  why: string;
  realWorld: string;
}

export interface MissionConfig {
  id: string;
  title: string;
  shortTitle: string;
  bookRef: string;
  formula: string;
  objective: string;
  hint: string;
  theory?: MissionTheory;
  tutorialSteps?: TutorialStep[];
  explanation?: MissionExplanation;
  completed: boolean;
  icon: React.ReactNode;
}

export interface RetoCommonProps {
  onBack?: () => void;
  userEmail?: string;
  studentId?: string;
  studentName?: string;
  initialTheme?: RetoTheme;
  onSuccessCompletion?: (points: number) => void;
  onProgresoMisiones?: (resueltas: number, total: number) => void;
}

interface RetoShellProps extends RetoCommonProps {
  capitulo: number;
  titulo: string;
  subtitulo: string;
  quizTitle: string;
  heroIcon: React.ReactNode;
  missions: MissionConfig[];
  activeMissionIndex: number;
  onSelectMission: (idx: number) => void;
  theme: RetoTheme;
  onThemeChange: (t: RetoTheme) => void;
  children: React.ReactNode;
}

interface GuideContextValue {
  activeSide: "left" | "right" | "all" | null;
  stepTitle: string | null;
  stepNumber: number | null;
}

const GuideContext = createContext<GuideContextValue>({
  activeSide: null,
  stepTitle: null,
  stepNumber: null,
});

export function useRetoGuide() {
  return useContext(GuideContext);
}

export function RetoPanel({
  side,
  className = "",
  children,
}: {
  side: "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  const { activeSide, stepTitle, stepNumber } = useRetoGuide();
  const ref = useRef<HTMLDivElement>(null);
  const isHighlighted = activeSide === side || activeSide === "all";

  useEffect(() => {
    if (isHighlighted && ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [isHighlighted, stepNumber]);

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-300 ${className} ${
        isHighlighted
          ? "ring-4 ring-amber-400/90 shadow-[0_0_35px_rgba(251,191,36,0.35)] z-10"
          : ""
      }`}
    >
      {isHighlighted && stepTitle && (
        <div className="mb-3 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-400 text-black text-xs font-black shadow-md animate-pulse">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>
            Paso {stepNumber}: {stepTitle}
          </span>
        </div>
      )}
      {children}
    </div>
  );
}

export function playAchievementSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.08);
      osc.stop(ctx.currentTime + idx * 0.08 + 0.35);
    });
  } catch {
    // Audio no disponible
  }
}

export default function RetoShell({
  capitulo,
  titulo,
  subtitulo,
  quizTitle,
  heroIcon,
  missions,
  activeMissionIndex,
  onSelectMission,
  theme,
  onThemeChange,
  onBack,
  studentId = "STU-001",
  studentName = "Sofía Ramos Ortiz",
  onSuccessCompletion,
  onProgresoMisiones,
  children,
}: RetoShellProps) {
  const styles = THEME_STYLES[theme];
  const [assistantOpen, setAssistantOpen] = useState(true);
  const [assistantTab, setAssistantTab] = useState<"tutorial" | "teoria">("tutorial");
  const [tutorialActive, setTutorialActive] = useState(false);
  const [tutorialStepIdx, setTutorialStepIdx] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [formulaOpen, setFormulaOpen] = useState(false);
  const [practiceModal, setPracticeModal] = useState<"practice" | "exam" | null>(null);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: "success" | "error" | "info" } | null>(null);

  const completedCount = missions.filter((m) => m.completed).length;
  const totalMissions = missions.length;
  const allCompleted = completedCount === totalMissions;
  const activeMission = missions[activeMissionIndex] ?? missions[0];

  const steps: TutorialStep[] = activeMission.tutorialSteps?.length
    ? activeMission.tutorialSteps
    : [
        {
          side: "all",
          title: activeMission.shortTitle,
          instruction: activeMission.hint,
        },
      ];

  const currentStep = tutorialActive ? steps[tutorialStepIdx] ?? steps[0] : null;

  useEffect(() => {
    setTutorialStepIdx(0);
    setTutorialActive(false);
  }, [activeMissionIndex]);

  useEffect(() => {
    onProgresoMisiones?.(completedCount, totalMissions);
    try {
      const raw = localStorage.getItem("tortumath_chapter_progress");
      const map = raw ? (JSON.parse(raw) as Record<number, { done: number; total: number }>) : {};
      const prev = map[capitulo];
      map[capitulo] = {
        done: Math.max(prev?.done ?? 0, completedCount),
        total: totalMissions,
      };
      localStorage.setItem("tortumath_chapter_progress", JSON.stringify(map));
    } catch {
      // ignore storage errors
    }
  }, [capitulo, completedCount, totalMissions, onProgresoMisiones]);

  const showToast = (text: string, type: "success" | "error" | "info" = "info") => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 5000);
  };

  const handleSubmit = async () => {
    if (!allCompleted) {
      showToast(`Completa las ${totalMissions} misiones del Capítulo ${capitulo} para reclamar tus puntos.`, "error");
      return;
    }
    setIsSubmitting(true);
    const quizPayload = {
      id: `QR-CAP${capitulo}-${Date.now()}`,
      studentId,
      quizTitle,
      score: 100,
      maxScore: 100,
      date: new Date().toISOString().split("T")[0],
      status: "aprobado",
    };
    try {
      await fetch("http://localhost:5000/api/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(quizPayload),
      }).catch(() => null);

      playAchievementSound();
      setIsCompleted(true);
      showToast(`¡Capítulo ${capitulo} completado! +50 TortuPuntos acreditados.`, "success");
      onSuccessCompletion?.(50);

      const existingPoints = parseInt(localStorage.getItem("tortumath_tortupuntos") || "150", 10);
      localStorage.setItem("tortumath_tortupuntos", (existingPoints + 50).toString());
      const currentStreak = parseInt(localStorage.getItem("tortumath_streak") || "4", 10);
      localStorage.setItem("tortumath_streak", (currentStreak + 1).toString());
    } finally {
      setIsSubmitting(false);
    }
  };

  const heroMascotSrc =
    isCompleted || allCompleted
      ? "./tortuga/TortuCelebrando.png"
      : activeMission?.completed
      ? "./tortuga/TortuSaludando.png"
      : "./tortuga/TortuReto.png";

  const assistantMascotSrc = tutorialActive
    ? "./tortuga/TortuSeñalando.png"
    : assistantTab === "teoria"
    ? "./tortuga/TortuPensativo.png"
    : activeMission?.completed
    ? "./tortuga/TortuCelebrando.png"
    : "./tortuga/TortuNormal.png";

  return (
    <GuideContext.Provider
      value={{
        activeSide: currentStep ? currentStep.side : null,
        stepTitle: currentStep ? currentStep.title : null,
        stepNumber: currentStep ? tutorialStepIdx + 1 : null,
      }}
    >
      <div className={`min-h-screen ${styles.bgMain} transition-colors duration-300 font-sans pb-28`}>
        {/* Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`fixed top-5 right-5 z-50 max-w-md p-4 rounded-xl shadow-2xl backdrop-blur-xl border text-white flex items-start gap-3 ${
                toastMessage.type === "error"
                  ? "border-rose-500/50 bg-rose-950/95"
                  : "border-emerald-500/50 bg-neutral-900/95"
              }`}
            >
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-semibold leading-snug">{toastMessage.text}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Top Header */}
        <header className="sticky top-0 z-40 backdrop-blur-md bg-black/55 border-b border-white/10 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 text-xs font-bold text-slate-200 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver</span>
              </button>
            )}
            <Logo size={32} iconOnly />
            <div className="hidden sm:block">
              <h1 className="font-black text-base tracking-tight text-white leading-none">
                Tortu<span className={styles.accentText}>Math</span>
              </h1>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                Laboratorio del Libro • Cap. {capitulo}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setFormulaOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer"
              title="Abrir hoja de fórmulas del capítulo"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Fórmulas</span>
            </button>
            <button
              onClick={() => setPracticeModal("practice")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold cursor-pointer"
              title="Práctica aleatoria infinita"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Práctica</span>
            </button>
            <button
              onClick={() => setPracticeModal("exam")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-bold cursor-pointer"
              title="Simulacro de examen contrarreloj"
            >
              <Timer className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Simulacro</span>
            </button>
            <button
              onClick={() => setSandboxOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-bold cursor-pointer"
              title="Calculadora paso a paso"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Calculadora</span>
            </button>

            <div className="flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-white/10">
              <button
                onClick={() => {
                  onThemeChange("tortuga");
                  localStorage.setItem("tortumath_student_theme", "tortuga");
                }}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  theme === "tortuga" ? "bg-emerald-600 text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tortuga</span>
              </button>
              <button
                onClick={() => {
                  onThemeChange("matrix");
                  localStorage.setItem("tortumath_student_theme", "matrix");
                }}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer font-mono ${
                  theme === "matrix" ? "bg-[#00FF66] text-black font-extrabold" : "text-slate-400 hover:text-[#00FF66]"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Matrix</span>
              </button>
              <button
                onClick={() => {
                  onThemeChange("cyber");
                  localStorage.setItem("tortumath_student_theme", "cyber");
                }}
                className={`flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  theme === "cyber" ? "bg-[#00D2FF] text-[#030612] font-extrabold" : "text-slate-400 hover:text-[#00D2FF]"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Cyber</span>
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
          {/* Hero Card with large transparent Tortu */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-5 sm:p-7 rounded-2xl ${styles.bgCard} relative overflow-hidden`}
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="space-y-2.5 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold uppercase tracking-wider ${styles.badgeClass}`}>
                    <GraduationCap className="w-3.5 h-3.5" />
                    Ingeniería de Sistemas • Libro TortuMath
                  </span>
                  <span className="text-xs text-amber-300 flex items-center gap-1 bg-amber-500/10 px-2.5 py-0.5 rounded-md border border-amber-500/25 font-bold">
                    <Flame className="w-3.5 h-3.5 text-amber-400" /> +50 TortuPuntos
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
                  <span className="p-2 rounded-xl bg-white/5 border border-white/10 hidden sm:inline-flex">{heroIcon}</span>
                  <span>
                    Capítulo {capitulo}:{" "}
                    <span className={`bg-gradient-to-r ${styles.titleGradient} bg-clip-text text-transparent`}>{titulo}</span>
                  </span>
                </h2>

                <p className="text-sm text-slate-300 leading-relaxed">{subtitulo}</p>

                <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs text-slate-300">
                  <div className="flex items-center gap-1.5 bg-black/30 px-2.5 py-1 rounded-lg border border-white/10">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      <strong>{studentName}</strong> ({studentId})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-black/30 px-3 py-1 rounded-lg border border-white/10">
                    <span className="text-slate-400 font-semibold">Progreso:</span>
                    <strong className={allCompleted ? "text-emerald-400" : "text-amber-400"}>
                      {completedCount}/{totalMissions} misiones
                    </strong>
                    <div className="w-24 h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${styles.progressBar}`}
                        style={{ width: `${(completedCount / totalMissions) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Large transparent Tortu Mascot */}
              <div className="flex items-center gap-4 shrink-0">
                <motion.img
                  key={heroMascotSrc}
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  src={heroMascotSrc}
                  alt="Tortu guía de TortuMath"
                  className="w-40 h-40 sm:w-52 sm:h-52 object-contain scale-125 drop-shadow-[0_14px_28px_rgba(0,0,0,0.7)] shrink-0"
                />
              </div>
            </div>
          </motion.div>

          {/* Mission Stepper Tabs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {missions.map((m, idx) => {
              const isActive = idx === activeMissionIndex;
              return (
                <button
                  key={m.id}
                  onClick={() => onSelectMission(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                    isActive
                      ? `${styles.buttonActive} ring-2 ring-white/20 scale-[1.01]`
                      : m.completed
                      ? "bg-emerald-950/25 border-emerald-500/35 hover:border-emerald-400/60 text-slate-200"
                      : "bg-black/30 border-white/10 hover:border-white/25 text-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-wider">
                      {m.icon}
                      <span>Misión {idx + 1}</span>
                    </span>
                    {m.completed ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                        <Check className="w-3 h-3" /> Lista
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-white/5 text-slate-400 text-[10px] font-semibold border border-white/10">
                        Pendiente
                      </span>
                    )}
                  </div>
                  <div className="font-bold text-xs sm:text-sm text-white truncate">{m.shortTitle}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5 truncate">{m.bookRef}</div>
                </button>
              );
            })}
          </div>

          {/* Active Mission Header */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMission.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="space-y-5"
            >
              <div className={`p-4 sm:p-5 rounded-2xl ${styles.bgCard} flex flex-col lg:flex-row lg:items-center justify-between gap-3`}>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-md text-[11px] font-extrabold ${styles.badgeClass}`}>
                      {activeMission.bookRef}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-black/40 border border-white/10 text-amber-300">
                      {activeMission.formula}
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white">{activeMission.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300">{activeMission.objective}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => {
                      setAssistantOpen(true);
                      setAssistantTab("teoria");
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/30 text-cyan-300 text-xs font-bold transition-colors cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>Ver Teoría</span>
                  </button>
                  <button
                    onClick={() => {
                      setAssistantOpen(true);
                      setAssistantTab("tutorial");
                      setTutorialActive(true);
                      setTutorialStepIdx(0);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-black transition-colors cursor-pointer"
                  >
                    <Compass className="w-4 h-4" />
                    <span>Tutorial Guiado</span>
                  </button>
                </div>
              </div>

              {/* Interactive Lab Body */}
              {children}

              {/* Learning Takeaway Card when mission is completed */}
              {activeMission.completed && activeMission.explanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-[#0d241c] to-cyan-950/50 border border-emerald-400/40 shadow-[0_8px_30px_rgba(16,185,129,0.12)] flex flex-col sm:flex-row items-center gap-5"
                >
                  <img
                    src="./tortuga/TortuCelebrando.png"
                    alt="Tortu celebrando tu aprendizaje"
                    className="w-28 h-28 sm:w-32 sm:h-32 object-contain scale-125 drop-shadow-[0_8px_18px_rgba(0,0,0,0.6)] shrink-0"
                  />
                  <div className="space-y-2.5 text-xs sm:text-sm">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-black uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" /> ¿Qué acabas de aprender?
                    </div>
                    <p className="text-slate-100 leading-relaxed">
                      <strong className="text-amber-300">¿Por qué da este resultado? </strong>
                      {activeMission.explanation.why}
                    </p>
                    <p className="text-slate-200 leading-relaxed">
                      <strong className="text-cyan-300">En la vida real: </strong>
                      {activeMission.explanation.realWorld}
                    </p>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Bottom Navigation & Submit */}
          <div className={`p-4 sm:p-5 rounded-2xl ${styles.bgCard} flex flex-col sm:flex-row items-center justify-between gap-4`}>
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={() => onSelectMission(Math.max(0, activeMissionIndex - 1))}
                disabled={activeMissionIndex === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none border border-white/10 text-xs font-bold text-slate-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <span className="text-xs text-slate-400 font-mono">
                Misión {activeMissionIndex + 1} de {totalMissions}
              </span>

              <button
                onClick={() => onSelectMission(Math.min(totalMissions - 1, activeMissionIndex + 1))}
                disabled={activeMissionIndex === totalMissions - 1}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:pointer-events-none border border-white/10 text-xs font-bold text-slate-200 cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              {isCompleted ? (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs sm:text-sm font-black">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span>¡Reto Verificado! (+50 TortuPuntos)</span>
                </div>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting || !allCompleted}
                  className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer w-full sm:w-auto ${
                    allCompleted
                      ? styles.accentBg
                      : "bg-slate-800/80 text-slate-400 border border-slate-700 cursor-not-allowed"
                  }`}
                >
                  {allCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
                  <span>
                    {isSubmitting
                      ? "Verificando..."
                      : allCompleted
                      ? "Validar Capítulo y Reclamar +50 pts"
                      : `Completa ${totalMissions - completedCount} misión(es) más`}
                  </span>
                </button>
              )}
            </div>
          </div>
        </main>

        {/* Floating Bottom-Right Tortu Assistant */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 max-w-sm sm:max-w-md">
          <AnimatePresence>
            {assistantOpen && (
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.95 }}
                className="w-[calc(100vw-2rem)] sm:w-96 rounded-2xl bg-[#0b1613]/95 backdrop-blur-xl border border-emerald-500/35 shadow-[0_16px_48px_rgba(0,0,0,0.65)] overflow-hidden text-white"
              >
                {/* Assistant Header */}
                <div className="px-4 py-2.5 bg-black/50 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-black tracking-wide text-emerald-300">
                      Asistente Tortu • Guía Interactiva
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setAssistantOpen(false);
                      setTutorialActive(false);
                    }}
                    className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer"
                    title="Minimizar asistente"
                  >
                    <Minimize2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Assistant Tabs */}
                <div className="grid grid-cols-2 gap-1 p-1.5 bg-black/30 border-b border-white/10">
                  <button
                    onClick={() => setAssistantTab("tutorial")}
                    className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      assistantTab === "tutorial"
                        ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Tutorial paso a paso
                  </button>
                  <button
                    onClick={() => setAssistantTab("teoria")}
                    className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                      assistantTab === "teoria"
                        ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    Mini-Teoría del Libro
                  </button>
                </div>

                {/* Assistant Body */}
                <div className="p-4 flex items-center gap-3">
                  <img
                    src={assistantMascotSrc}
                    alt="Tortu asistente"
                    className="w-28 h-28 object-contain scale-125 drop-shadow-[0_8px_18px_rgba(0,0,0,0.65)] shrink-0"
                  />

                  {assistantTab === "tutorial" ? (
                    <div className="flex-1 space-y-2.5 text-xs">
                      {!tutorialActive ? (
                        <>
                          <p className="text-slate-200 leading-relaxed">
                            {activeMission.completed
                              ? "¡Esta misión ya está lista! Puedes pasar a la siguiente arriba o repasar la teoría."
                              : "¿No sabes por dónde empezar? Activa el tutorial para que te señale cada recuadro paso a paso."}
                          </p>
                          <button
                            onClick={() => {
                              setTutorialActive(true);
                              setTutorialStepIdx(0);
                            }}
                            className="w-full py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs cursor-pointer transition-colors"
                          >
                            Iniciar tutorial de esta misión
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center justify-between text-[11px] font-bold text-amber-300">
                            <span>
                              Paso {tutorialStepIdx + 1} de {steps.length}
                            </span>
                            <button
                              onClick={() => setTutorialActive(false)}
                              className="text-slate-400 hover:text-white underline cursor-pointer"
                            >
                              Cerrar guía
                            </button>
                          </div>
                          <div className="font-extrabold text-white text-sm">{steps[tutorialStepIdx].title}</div>
                          <p className="text-slate-200 leading-relaxed">{steps[tutorialStepIdx].instruction}</p>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              onClick={() => setTutorialStepIdx((i) => Math.max(0, i - 1))}
                              disabled={tutorialStepIdx === 0}
                              className="px-2.5 py-1.5 rounded-lg bg-white/10 disabled:opacity-40 text-xs font-bold cursor-pointer"
                            >
                              Atrás
                            </button>
                            {tutorialStepIdx < steps.length - 1 ? (
                              <button
                                onClick={() => setTutorialStepIdx((i) => Math.min(steps.length - 1, i + 1))}
                                className="flex-1 py-1.5 px-3 rounded-lg bg-amber-400 text-black font-black text-xs cursor-pointer"
                              >
                                Siguiente paso →
                              </button>
                            ) : (
                              <button
                                onClick={() => setTutorialActive(false)}
                                className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-500 text-black font-black text-xs cursor-pointer"
                              >
                                ¡Entendido! ✓
                              </button>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="flex-1 space-y-2 text-xs max-h-60 overflow-y-auto pr-1">
                      <div className="font-extrabold text-cyan-300">Idea clave para Ingeniería</div>
                      <p className="text-slate-200 leading-relaxed">
                        {activeMission.theory?.concept ?? activeMission.objective}
                      </p>
                      {activeMission.theory && (
                        <div className="p-2.5 rounded-xl bg-black/45 border border-white/10 space-y-1">
                          <div className="font-bold text-amber-300">{activeMission.theory.exampleTitle}</div>
                          {activeMission.theory.exampleSteps.map((st, idx) => (
                            <div key={idx} className="text-slate-300 leading-snug">
                              • {st}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Minimized Floating Bubble */}
          {!assistantOpen && (
            <button
              onClick={() => setAssistantOpen(true)}
              className="flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-[#0d1e19]/95 border border-emerald-400/50 shadow-[0_8px_28px_rgba(16,185,129,0.3)] hover:scale-105 transition-transform cursor-pointer"
            >
              <img
                src="./tortuga/TortuSaludando.png"
                alt="Abrir asistente Tortu"
                className="w-20 h-20 object-contain scale-125 -my-4 drop-shadow-md"
              />
              <div className="text-left">
                <div className="text-xs font-black text-white">¿Necesitas ayuda?</div>
                <div className="text-[10px] text-emerald-300 font-bold">Abrir guía de Tortu</div>
              </div>
            </button>
          )}
        </div>

        {/* Modals: Hoja de Fórmulas, Práctica/Simulacro, Calculadora */}
        <FormulaSheetModal isOpen={formulaOpen} onClose={() => setFormulaOpen(false)} capitulo={capitulo} />
        <ChapterPracticeModal
          isOpen={practiceModal !== null}
          onClose={() => setPracticeModal(null)}
          capitulo={capitulo}
          initialMode={practiceModal ?? "practice"}
        />
        <ChapterSandboxModal isOpen={sandboxOpen} onClose={() => setSandboxOpen(false)} capitulo={capitulo} />
      </div>
    </GuideContext.Provider>
  );
}
