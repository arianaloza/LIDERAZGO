import React, { useMemo, useState } from "react";
import { Activity, AreaChart, CheckCircle2, Sliders, TrendingUp } from "lucide-react";
import RetoShell, { MissionConfig, RetoCommonProps, RetoPanel, RetoTheme, THEME_STYLES } from "./retos/RetoShell";

export type RetoCapitulo4Props = RetoCommonProps;

export default function RetoCapitulo4(props: RetoCapitulo4Props) {
  const [theme, setTheme] = useState<RetoTheme>(
    () => (localStorage.getItem("tortumath_student_theme") as RetoTheme) || props.initialTheme || "tortuga"
  );
  const [activeMission, setActiveMission] = useState(0);
  const styles = THEME_STYLES[theme];

  // Misión 1: Límite L(x) = (x^2 - 25)/(x - 5) -> 10
  const [probeX, setProbeX] = useState(4.9);
  const [limitPatch, setLimitPatch] = useState("");
  const probeL = probeX === 5 ? NaN : (probeX * probeX - 25) / (probeX - 5);
  const mission1Ok = limitPatch.trim() === "10";

  // Misión 2: Derivada y Tangente T(n) = 0.02n^2 + 0.5n + 10 en n=20
  const [derivInput, setDerivInput] = useState("");
  const [approxInput, setApproxInput] = useState("");
  const mission2Ok =
    Math.abs(parseFloat(derivInput) - 1.3) < 0.05 &&
    Math.abs(parseFloat(approxInput) - 29.3) < 0.05;

  // Misión 3: Optimización C(n) = 3n + 250/n -> n=9
  const [nServers, setNServers] = useState(6);
  const costN = 3 * nServers + 250 / nServers;
  const mission3Ok = nServers === 9;

  // Misión 4: Sumas de Riemann para ∫_0^2 (t^2 + 1) dt
  const [nRects, setNRects] = useState(4);
  const [exactChoice, setExactChoice] = useState("");
  const riemannSum = useMemo(() => {
    const dx = 2 / nRects;
    let sum = 0;
    for (let i = 1; i <= nRects; i++) {
      const t = i * dx;
      sum += (t * t + 1) * dx;
    }
    return sum;
  }, [nRects]);
  const mission4Ok = nRects >= 8 && exactChoice === "14/3";

  const missions: MissionConfig[] = useMemo(
    () => [
      {
        id: "m1",
        title: "Extender una Métrica de Latencia (Límite 0/0)",
        shortTitle: "Límites 0/0",
        bookRef: "Sec. 4.1 • Taller 4.1",
        formula: "lim(x→5) (x² − 25)/(x − 5) = 10",
        objective:
          "Explora los valores cercanos a x = 5 (como 4.99 y 5.01) para observar la tendencia y define la extensión continua L̃(5).",
        hint: "Factoriza x² − 25 = (x − 5)(x + 5). Al cancelar (x − 5) para x ≠ 5, queda x + 5, cuyo límite en 5 es 10 ms.",
        theory: {
          concept: "Un límite describe hacia qué valor se acerca una métrica cuando te aproximas a un punto, aunque la fórmula falle justo en ese punto (0/0). Factorizar remueve ese hueco.",
          exampleTitle: "Discontinuidad removible:",
          exampleSteps: [
            "(x² − 25)/(x − 5) = (x − 5)(x + 5)/(x − 5) = x + 5 (para x ≠ 5).",
            "Al acercarse a x = 5, la latencia tiende a 5 + 5 = 10 ms.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Prueba valores cercanos a 5",
            instruction: "Haz clic en x = 4.999 y x = 5.001 para ver cómo L(x) se acerca cada vez más a 10 ms.",
          },
          {
            side: "right",
            title: "Rellena la extensión continua",
            instruction: "Escribe 10 en el campo de L̃(5) para reparar el hueco en x = 5.",
          },
        ],
        explanation: {
          why: "En x = 5 la fórmula se divide entre cero (0/0), pero por izquierda (4.999) y por derecha (5.001) los valores se pegan a 10 ms. Al simplificar el factor (x − 5), rellenamos ese 'hueco' con 10 para que la gráfica sea continua.",
          realWorld: "En monitoreo de servidores, si una fórmula matemática tiene una división que falla justo en un punto, el límite te dice qué valor real esperar sin que el panel de control se rompa.",
        },
        completed: mission1Ok,
        icon: <Activity className="w-3.5 h-3.5 text-emerald-400" />,
      },
      {
        id: "m2",
        title: "Sensibilidad del Tiempo de Respuesta (Tangente)",
        shortTitle: "Derivada y Tangente",
        bookRef: "Sec. 4.2 • Taller 4.2",
        formula: "ℓ(n) = T(20) + T'(20)(n − 20)",
        objective:
          "Para T(n) = 0.02n² + 0.5n + 10, calcula la sensibilidad T'(20) y aproxima T(21) mediante la recta tangente.",
        hint: "T'(n) = 0.04n + 0.5 → T'(20) = 1.3 ms. Como T(20) = 28 ms, la aproximación lineal es 28 + 1.3(1) = 29.3 ms.",
        theory: {
          concept: "La derivada T'(n) mide la sensibilidad: cuánto cambia el tiempo de respuesta por cada unidad extra de carga. Con ella podemos estimar cambios pequeños sin recalcular todo el modelo.",
          exampleTitle: "Aproximación por tangente:",
          exampleSteps: [
            "T'(n) = 0.04n + 0.5 → en n = 20, T'(20) = 1.3 ms/unidad.",
            "T(21) ≈ T(20) + T'(20)·(21 − 20) = 28 + 1.3 = 29.3 ms.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Revisa los datos en n = 20",
            instruction: "Observa que T(20) = 28 ms y T'(n) = 0.04n + 0.5.",
          },
          {
            side: "right",
            title: "Calcula T'(20) y ℓ(21)",
            instruction: "Escribe 1.3 en Sensibilidad T'(20) y 29.3 en Aprox. ℓ(21).",
          },
        ],
        explanation: {
          why: "La derivada T'(20) = 1.3 indica que, en ese instante, por cada unidad extra de carga la latencia sube 1.3 ms. Por eso pasar de 20 a 21 suma casi 1.3 ms (28 + 1.3 = 29.3 ms, muy cerca del valor exacto 29.32 ms).",
          realWorld: "Los ingenieros usan esta idea para estimar rápidamente si aumentar un poco de tráfico ralentizará una página web, sin tener que correr simulaciones pesadas cada vez.",
        },
        completed: mission2Ok,
        icon: <TrendingUp className="w-3.5 h-3.5 text-cyan-400" />,
      },
      {
        id: "m3",
        title: "Elegir un Número Entero de Servidores",
        shortTitle: "Optimización C(n)",
        bookRef: "Sec. 4.4 • Taller 4.4",
        formula: "C'(n) = 3 − 250/n² = 0 ⇒ n* ≈ 9.13",
        objective:
          "Ajusta el número entero de servidores n en C(n) = 3n + 250/n comparando los vecinos enteros alrededor de 9.13 para minimizar el costo.",
        hint: "Evalúa los vecinos enteros: C(9) = 27 + 250/9 ≈ 54.78 Bs, mientras que C(10) = 30 + 25 = 55 Bs. El óptimo entero es n = 9.",
        theory: {
          concept: "Para minimizar costos igualamos la derivada a cero (C'(n) = 0). Si el óptimo continuo da decimal (9.13) pero los servidores son enteros, evaluamos los dos enteros vecinos (9 y 10).",
          exampleTitle: "Comparando vecinos enteros:",
          exampleSteps: [
            "C(9) = 27 + 27.78 = 54.78 Bs.",
            "C(10) = 30 + 25 = 55.00 Bs → gana n = 9.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Observa la curva convexa de costo",
            instruction: "El punto verde muestra el costo actual C(n) sobre la curva en forma de U.",
          },
          {
            side: "right",
            title: "Ajusta los servidores a n = 9",
            instruction: "Mueve el slider hasta 9 servidores para alcanzar el costo mínimo entero (54.78 Bs).",
          },
        ],
        explanation: {
          why: "Si pones muy pocos servidores, cada uno se sobrecarga; si pones demasiados, pagas alquiler de más. El mínimo matemático da 9.13 servidores, y como no puedes contratar '0.13 servidores', comparas 9 (54.78 Bs) contra 10 (55 Bs) y gana 9.",
          realWorld: "Es el pan de cada día en infraestructura en la nube (AWS, Google Cloud): equilibrar el costo de alquilar máquinas frente al costo de latencia o espera de los usuarios.",
        },
        completed: mission3Ok,
        icon: <Sliders className="w-3.5 h-3.5 text-amber-400" />,
      },
      {
        id: "m4",
        title: "Sumas de Riemann e Integral Definida",
        shortTitle: "Sumas de Riemann",
        bookRef: "Sec. 4.5 • Cierre 4.10",
        formula: "∫₀² (t² + 1) dt = [t³/3 + t]₀²",
        objective:
          "Aumenta los rectángulos derechos a N ≥ 8 para ver cómo la suma de Riemann converge y selecciona el valor exacto de la integral.",
        hint: "Evaluando t³/3 + t en t = 2 da 8/3 + 2 = 14/3 ≈ 4.667. Con rectángulos derechos sobre una función creciente, la suma sobreestima.",
        theory: {
          concept: "La integral definida acumula una tasa en el tiempo (el área bajo la curva). Las sumas de Riemann la aproximan dividiendo el área en N rectángulos: cuantos más rectángulos uses, más exacta es.",
          exampleTitle: "Cálculo exacto:",
          exampleSteps: [
            "Antiderivada de t² + 1 es t³/3 + t.",
            "En t = 2: 2³/3 + 2 = 8/3 + 2 = 14/3 ≈ 4.667.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Visualiza los rectángulos bajo la curva",
            instruction: "Cada barra verde representa un subintervalo de ancho Δt = 2/N.",
          },
          {
            side: "right",
            title: "Sube N ≥ 8 y elige el valor exacto",
            instruction: "Desliza N a 8 o más y haz clic en el botón '14/3'.",
          },
        ],
        explanation: {
          why: "Cada rectángulo suma un pedacito de área bajo la curva. Con pocos rectángulos (N = 4) sobra bastante espacio por arriba (5.75 vs 4.667), pero al aumentar N los escalones se pegan a la curva y se acercan al valor exacto 14/3.",
          realWorld: "Si conoces cuántas solicitudes llegan por minuto (la tasa), la integral calcula el total acumulado en todo el día—igual que el odómetro de un auto acumula la distancia a partir de la velocidad.",
        },
        completed: mission4Ok,
        icon: <AreaChart className="w-3.5 h-3.5 text-teal-400" />,
      },
    ],
    [mission1Ok, mission2Ok, mission3Ok, mission4Ok]
  );

  return (
    <RetoShell
      {...props}
      capitulo={4}
      titulo="Cálculo"
      subtitulo="Analiza discontinuidades removibles, aproximaciones tangentes, optimización entera de servidores y sumas de Riemann."
      quizTitle="Reto Libro Cap. 4: Cálculo (Límites, Tangente, Optimización & Riemann)"
      heroIcon={<TrendingUp className="w-6 h-6 text-teal-400" />}
      missions={missions}
      activeMissionIndex={activeMission}
      onSelectMission={setActiveMission}
      theme={theme}
      onThemeChange={setTheme}
    >
      {/* MISIÓN 1: LÍMITES */}
      {activeMission === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Explorador de Límite: L(x) = (x² − 25) / (x − 5)</h4>
            <div className="flex flex-wrap gap-2">
              {[4.9, 4.99, 4.999, 5.001, 5.01, 5.1].map((v) => (
                <button
                  key={v}
                  onClick={() => setProbeX(v)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                    probeX === v ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                  }`}
                >
                  x = {v}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Carga probada x</div>
                <div className="text-xl font-mono font-black text-cyan-300">{probeX}</div>
              </div>
              <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Latencia L(x)</div>
                <div className="text-xl font-mono font-black text-emerald-400">{probeL.toFixed(3)} ms</div>
              </div>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Define la extensión continua L̃(5)</h4>
            <p className="text-xs text-slate-300">
              En x = 5 la fórmula original da 0/0. ¿Qué valor (en ms) completa el hueco para hacerla continua?
            </p>
            <input
              type="number"
              value={limitPatch}
              onChange={(e) => setLimitPatch(e.target.value)}
              placeholder="Ej: 10"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
            />
            {mission1Ok && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Correcto! L̃(5) = 10 ms elimina la discontinuidad removible.</span>
              </div>
            )}
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 2: DERIVADA Y TANGENTE */}
      {activeMission === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Modelo: T(n) = 0.02n² + 0.5n + 10</h4>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-xs space-y-1.5">
              <div>T(20) = 0.02(400) + 0.5(20) + 10 = 28 ms</div>
              <div>T'(n) = 0.04n + 0.5</div>
              <div className="text-cyan-300">Valor exacto en n=21: T(21) = 29.32 ms</div>
            </div>
            <p className="text-xs text-slate-300">
              La tangente en n = 20 aproxima T(21) con un error mínimo de apenas 0.02 ms.
            </p>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Calcula la sensibilidad y aproximación</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Sensibilidad T'(20)</label>
                <input
                  type="number"
                  step="0.1"
                  value={derivInput}
                  onChange={(e) => setDerivInput(e.target.value)}
                  placeholder="Ej: 1.3"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Aprox. ℓ(21) en ms</label>
                <input
                  type="number"
                  step="0.1"
                  value={approxInput}
                  onChange={(e) => setApproxInput(e.target.value)}
                  placeholder="Ej: 29.3"
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
                />
              </div>
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 3: OPTIMIZACIÓN ENTERA */}
      {activeMission === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Curva Convexa C(n) = 3n + 250/n</h4>
            <svg viewBox="0 0 360 175" className="w-full rounded-xl bg-black/40 border border-white/10">
              <line x1="35" y1="150" x2="340" y2="150" stroke="#475569" strokeWidth="1.5" />
              <line x1="35" y1="15" x2="35" y2="150" stroke="#475569" strokeWidth="1.5" />
              {/* Polyline for n=4..16 */}
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2.5"
                points={Array.from({ length: 13 })
                  .map((_, i) => {
                    const n = 4 + i;
                    const c = 3 * n + 250 / n;
                    const x = 35 + ((n - 4) / 12) * 290;
                    const y = 150 - ((c - 50) / 30) * 110;
                    return `${x},${Math.max(18, Math.min(145, y))}`;
                  })
                  .join(" ")}
              />
              {/* Selected point */}
              {(() => {
                const x = 35 + ((nServers - 4) / 12) * 290;
                const y = 150 - ((costN - 50) / 30) * 110;
                return <circle cx={x} cy={Math.max(18, Math.min(145, y))} r="6" fill="#10b981" />;
              })()}
            </svg>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle} space-y-2`}>
              <div className="flex justify-between text-xs font-bold">
                <span>Servidores enteros (n)</span>
                <span className="font-mono text-amber-300">{nServers} servidores</span>
              </div>
              <input
                type="range"
                min={4}
                max={16}
                step={1}
                value={nServers}
                onChange={(e) => setNServers(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className={`p-4 rounded-xl ${styles.bgCardSubtle} text-center`}>
              <div className="text-xs text-slate-400">Costo diario C({nServers})</div>
              <div className={`text-2xl font-mono font-black ${nServers === 9 ? "text-emerald-400" : "text-white"}`}>
                {costN.toFixed(2)} Bs
              </div>
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 4: SUMAS DE RIEMANN */}
      {activeMission === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Rectángulos Derechos sobre f(t) = t² + 1 en [0, 2]</h4>
            <svg viewBox="0 0 360 180" className="w-full rounded-xl bg-black/40 border border-white/10">
              <line x1="35" y1="155" x2="340" y2="155" stroke="#475569" strokeWidth="1.5" />
              <line x1="35" y1="15" x2="35" y2="155" stroke="#475569" strokeWidth="1.5" />
              {Array.from({ length: nRects }).map((_, i) => {
                const dx = 2 / nRects;
                const tRight = (i + 1) * dx;
                const hVal = tRight * tRight + 1;
                const wPx = 280 / nRects;
                const hPx = (hVal / 5.5) * 130;
                return (
                  <rect
                    key={i}
                    x={35 + i * wPx}
                    y={155 - hPx}
                    width={Math.max(2, wPx - 1)}
                    height={hPx}
                    fill="rgba(16,185,129,0.35)"
                    stroke="#10b981"
                    strokeWidth="1"
                  />
                );
              })}
            </svg>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle} space-y-2`}>
              <div className="flex justify-between text-xs font-bold">
                <span>Número de rectángulos (N)</span>
                <span className="font-mono text-cyan-300">N = {nRects}</span>
              </div>
              <input
                type="range"
                min={2}
                max={24}
                step={2}
                value={nRects}
                onChange={(e) => setNRects(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className={`p-3 rounded-xl ${styles.bgCardSubtle} text-center`}>
              <div className="text-[11px] text-slate-400">Suma de Riemann derecha</div>
              <div className="text-xl font-mono font-black text-amber-300">{riemannSum.toFixed(3)}</div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-bold text-slate-300">Valor exacto de ∫₀² (t² + 1) dt:</div>
              <div className="grid grid-cols-3 gap-2">
                {["4", "14/3", "16/3"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setExactChoice(opt)}
                    className={`py-2 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                      exactChoice === opt ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </RetoPanel>
        </div>
      )}
    </RetoShell>
  );
}
