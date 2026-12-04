import React, { useMemo, useState } from "react";
import { BarChart3, CheckCircle2, LineChart, Percent, ShieldAlert } from "lucide-react";
import RetoShell, { MissionConfig, RetoCommonProps, RetoPanel, RetoTheme, THEME_STYLES } from "./retos/RetoShell";

export type RetoCapitulo5Props = RetoCommonProps;

export default function RetoCapitulo5(props: RetoCapitulo5Props) {
  const [theme, setTheme] = useState<RetoTheme>(
    () => (localStorage.getItem("tortumath_student_theme") as RetoTheme) || props.initialTheme || "tortuga"
  );
  const [activeMission, setActiveMission] = useState(0);
  const styles = THEME_STYLES[theme];

  // Misión 1: Bayes (Taller 5.1) P(F)=0.02, P(A|F)=0.90, P(A|Fc)=0.05 -> P(F|A) = 180/670 ≈ 26.9%
  const [priorPct, setPriorPct] = useState(2);
  const [bayesChoice, setBayesChoice] = useState("");
  const truePos = Math.round(10000 * (priorPct / 100) * 0.9);
  const falsePos = Math.round(10000 * (1 - priorPct / 100) * 0.05);
  const posteriorPct = ((truePos / (truePos + falsePos)) * 100).toFixed(1);
  const mission1Ok = bayesChoice === "26.9";

  // Misión 2: Poisson(λ=2) & Normal N(100, 10^2)
  const [poissonHighlight, setPoissonHighlight] = useState(3);
  const [normalChoice, setNormalChoice] = useState("");
  const poissonProbs = [0.1353, 0.2707, 0.2707, 0.1804, 0.0902, 0.0361, 0.012];
  const mission2Ok = poissonHighlight === 4 && normalChoice === "68.3";

  // Misión 3: Estadística descriptiva (Taller 5.4: 20,22,22,24,26,28,30,100)
  const [medianInput, setMedianInput] = useState("");
  const [outlierInput, setOutlierInput] = useState("");
  const mission3Ok = medianInput.trim() === "25" && outlierInput.trim() === "100";

  // Misión 4: Regresión lineal (Cierre 5.9: (1,2), (2,4), (3,5))
  const [slope, setSlope] = useState(1.0);
  const [intercept, setIntercept] = useState(1.0);
  const points = [
    { x: 1, y: 2 },
    { x: 2, y: 4 },
    { x: 3, y: 5 },
  ];
  const sse = points.reduce((acc, p) => acc + (p.y - (slope * p.x + intercept)) ** 2, 0);
  const mission4Ok = sse < 0.25;

  const missions: MissionConfig[] = useMemo(
    () => [
      {
        id: "m1",
        title: "Teorema de Bayes: Interpretar una Alerta",
        shortTitle: "Bayes y Alertas",
        bookRef: "Sec. 5.1 • Taller 5.1",
        formula: "P(F|A) = P(A|F)P(F) / P(A)",
        objective:
          "Analiza las 10 000 sesiones con tasa base de fallo 2%, sensibilidad 90% y falsas alarmas 5%. Selecciona P(F|A) real.",
        hint: "En 10 000 sesiones hay 180 alertas con fallo y 490 falsas alarmas. P(F|A) = 180 / (180 + 490) = 180/670 ≈ 26.9%.",
        theory: {
          concept: "Cuando un evento es raro (2% de fallos), incluso un detector muy sensible genera muchas falsas alarmas sobre la mayoría sana. El Teorema de Bayes combina la frecuencia base con la precisión del detector.",
          exampleTitle: "Frecuencias en 10 000 sesiones:",
          exampleSteps: [
            "Con fallo (200): 90% alerta → 180 alertas reales.",
            "Sanas (9 800): 5% alerta → 490 falsas alarmas.",
            "P(F|A) = 180 / (180 + 490) ≈ 26.9%.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Explora el simulador de 10 000 sesiones",
            instruction: "Observa con P(F) = 2% cuántas alertas reales (180) vs falsas alarmas (490) aparecen.",
          },
          {
            side: "right",
            title: "Selecciona P(F | A)",
            instruction: "Elige el botón 26.9% en el recuadro derecho.",
          },
        ],
        explanation: {
          why: "Aunque el detector acierta el 90% de los fallos, los fallos son muy raros (solo 200 de 10 000 sesiones). En cambio, sobre las 9 800 sesiones sanas, un 5% de error produce 490 falsas alarmas. Por eso solo 180 de las 670 alertas (26.9%) son fallos reales.",
          realWorld: "Pasa igual en alertas de fraude bancario o filtros de spam: si una alarma suena mucho por falsos positivos, el equipo de soporte no puede asumir que toda alerta es culpable sin revisar antes.",
        },
        completed: mission1Ok,
        icon: <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />,
      },
      {
        id: "m2",
        title: "Distribuciones Poisson y Normal en Latencias",
        shortTitle: "Poisson y Normal",
        bookRef: "Sec. 5.3 • Taller 5.3 y Cierre 5.7",
        formula: "Poisson(λ=2)  •  Z = (X − μ)/σ",
        objective:
          "Marca en la gráfica de Poisson la barra k = 4 (inicio de X > 3) y selecciona P(90 ≤ X ≤ 110) para N(100, 10²).",
        hint: "Para N(100, 10²), el rango [90, 110] es [μ − σ, μ + σ], cuya probabilidad es Φ(1) − Φ(−1) = 0.8413 − 0.1587 ≈ 68.3%.",
        theory: {
          concept: "Poisson modela cuántas solicitudes llegan en un intervalo de tiempo (conteos enteros). La Normal modela mediciones continuas como latencias, donde ±1 desviación estándar (σ) concentra el 68.3% de los datos.",
          exampleTitle: "Regla empírica Normal:",
          exampleSteps: [
            "En N(100, 10²), μ = 100 ms y σ = 10 ms.",
            "[90, 110] equivale a [μ − σ, μ + σ] → 68.27% ≈ 68.3%.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Marca k = 4 en la gráfica de Poisson",
            instruction: "Haz clic en la barra k = 4 para resaltar la cola X > 3 (4 o más llegadas).",
          },
          {
            side: "right",
            title: "Elige la probabilidad Normal",
            instruction: "Selecciona 68.3% para el intervalo [90, 110] ms.",
          },
        ],
        explanation: {
          why: "En Poisson(λ=2) lo más común es recibir 1 o 2 solicitudes, pero siempre existe un 14.3% de chance de recibir 4 o más (k ≥ 4). Y en una curva Normal (campana), cerca del 68.3% de los datos vive a menos de 1 desviación estándar del promedio.",
          realWorld: "Sirve para dimensionar servidores: si sabes cuántas peticiones llegan por minuto y cómo varía la latencia, puedes garantizar que el 95% o 99% de tus usuarios tenga una respuesta rápida.",
        },
        completed: mission2Ok,
        icon: <BarChart3 className="w-3.5 h-3.5 text-cyan-400" />,
      },
      {
        id: "m3",
        title: "Un Promedio que Oculta un Pico (Atípicos)",
        shortTitle: "Mediana y Atípicos",
        bookRef: "Sec. 5.4 • Taller 5.4",
        formula: "Cerca sup. = Q₃ + 1.5 · IQR = 39.5",
        objective:
          "Para las latencias 20, 22, 22, 24, 26, 28, 30, 100 ms (media = 34 ms), calcula la mediana e identifica el valor atípico.",
        hint: "Con 8 datos ordenados, la mediana es el promedio de los dos centrales: (24 + 26)/2 = 25 ms. El pico 100 supera la cerca 39.5 ms.",
        theory: {
          concept: "La media es muy sensible a picos extremos (un solo valor de 100 ms la sube a 34 ms). La mediana es robusta porque solo mira el centro ordenado. La regla de Tukey (Q₃ + 1.5·IQR) detecta atípicos.",
          exampleTitle: "Cálculo en 20,22,22,24,26,28,30,100:",
          exampleSteps: [
            "Mediana = promedio del 4.º y 5.º dato = (24 + 26)/2 = 25 ms.",
            "Cerca superior = 29 + 1.5(7) = 39.5 ms → 100 ms es atípico.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Compara la media con las cercas",
            instruction: "Observa que x̄ = 34 ms pero Q₃ = 29 ms y la cerca superior es 39.5 ms.",
          },
          {
            side: "right",
            title: "Ingresa Mediana y Atípico",
            instruction: "Escribe 25 en Mediana (ms) y 100 en Valor atípico (ms).",
          },
        ],
        explanation: {
          why: "7 de las 8 mediciones están entre 20 y 30 ms, pero ese único pico de 100 ms jala el promedio hasta 34 ms, haciéndote creer que el sistema es más lento de lo normal. La mediana (25 ms) ignora el extremo y refleja mejor la experiencia típica.",
          realWorld: "Por eso en ingeniería de software nunca se mide el rendimiento solo con el promedio: se usan la mediana y los percentiles (p95, p99) para detectar picos anómalos sin engañarse.",
        },
        completed: mission3Ok,
        icon: <Percent className="w-3.5 h-3.5 text-amber-400" />,
      },
      {
        id: "m4",
        title: "Regresión Lineal por Mínimos Cuadrados",
        shortTitle: "Regresión Lineal",
        bookRef: "Sec. 5.5 • Cierre 5.9",
        formula: "min Σ(yᵢ − (wxᵢ + b))²",
        objective:
          "Ajusta la pendiente w y el intercepto b de la recta ŷ = wx + b sobre (1,2), (2,4), (3,5) hasta reducir el error SSE por debajo de 0.25.",
        hint: "La recta óptima de mínimos cuadrados es aproximadamente w = 1.5 y b = 0.67 (donde SSE ≈ 0.167).",
        theory: {
          concept: "La regresión lineal ajusta la recta ŷ = wx + b que minimiza la suma de los errores al cuadrado (SSE) entre los puntos reales y la predicción. Es la base del aprendizaje supervisado.",
          exampleTitle: "Mínimos cuadrados:",
          exampleSteps: [
            "Para (1,2), (2,4), (3,5): la pendiente óptima es w = 1.5.",
            "El intercepto óptimo es b = 0.67, logrando SSE ≈ 0.167.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Observa los puntos amarillos",
            instruction: "La línea verde debe pasar lo más cerca posible de los tres puntos (1,2), (2,4) y (3,5).",
          },
          {
            side: "right",
            title: "Ajusta pendiente w e intercepto b",
            instruction: "Mueve w cerca de 1.50 y b cerca de 0.65 hasta que el SSE baje de 0.25.",
          },
        ],
        explanation: {
          why: "No existe ninguna recta que pase exactamente por los tres puntos a la vez, pero la recta ŷ = 1.5x + 0.67 pasa lo más cerca posible de todos, haciendo mínima la suma de los errores al cuadrado (SSE ≈ 0.167).",
          realWorld: "Es la herramienta básica para predecir el futuro a partir de datos pasados: por ejemplo, estimar cuánta memoria RAM consumirá tu aplicación cuando tengas 4 000 usuarios activos.",
        },
        completed: mission4Ok,
        icon: <LineChart className="w-3.5 h-3.5 text-teal-400" />,
      },
    ],
    [mission1Ok, mission2Ok, mission3Ok, mission4Ok]
  );

  return (
    <RetoShell
      {...props}
      capitulo={5}
      titulo="Probabilidad y estadística"
      subtitulo="Aplica el teorema de Bayes, distribuciones de tráfico, detección de atípicos con Tukey y regresión lineal por mínimos cuadrados."
      quizTitle="Reto Libro Cap. 5: Probabilidad y estadística (Bayes, Distribuciones, Atípicos & Regresión)"
      heroIcon={<BarChart3 className="w-6 h-6 text-rose-400" />}
      missions={missions}
      activeMissionIndex={activeMission}
      onSelectMission={setActiveMission}
      theme={theme}
      onThemeChange={setTheme}
    >
      {/* MISIÓN 1: BAYES */}
      {activeMission === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Simulador de 10 000 Sesiones (Tasa base P(F) = {priorPct}%)</h4>
            <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle} space-y-2`}>
              <div className="flex justify-between text-xs font-bold">
                <span>Explora cómo cambia P(F | A) al variar P(F):</span>
                <span className="font-mono text-amber-300">{priorPct}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                value={priorPct}
                onChange={(e) => setPriorPct(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-center text-xs">
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30">
                <div className="text-emerald-300 font-bold">Alertas Reales (F ∩ A)</div>
                <div className="text-2xl font-mono font-black text-white mt-1">{truePos}</div>
              </div>
              <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30">
                <div className="text-rose-300 font-bold">Falsas Alarmas (Fᶜ ∩ A)</div>
                <div className="text-2xl font-mono font-black text-white mt-1">{falsePos}</div>
              </div>
            </div>

            <div className="text-xs text-center font-mono text-cyan-300 bg-black/35 p-2.5 rounded-xl border border-white/10">
              P(F | A) simulado = {truePos} / ({truePos} + {falsePos}) = <strong>{posteriorPct}%</strong>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Pregunta del Taller 5.1 (con P(F) = 2%)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cuando una sesión activa una alerta y la tasa real de fallo es 2%, ¿cuál es la probabilidad real de fallo P(F | A)?
            </p>
            <div className="grid grid-cols-2 gap-2">
              {["90.0", "50.0", "26.9", "2.0"].map((val) => (
                <button
                  key={val}
                  onClick={() => setBayesChoice(val)}
                  className={`py-2.5 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                    bayesChoice === val ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 2: POISSON Y NORMAL */}
      {activeMission === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Poisson(λ = 2): Haz clic en k = 4 (inicio de X &gt; 3)</h4>
            <div className="flex items-end gap-2 h-44 bg-black/40 border border-white/10 rounded-xl p-4">
              {poissonProbs.map((p, k) => (
                <button
                  key={k}
                  onClick={() => setPoissonHighlight(k)}
                  className="flex-1 flex flex-col items-center justify-end h-full gap-1 cursor-pointer group"
                >
                  <span className="text-[10px] font-mono text-slate-400">{(p * 100).toFixed(1)}%</span>
                  <div
                    className={`w-full rounded-t-lg transition-all ${
                      k >= 4 && poissonHighlight === 4
                        ? "bg-amber-400"
                        : poissonHighlight === k
                        ? "bg-cyan-400"
                        : "bg-emerald-500/40 group-hover:bg-emerald-400/60"
                    }`}
                    style={{ height: `${(p / 0.3) * 100}%` }}
                  />
                  <span className="text-xs font-mono font-bold text-white">k={k}</span>
                </button>
              ))}
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Latencia Normal N(100, 10²) ms</h4>
            <p className="text-xs text-slate-300">
              Con Φ(1) = 0.84134 y Φ(−1) = 0.15866, ¿qué porcentaje de latencias cae en [90, 110] ms?
            </p>
            <div className="grid grid-cols-3 gap-2">
              {["68.3", "95.4", "99.7"].map((val) => (
                <button
                  key={val}
                  onClick={() => setNormalChoice(val)}
                  className={`py-2.5 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                    normalChoice === val ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 3: ESTADÍSTICA DESCRIPTIVA Y ATÍPICOS */}
      {activeMission === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Latencias medidas: 20, 22, 22, 24, 26, 28, 30, 100 ms</h4>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-slate-400">Media x̄</div>
                <div className="text-lg font-mono font-black text-rose-400">34 ms</div>
              </div>
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-slate-400">Q₁ / Q₃</div>
                <div className="text-lg font-mono font-black text-cyan-300">22 / 29</div>
              </div>
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-slate-400">Cerca Sup.</div>
                <div className="text-lg font-mono font-black text-amber-300">39.5 ms</div>
              </div>
            </div>
            <p className="text-xs text-slate-300">
              Nota cómo un solo pico desplaza el promedio a 34 ms (por encima de 7 de los 8 datos).
            </p>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Identifica centro robusto y atípico</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Mediana (ms)</label>
                <input
                  type="number"
                  value={medianInput}
                  onChange={(e) => setMedianInput(e.target.value)}
                  placeholder="Ej: 25"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Valor atípico (ms)</label>
                <input
                  type="number"
                  value={outlierInput}
                  onChange={(e) => setOutlierInput(e.target.value)}
                  placeholder="Ej: 100"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
                />
              </div>
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 4: REGRESIÓN LINEAL */}
      {activeMission === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Ajuste Lineal sobre (1,2), (2,4), (3,5)</h4>
            <svg viewBox="0 0 340 190" className="w-full rounded-xl bg-black/40 border border-white/10">
              <line x1="35" y1="165" x2="320" y2="165" stroke="#475569" strokeWidth="1.5" />
              <line x1="35" y1="15" x2="35" y2="165" stroke="#475569" strokeWidth="1.5" />
              {/* Regression Line x: 0..4 -> 35..305, y: 0..7 -> 165..20 */}
              <line
                x1={35}
                y1={165 - (intercept / 7) * 145}
                x2={305}
                y2={165 - ((slope * 4 + intercept) / 7) * 145}
                stroke="#10b981"
                strokeWidth="2.5"
              />
              {points.map((p) => {
                const cx = 35 + (p.x / 4) * 270;
                const cy = 165 - (p.y / 7) * 145;
                return <circle key={p.x} cx={cx} cy={cy} r="5.5" fill="#fbbf24" />;
              })}
            </svg>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <div className={`p-3 rounded-xl ${styles.bgCardSubtle} space-y-1.5`}>
              <div className="flex justify-between text-xs font-bold">
                <span>Pendiente w</span>
                <span className="font-mono text-cyan-300">{slope.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.5}
                step={0.05}
                value={slope}
                onChange={(e) => setSlope(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className={`p-3 rounded-xl ${styles.bgCardSubtle} space-y-1.5`}>
              <div className="flex justify-between text-xs font-bold">
                <span>Intercepto b</span>
                <span className="font-mono text-amber-300">{intercept.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={-1}
                max={2}
                step={0.05}
                value={intercept}
                onChange={(e) => setIntercept(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className={`p-3 rounded-xl ${styles.bgCardSubtle} text-center`}>
              <div className="text-[11px] text-slate-400">Suma de Cuadrados de Errores (SSE)</div>
              <div className={`text-xl font-mono font-black ${mission4Ok ? "text-emerald-400" : "text-rose-400"}`}>
                {sse.toFixed(3)}
              </div>
            </div>
            {mission4Ok && (
              <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Excelente ajuste lineal!</span>
              </div>
            )}
          </RetoPanel>
        </div>
      )}
    </RetoShell>
  );
}
