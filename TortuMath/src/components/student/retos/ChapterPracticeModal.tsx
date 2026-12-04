import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Award, CheckCircle2, Clock, RefreshCw, Sparkles, Timer, X, XCircle } from "lucide-react";

interface PracticeProblem {
  prompt: string;
  answer: number;
  unit: string;
  explanation: string;
}

interface ExamQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

function generateRandomProblem(capitulo: number): PracticeProblem {
  const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
  if (capitulo === 1) {
    const both = rand(3, 9) * 10;
    const w = both + rand(4, 12) * 10;
    const m = both + rand(3, 10) * 10;
    const activos = w + m - both;
    return {
      prompt: `En una app, ${w} usuarios usan Web, ${m} usan Móvil y ${both} usan ambos canales. ¿Cuántos usuarios activos únicos hay en total (|W ∪ M|)?`,
      answer: activos,
      unit: "usuarios",
      explanation: `Por inclusión–exclusión: |W ∪ M| = ${w} + ${m} − ${both} = ${activos} usuarios (restamos los ${both} que se contaron dos veces).`,
    };
  }
  if (capitulo === 2) {
    const navs = rand(2, 5);
    const os = rand(2, 4);
    const profiles = rand(2, 5);
    const incompatible = rand(1, 3);
    const total = navs * os * profiles - incompatible;
    return {
      prompt: `Tienes ${navs} navegadores, ${os} sistemas operativos y ${profiles} perfiles, pero hay ${incompatible} combinación(es) incompatible(s). ¿Cuántos casos válidos quedan?`,
      answer: total,
      unit: "casos",
      explanation: `Sin restricciones habría ${navs}×${os}×${profiles} = ${navs * os * profiles} casos. Al restar ${incompatible} incompatible(s), quedan ${total} casos válidos.`,
    };
  }
  if (capitulo === 3) {
    const a = rand(2, 5);
    const b = rand(1, 4);
    const c = rand(1, 3);
    const d = rand(2, 6);
    const det = a * d - b * c;
    return {
      prompt: `Calcula el determinante det(A) de la matriz A = [[${a}, ${b}], [${c}, ${d}]].`,
      answer: det,
      unit: "",
      explanation: `det(A) = (${a})·(${d}) − (${b})·(${c}) = ${a * d} − ${b * c} = ${det}.`,
    };
  }
  if (capitulo === 4) {
    const k = rand(3, 9);
    const lim = 2 * k;
    return {
      prompt: `Calcula el límite lim(x → ${k}) (x² − ${k * k}) / (x − ${k}) para extender la latencia de forma continua.`,
      answer: lim,
      unit: "ms",
      explanation: `Al factorizar x² − ${k * k} = (x − ${k})(x + ${k}) y cancelar (x − ${k}), queda x + ${k}. En x = ${k}, el límite es ${k} + ${k} = ${lim} ms.`,
    };
  }
  // Cap 5
  const base = rand(10, 30);
  const peak = rand(80, 140);
  const data = [base, base + 2, base + 4, base + 6, base + 8, peak];
  const median = (data[2] + data[3]) / 2;
  return {
    prompt: `Dadas las 6 latencias ordenadas: ${data.join(", ")} ms. ¿Cuál es la mediana (centro robusto frente al pico ${peak} ms)?`,
    answer: median,
    unit: "ms",
    explanation: `Con 6 datos ordenados, la mediana es el promedio del 3.º (${data[2]}) y 4.º (${data[3]}) valor: (${data[2]} + ${data[3]}) / 2 = ${median} ms.`,
  };
}

const EXAM_BANKS: Record<number, ExamQuestion[]> = {
  1: [
    {
      question: "De 240 usuarios, 150 usan web, 110 móvil y 70 ambas. ¿Cuántos usuarios están activos en al menos un canal?",
      options: ["190", "260", "170", "240"],
      correctIndex: 0,
      explanation: "|W ∪ M| = 150 + 110 − 70 = 190 usuarios activos.",
    },
    {
      question: "Si la regla de despliegue es P = B ∧ T ∧ ¬M, ¿cuál es su bloqueo equivalente ¬P por De Morgan?",
      options: ["¬B ∧ ¬T ∧ M", "¬B ∨ ¬T ∨ M", "¬B ∨ ¬T ∨ ¬M", "B ∨ T ∨ M"],
      correctIndex: 1,
      explanation: "Por De Morgan, negar una conjunción cambia ∧ por ∨ y niega cada literal: ¬B ∨ ¬T ∨ M.",
    },
    {
      question: "En 4 servicios con dependencias R = {(1,2), (2,3), (3,4)}, ¿qué servicio debe instalarse primero?",
      options: ["Servicio 1", "Servicio 2", "Servicio 3", "Servicio 4"],
      correctIndex: 3,
      explanation: "El servicio 4 no depende de nadie; instalarlo primero permite que 3, 2 y 1 funcionen.",
    },
    {
      question: "Un algoritmo tarda 7n² + 2n + 5 operaciones. ¿Cuál es su complejidad Big-O?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
      correctIndex: 2,
      explanation: "El término dominante para n grande es n², así que pertenece a O(n²).",
    },
  ],
  2: [
    {
      question: "De 9 desarrolladores se eligen 4 revisores sin cargos. ¿Qué fórmula cuenta los equipos posibles?",
      options: ["P(9,4)", "C(9,4)", "9⁴", "4!"],
      correctIndex: 1,
      explanation: "Como no hay cargos ni importa el orden, se usan combinaciones: C(9,4) = 126.",
    },
    {
      question: "Dos respaldos parten a las 07:00 cada 24 y 36 minutos. ¿Cada cuántos minutos coinciden (MCM)?",
      options: ["12 min", "48 min", "72 min", "144 min"],
      correctIndex: 2,
      explanation: "MCD(24,36) = 12, por lo que MCM = (24 × 36) / 12 = 72 minutos.",
    },
    {
      question: "Un índice circular de 15 posiciones parte en 4 y avanza 6 por turno. ¿En qué posición está tras 2 turnos?",
      options: ["1", "10", "16", "4"],
      correctIndex: 0,
      explanation: "(4 + 6×2) mod 15 = 16 mod 15 = 1.",
    },
    {
      question: "En un anillo de 4 servidores A–B–C–D–A, ¿cuántos de los 16 estados mantienen la red conectada?",
      options: ["1", "4", "5", "8"],
      correctIndex: 2,
      explanation: "Se mantiene conectada con 0 fallos (1 estado) o 1 fallo (4 estados) = 5 estados.",
    },
  ],
  3: [
    {
      question: "Los planes cuestan C_A(x) = 90 + 2x y C_B(x) = 30 + 5x. ¿En qué x se equilibran?",
      options: ["x = 10", "x = 20", "x = 30", "x = 40"],
      correctIndex: 1,
      explanation: "90 + 2x = 30 + 5x ⇒ 60 = 3x ⇒ x = 20.",
    },
    {
      question: "Si det(A) = 0 para una matriz cuadrada A de un sistema Ax = b, ¿qué ocurre?",
      options: ["Tiene inversa única", "No tiene inversa", "Siempre x = 0", "El área se duplica"],
      correctIndex: 1,
      explanation: "Una matriz con determinante cero es singular y no tiene matriz inversa.",
    },
    {
      question: "Un triángulo de área 3 se transforma con una matriz de determinante −4. ¿Cuál es el área nueva?",
      options: ["−12", "7", "12", "4"],
      correctIndex: 2,
      explanation: "El área usa el valor absoluto del determinante: |−4| × 3 = 12.",
    },
    {
      question: "En el cifrado de Hill módulo 26, ¿para qué sirve el determinante de la matriz clave?",
      options: ["Para verificar que sea invertible mod 26", "Para sumar letras", "Para ordenar el alfabeto", "Para nada"],
      correctIndex: 0,
      explanation: "La matriz debe tener inverso modular (MCD(det, 26) = 1) para poder descifrar.",
    },
  ],
  4: [
    {
      question: "Una latencia es (x² − 36)/(x − 6) para x ≠ 6. ¿Qué valor la hace continua en x = 6?",
      options: ["0", "6", "12", "36"],
      correctIndex: 2,
      explanation: "Factorizando queda x + 6, cuyo límite en x = 6 es 6 + 6 = 12 ms.",
    },
    {
      question: "Si T(10) = 35 ms y T'(10) = 4 ms/unidad, ¿cuánto vale la aproximación lineal T(11)?",
      options: ["36 ms", "39 ms", "41 ms", "45 ms"],
      correctIndex: 1,
      explanation: "T(11) ≈ T(10) + T'(10)(1) = 35 + 4 = 39 ms.",
    },
    {
      question: "El costo de n servidores es C(n) = 4n + 200/n (óptimo continuo ≈ 7.07). ¿Qué entero eliges?",
      options: ["Comparas C(7) y C(8)", "Redondeas siempre arriba", "Eliges n = 1", "Eliges n = 50"],
      correctIndex: 0,
      explanation: "En costos enteros convexos se comparan los dos enteros vecinos al óptimo continuo (7 y 8).",
    },
    {
      question: "Para aproximar una integral con sumas de Riemann más precisas, ¿qué debes hacer?",
      options: ["Usar menos rectángulos", "Aumentar el número de rectángulos N", "Tomar N = 1", "Restar los extremos"],
      correctIndex: 1,
      explanation: "A mayor cantidad N de subintervalos, menor es el error frente al área exacta.",
    },
  ],
  5: [
    {
      question: "Si un evento es muy raro (2% de casos), ¿por qué muchas alertas pueden ser falsas alarmas?",
      options: ["Porque la mayoría de casos son sanos", "Porque Bayes no funciona", "Porque 2% es mayor que 98%", "Por azar puro"],
      correctIndex: 0,
      explanation: "Incluso un 5% de error aplicado al 98% sano genera más alertas que el 2% con fallo.",
    },
    {
      question: "En una distribución Normal N(100, 10²), ¿qué rango concentra cerca del 68.3% de los datos?",
      options: ["[80, 120]", "[90, 110]", "[70, 130]", "[0, 100]"],
      correctIndex: 1,
      explanation: "±1 desviación estándar alrededor de la media [μ − σ, μ + σ] = [90, 110] concentra el 68.3%.",
    },
    {
      question: "En los datos 4, 6, 6, 8, 10, 12, 14, 40, ¿qué medida NO se dispara por culpa del pico 40?",
      options: ["La media", "La mediana", "La varianza", "El máximo"],
      correctIndex: 1,
      explanation: "La mediana solo mira el centro ordenado ((8+10)/2 = 9) y resiste valores extremos.",
    },
    {
      question: "En regresión lineal, ¿qué busca el método de mínimos cuadrados?",
      options: ["Maximizar la pendiente", "Minimizar la suma de errores al cuadrado", "Eliminar datos", "Igualar media y varianza"],
      correctIndex: 1,
      explanation: "Busca los parámetros (w, b) que minimizan Σ(yᵢ − ŷᵢ)².",
    },
  ],
};

export default function ChapterPracticeModal({
  isOpen,
  onClose,
  capitulo,
  initialMode = "practice",
}: {
  isOpen: boolean;
  onClose: () => void;
  capitulo: number;
  initialMode?: "practice" | "exam";
}) {
  const [mode, setMode] = useState<"practice" | "exam">(initialMode);
  const [problem, setProblem] = useState<PracticeProblem>(() => generateRandomProblem(capitulo));
  const [userAnswer, setUserAnswer] = useState("");
  const [checked, setChecked] = useState<"idle" | "ok" | "wrong">("idle");

  // Exam state
  const questions = EXAM_BANKS[capitulo] ?? EXAM_BANKS[1];
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  useEffect(() => {
    setProblem(generateRandomProblem(capitulo));
    setUserAnswer("");
    setChecked("idle");
    setAnswers({});
    setExamSubmitted(false);
    setSecondsLeft(180);
  }, [capitulo, isOpen]);

  useEffect(() => {
    if (!isOpen || mode !== "exam" || examSubmitted) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setExamSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isOpen, mode, examSubmitted]);

  const handleNewRandom = () => {
    setProblem(generateRandomProblem(capitulo));
    setUserAnswer("");
    setChecked("idle");
  };

  const handleCheckPractice = () => {
    const val = parseFloat(userAnswer);
    if (Number.isNaN(val)) return;
    setChecked(Math.abs(val - problem.answer) < 0.05 ? "ok" : "wrong");
  };

  const correctCount = questions.filter((q, idx) => answers[idx] === q.correctIndex).length;
  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 12 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#0b1613] border border-cyan-500/35 shadow-2xl overflow-hidden text-white"
          >
            <div className="px-5 py-4 bg-black/50 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-black">Entrenamiento — Capítulo {capitulo}</h3>
                  <p className="text-[11px] text-slate-400">Practica con datos nuevos o ponte a prueba con reloj</p>
                </div>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1.5 p-2 bg-black/30 border-b border-white/10">
              <button
                onClick={() => setMode("practice")}
                className={`py-2 rounded-xl text-xs font-bold cursor-pointer ${
                  mode === "practice" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40" : "text-slate-400"
                }`}
              >
                Práctica Infinita (Aleatoria)
              </button>
              <button
                onClick={() => setMode("exam")}
                className={`py-2 rounded-xl text-xs font-bold cursor-pointer flex items-center justify-center gap-1.5 ${
                  mode === "exam" ? "bg-amber-500/20 text-amber-300 border border-amber-500/40" : "text-slate-400"
                }`}
              >
                <Timer className="w-3.5 h-3.5" /> Simulacro Examen (3 min)
              </button>
            </div>

            <div className="p-5 max-h-[72vh] overflow-y-auto space-y-4">
              {mode === "practice" ? (
                <>
                  <div className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                        Problema generado al azar
                      </span>
                      <button
                        onClick={handleNewRandom}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Nuevo ejercicio
                      </button>
                    </div>
                    <p className="text-sm text-white leading-relaxed font-medium">{problem.prompt}</p>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="any"
                        value={userAnswer}
                        onChange={(e) => setUserAnswer(e.target.value)}
                        placeholder={`Tu respuesta ${problem.unit ? `(${problem.unit})` : ""}`}
                        className="flex-1 px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-sm font-mono text-white"
                      />
                      <button
                        onClick={handleCheckPractice}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black cursor-pointer"
                      >
                        Comprobar
                      </button>
                    </div>
                  </div>

                  {checked !== "idle" && (
                    <div
                      className={`p-4 rounded-xl border flex items-center gap-4 ${
                        checked === "ok"
                          ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-200"
                          : "bg-rose-500/15 border-rose-500/40 text-rose-200"
                      }`}
                    >
                      <img
                        src={checked === "ok" ? "./tortuga/TortuCelebrando.png" : "./tortuga/TortuPensativo.png"}
                        alt="Tortu"
                        className="w-20 h-20 object-contain scale-125 shrink-0"
                      />
                      <div className="text-xs space-y-1">
                        <div className="font-black text-sm flex items-center gap-1.5">
                          {checked === "ok" ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> ¡Correcto! ({problem.answer} {problem.unit})
                            </>
                          ) : (
                            <>
                              <XCircle className="w-4 h-4 text-rose-400" /> Casi... La respuesta es {problem.answer} {problem.unit}
                            </>
                          )}
                        </div>
                        <p className="leading-relaxed text-slate-200">{problem.explanation}</p>
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between bg-black/40 px-4 py-2.5 rounded-xl border border-white/10">
                    <span className="text-xs font-bold text-slate-300">
                      {examSubmitted
                        ? `Resultado final: ${correctCount} / ${questions.length} correctas`
                        : `Responde las ${questions.length} preguntas de cierre`}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-sm font-black text-amber-300">
                      <Clock className="w-4 h-4" /> {mins}:{secs}
                    </span>
                  </div>

                  {questions.map((q, qIdx) => (
                    <div key={qIdx} className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-2.5">
                      <div className="text-xs sm:text-sm font-bold text-white">
                        {qIdx + 1}. {q.question}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const selected = answers[qIdx] === oIdx;
                          const isCorrect = oIdx === q.correctIndex;
                          let cls = "bg-black/30 border-white/10 text-slate-300";
                          if (examSubmitted) {
                            if (isCorrect) cls = "bg-emerald-500/20 border-emerald-500/60 text-emerald-300";
                            else if (selected) cls = "bg-rose-500/20 border-rose-500/60 text-rose-300";
                          } else if (selected) {
                            cls = "bg-cyan-500/20 border-cyan-400 text-cyan-200";
                          }
                          return (
                            <button
                              key={oIdx}
                              disabled={examSubmitted}
                              onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                              className={`p-2 rounded-lg border text-xs font-semibold text-left cursor-pointer ${cls}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {examSubmitted && (
                        <div className="text-[11px] text-amber-200 bg-amber-500/10 px-3 py-2 rounded-lg border border-amber-500/25">
                          <strong>Explicación de Tortu:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}

                  {!examSubmitted ? (
                    <button
                      onClick={() => setExamSubmitted(true)}
                      className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs cursor-pointer"
                    >
                      Finalizar Simulacro y Ver Nota
                    </button>
                  ) : (
                    <div className="flex items-center justify-between p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40">
                      <div className="flex items-center gap-2 text-sm font-black text-emerald-300">
                        <Award className="w-5 h-5 text-amber-400" />
                        <span>Nota: {Math.round((correctCount / questions.length) * 100)} / 100</span>
                      </div>
                      <button
                        onClick={() => {
                          setAnswers({});
                          setExamSubmitted(false);
                          setSecondsLeft(180);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold cursor-pointer"
                      >
                        Reintentar simulacro
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
