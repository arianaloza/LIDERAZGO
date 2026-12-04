import React, { useMemo, useState } from "react";
import { CheckCircle2, Compass, KeyRound, Scale, TableProperties } from "lucide-react";
import RetoShell, { MissionConfig, RetoCommonProps, RetoPanel, RetoTheme, THEME_STYLES } from "./retos/RetoShell";

export type RetoCapitulo3Props = RetoCommonProps;

export default function RetoCapitulo3(props: RetoCapitulo3Props) {
  const [theme, setTheme] = useState<RetoTheme>(
    () => (localStorage.getItem("tortumath_student_theme") as RetoTheme) || props.initialTheme || "tortuga"
  );
  const [activeMission, setActiveMission] = useState(0);
  const styles = THEME_STYLES[theme];

  // Misión 1: Punto de equilibrio C_A(x) = 120 + 3x, C_B(x) = 60 + 5x
  const [xConsultas, setXConsultas] = useState(15);
  const costoA = 120 + 3 * xConsultas;
  const costoB = 60 + 5 * xConsultas;
  const mission1Ok = xConsultas === 30;

  // Misión 2: Cramer 2x + y = 11, x + 3y = 18 -> det(A)=5, x=3, y=5
  const [detA, setDetA] = useState("");
  const [xSol, setXSol] = useState("");
  const [ySol, setYSol] = useState("");
  const mission2Ok = detA.trim() === "5" && xSol.trim() === "3" && ySol.trim() === "5";

  // Misión 3: Transformación 2D & Determinante (Taller 3.3 & 3.4)
  const [orderMode, setOrderMode] = useState<"RS" | "SR" | "A">("RS");
  const [testedBothOrders, setTestedBothOrders] = useState(false);
  const [areaInput, setAreaInput] = useState("");
  const handleOrderSelect = (mode: "RS" | "SR") => {
    if (mode !== orderMode) setTestedBothOrders(true);
    setOrderMode(mode);
  };
  const mission3Ok = testedBothOrders && areaInput.trim() === "6";

  // Misión 4: Cifrado de Hill H = [[3,3],[2,5]] mod 26 sobre "HI" (7,8) -> (19,2) = "TC"
  const [hillOutput, setHillOutput] = useState("");
  const mission4Ok = hillOutput.trim().toUpperCase() === "TC";

  const missions: MissionConfig[] = useMemo(
    () => [
      {
        id: "m1",
        title: "Punto de Equilibrio en Planes de Procesamiento",
        shortTitle: "Equilibrio Lineal",
        bookRef: "Sec. 3.1 • Taller 3.1",
        formula: "120 + 3x = 60 + 5x ⇒ x = 30",
        objective:
          "Desliza el volumen de consultas x (en miles) hasta encontrar el punto exacto donde el Plan A y el Plan B cuestan lo mismo.",
        hint: "Iguala 120 + 3x = 60 + 5x. Al despejar, 60 = 2x, así que el equilibrio ocurre en x = 30 (210 Bs).",
        theory: {
          concept: "En servicios en la nube, un plan tiene cargo fijo más costo por uso. Igualar dos rectas de costo te dice exactamente a partir de qué volumen conviene cambiar de proveedor.",
          exampleTitle: "Punto de equilibrio:",
          exampleSteps: [
            "120 + 3x = 60 + 5x → 60 = 2x → x = 30.",
            "Antes de x = 30 conviene B; después de x = 30 conviene A.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Observa el cruce de las dos rectas",
            instruction: "El punto amarillo marca donde ambas tarifas cuestan exactamente lo mismo.",
          },
          {
            side: "right",
            title: "Desliza x hasta 30k",
            instruction: "Mueve el deslizador hasta x = 30k para comprobar que Plan A y Plan B empatan en 210 Bs.",
          },
        ],
        explanation: {
          why: "El Plan B empieza más barato (60 Bs vs 120 Bs), pero cobra más por cada consulta extra (+5 Bs vs +3 Bs). Por eso en x = 30k el Plan A lo alcanza (ambos en 210 Bs) y a partir de ahí el Plan A siempre sale más barato.",
          realWorld: "Cuando contratas un plan de internet, telefonía o servidores en la nube, comparar el costo fijo frente al costo por consumo te evita pagar de más cuando tu proyecto empieza a crecer.",
        },
        completed: mission1Ok,
        icon: <Scale className="w-3.5 h-3.5 text-emerald-400" />,
      },
      {
        id: "m2",
        title: "Sistemas de Ecuaciones y Regla de Cramer",
        shortTitle: "Cramer & det(A)",
        bookRef: "Sec. 3.2 y 3.4 • Cierre 3.8",
        formula: "x = det(Ax)/det(A), y = det(Ay)/det(A)",
        objective:
          "Resuelve el sistema 2x + y = 11, x + 3y = 18 calculando el determinante principal det(A) y los valores exactos de x e y.",
        hint: "det(A) = 2·3 − 1·1 = 5. det(Ax) = 11·3 − 1·18 = 15 → x = 3. det(Ay) = 2·18 − 11·1 = 25 → y = 5.",
        theory: {
          concept: "La Regla de Cramer resuelve sistemas lineales Ax = b usando determinantes. Si det(A) ≠ 0, el sistema tiene solución única.",
          exampleTitle: "Fórmula de Cramer 2×2:",
          exampleSteps: [
            "det(A) = 2(3) − 1(1) = 5.",
            "x = det(Ax)/5 = (11·3 − 1·18)/5 = 15/5 = 3.",
            "y = det(Ay)/5 = (2·18 − 11·1)/5 = 25/5 = 5.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Identifica la matriz A",
            instruction: "Revisa los coeficientes de 2x + y = 11 y x + 3y = 18 en el recuadro izquierdo.",
          },
          {
            side: "right",
            title: "Ingresa det(A), x e y",
            instruction: "Escribe 5 en det(A), 3 en Valor de x, y 5 en Valor de y.",
          },
        ],
        explanation: {
          why: "El determinante det(A) = 5 nos asegura que las dos rectas se cruzan en un único punto (no son paralelas). Al dividir los determinantes sustituidos entre 5, encontramos exactamente x = 3 e y = 5.",
          realWorld: "Así se reparten recursos limitados en una empresa: por ejemplo, cuántos servidores web y cuántas bases de datos puedes encender para aprovechar exactamente la memoria RAM y el procesador disponibles.",
        },
        completed: mission2Ok,
        icon: <TableProperties className="w-3.5 h-3.5 text-cyan-400" />,
      },
      {
        id: "m3",
        title: "Transformaciones Matriciales 2D y Área |det(A)|",
        shortTitle: "Matrices 2D y Área",
        bookRef: "Sec. 3.3–3.4 • Talleres 3.3–3.4",
        formula: "Área' = |det(A)| · Área",
        objective:
          "Compara R·S vs S·R en el plano 2D (no conmutan) e indica el área transformada del triángulo original (área 1) bajo A = [[2,1],[0,3]].",
        hint: "Alterna entre R·S y S·R para ver los dos puntos distintos. Luego det(A) = 2·3 − 1·0 = 6, así que el área nueva es 6·1 = 6.",
        theory: {
          concept: "En gráficos por computadora, rotar y escalar se representan con matrices. ¡El orden importa porque RS ≠ SR! Además, |det(A)| indica cuántas veces crece el área.",
          exampleTitle: "Área y determinante:",
          exampleSteps: [
            "det([[2,1],[0,3]]) = 2(3) − 1(0) = 6.",
            "Área nueva = |6| × Área original (1) = 6.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Compara R·S·p y S·R·p",
            instruction: "Haz clic en ambos botones para ver en el plano que (−1, 4) es distinto de (−2, 2).",
          },
          {
            side: "right",
            title: "Calcula la nueva área",
            instruction: "Escribe 6 en el campo de área nueva (|det(A)| · 1).",
          },
        ],
        explanation: {
          why: "Estirar una imagen horizontalmente y luego girarla no la deja en el mismo lugar que girarla primero y estirarla después (por eso RS ≠ SR). Y el determinante 6 significa que la nueva figura ocupa 6 veces más espacio.",
          realWorld: "Cada vez que haces zoom, rotas una foto en el celular o mueves un personaje en un videojuego 3D, la tarjeta gráfica está multiplicando matrices como estas miles de veces por segundo.",
        },
        completed: mission3Ok,
        icon: <Compass className="w-3.5 h-3.5 text-amber-400" />,
      },
      {
        id: "m4",
        title: "Cifrado de Hill Modular (mod 26)",
        shortTitle: "Cifrado de Hill",
        bookRef: "Sec. 3.4.7 • Cierre 3.10",
        formula: "C ≡ H · P (mod 26)",
        objective:
          "Usa la matriz clave H = [[3,3],[2,5]] para cifrar el bloque 'HI' (H=7, I=8) módulo 26 e ingresa las 2 letras resultantes.",
        hint: "3·7 + 3·8 = 45 ≡ 19 (T). 2·7 + 5·8 = 54 ≡ 2 (C). El bloque cifrado es TC.",
        theory: {
          concept: "El cifrado de Hill convierte letras en números (A=0..Z=25) y las multiplica por una matriz clave módulo 26 para ocultar patrones.",
          exampleTitle: "Cifrado de HI (7, 8):",
          exampleSteps: [
            "45 mod 26 = 19 → letra T.",
            "54 mod 26 = 2 → letra C. Resultado: TC.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Revisa la multiplicación mod 26",
            instruction: "Mira cómo 45 mod 26 da 19 (T) y 54 mod 26 da 2 (C).",
          },
          {
            side: "right",
            title: "Escribe el bloque cifrado",
            instruction: "Ingresa TC en el recuadro derecho para validar el cifrado.",
          },
        ],
        explanation: {
          why: "Al multiplicar la matriz clave H por las letras 'HI' (7 y 8) y tomar el residuo al dividir entre 26, las letras se mezclan entre sí y se transforman en 'TC'. Sin conocer la matriz inversa, un intruso no ve qué letra original era cuál.",
          realWorld: "Aunque hoy se usan cifrados mucho más grandes (como AES), el cifrado de Hill enseña la idea central de la criptografía moderna: usar matemáticas reversibles para proteger mensajes.",
        },
        completed: mission4Ok,
        icon: <KeyRound className="w-3.5 h-3.5 text-teal-400" />,
      },
    ],
    [mission1Ok, mission2Ok, mission3Ok, mission4Ok]
  );

  // Coordenadas SVG para gráfica Misión 1 (x: 0..60 -> 40..340, y: 0..400 -> 170..20)
  const mapX = (x: number) => 40 + (x / 60) * 300;
  const mapY = (y: number) => 170 - (y / 400) * 150;

  return (
    <RetoShell
      {...props}
      capitulo={3}
      titulo="Álgebra"
      subtitulo="Visualiza equilibrio de tarifas, regla de Cramer, transformaciones geométricas con determinantes y cifrado matricial de Hill."
      quizTitle="Reto Libro Cap. 3: Álgebra (Ecuaciones, Cramer, Matrices & Cifrado de Hill)"
      heroIcon={<TableProperties className="w-6 h-6 text-amber-400" />}
      missions={missions}
      activeMissionIndex={activeMission}
      onSelectMission={setActiveMission}
      theme={theme}
      onThemeChange={setTheme}
    >
      {/* MISIÓN 1: PUNTO DE EQUILIBRIO */}
      {activeMission === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Comparativa C_A(x) = 120 + 3x vs C_B(x) = 60 + 5x</h4>
            <svg viewBox="0 0 380 200" className="w-full rounded-xl bg-black/40 border border-white/10">
              <line x1="40" y1="170" x2="350" y2="170" stroke="#475569" strokeWidth="1.5" />
              <line x1="40" y1="15" x2="40" y2="170" stroke="#475569" strokeWidth="1.5" />
              {/* Plan A */}
              <line x1={mapX(0)} y1={mapY(120)} x2={mapX(60)} y2={mapY(300)} stroke="#10b981" strokeWidth="2.5" />
              {/* Plan B */}
              <line x1={mapX(0)} y1={mapY(60)} x2={mapX(60)} y2={mapY(360)} stroke="#06b6d4" strokeWidth="2.5" />
              {/* Equilibrium */}
              <circle cx={mapX(30)} cy={mapY(210)} r="5" fill="#fbbf24" />
              {/* Current X line */}
              <line x1={mapX(xConsultas)} y1="15" x2={mapX(xConsultas)} y2="170" stroke="#f59e0b" strokeDasharray="4 3" />
              <circle cx={mapX(xConsultas)} cy={mapY(costoA)} r="4" fill="#10b981" />
              <circle cx={mapX(xConsultas)} cy={mapY(costoB)} r="4" fill="#06b6d4" />
              <text x="295" y={mapY(300) - 6} fill="#34d399" fontSize="10" fontWeight="bold">
                Plan A
              </text>
              <text x="295" y={mapY(360) + 12} fill="#22d3ee" fontSize="10" fontWeight="bold">
                Plan B
              </text>
            </svg>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle} space-y-2`}>
              <div className="flex justify-between text-xs font-bold">
                <span>Consumo x (miles de consultas)</span>
                <span className="font-mono text-amber-300">{xConsultas}k</span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={5}
                value={xConsultas}
                onChange={(e) => setXConsultas(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-emerald-400 font-bold">Plan A (120 + 3x)</div>
                <div className="text-xl font-mono font-black text-white">{costoA} Bs</div>
              </div>
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-cyan-400 font-bold">Plan B (60 + 5x)</div>
                <div className="text-xl font-mono font-black text-white">{costoB} Bs</div>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-black/30 border border-white/10 text-xs text-slate-300">
              {costoA === costoB ? (
                <span className="text-emerald-400 font-bold">¡Equilibrio exacto en x = 30 (ambos cuestan 210 Bs)!</span>
              ) : costoA < costoB ? (
                <span>Conviene el <strong>Plan A</strong> (ahorras {costoB - costoA} Bs).</span>
              ) : (
                <span>Conviene el <strong>Plan B</strong> (ahorras {costoA - costoB} Bs).</span>
              )}
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 2: CRAMER */}
      {activeMission === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Sistema Lineal 2×2</h4>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-sm space-y-1">
              <div>2x + 1y = 11</div>
              <div>1x + 3y = 18</div>
            </div>
            <div className="text-xs text-slate-300 leading-relaxed">
              Matriz de coeficientes: <code className="text-amber-300">A = [[2, 1], [1, 3]]</code>.
              Recuerda que <code className="text-cyan-300">det([[a,b],[c,d]]) = ad − bc</code>.
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Ingresa tus resultados por Cramer</h4>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "det(A)", val: detA, set: setDetA, ph: "5" },
                { label: "Valor de x", val: xSol, set: setXSol, ph: "3" },
                { label: "Valor de y", val: ySol, set: setYSol, ph: "5" },
              ].map((f) => (
                <div key={f.label} className="space-y-1">
                  <label className="text-xs font-bold text-slate-300">{f.label}</label>
                  <input
                    type="number"
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    placeholder={f.ph}
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
                  />
                </div>
              ))}
            </div>
            {mission2Ok && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Correcto! 2(3) + 5 = 11 y 3 + 3(5) = 18.</span>
              </div>
            )}
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 3: TRANSFORMACIONES 2D */}
      {activeMission === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Composición RS vs SR sobre p = (2, 1)ᵀ</h4>
            <div className="flex gap-2">
              <button
                onClick={() => handleOrderSelect("RS")}
                className={`flex-1 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  orderMode === "RS" ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                }`}
              >
                R·S·p (Escalar → Rotar)
              </button>
              <button
                onClick={() => handleOrderSelect("SR")}
                className={`flex-1 py-2 rounded-xl border text-xs font-bold cursor-pointer ${
                  orderMode === "SR" ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                }`}
              >
                S·R·p (Rotar → Escalar)
              </button>
            </div>

            <svg viewBox="-60 -110 180 150" className="w-full h-48 rounded-xl bg-black/40 border border-white/10">
              <line x1="-55" y1="0" x2="115" y2="0" stroke="#475569" strokeWidth="1" />
              <line x1="0" y1="-105" x2="0" y2="35" stroke="#475569" strokeWidth="1" />
              {/* Original p=(2,1) scaled x20 */}
              <circle cx="40" cy="-20" r="4" fill="#94a3b8" />
              <text x="45" y="-22" fill="#94a3b8" fontSize="8">
                p(2,1)
              </text>
              {/* Transformed */}
              {orderMode === "RS" ? (
                <>
                  <circle cx="-20" cy="-80" r="5" fill="#10b981" />
                  <text x="-12" y="-82" fill="#34d399" fontSize="9" fontWeight="bold">
                    RSp(-1,4)
                  </text>
                </>
              ) : (
                <>
                  <circle cx="-40" cy="-40" r="5" fill="#06b6d4" />
                  <text x="-32" y="-42" fill="#22d3ee" fontSize="9" fontWeight="bold">
                    SRp(-2,2)
                  </text>
                </>
              )}
            </svg>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Cambio de Área con A = [[2,1],[0,3]]</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Un triángulo tiene vértices (0,0), (2,0), (0,1), con área original = 1. Al transformarlo con la matriz{" "}
              <code className="text-amber-300">A = [[2, 1], [0, 3]]</code>, ¿cuál es el área de la nueva figura?
            </p>
            <input
              type="number"
              value={areaInput}
              onChange={(e) => setAreaInput(e.target.value)}
              placeholder="Área nueva = |det(A)| · 1"
              className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white"
            />
            <div className="text-xs text-slate-400">
              {testedBothOrders
                ? "✓ Ya comparaste RS y SR (comprobado que RS ≠ SR)."
                : "Haz clic en R·S·p y S·R·p para comparar ambas composiciones."}
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 4: CIFRADO DE HILL */}
      {activeMission === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Cifrado de Hill: H · [7, 8]ᵀ mod 26</h4>
            <div className="p-4 rounded-xl bg-black/40 border border-white/10 font-mono text-xs sm:text-sm space-y-2">
              <div>Alfabeto: A=0, B=1, C=2, ..., H=7, I=8, ..., T=19, ..., Z=25</div>
              <div className="text-cyan-300">Fila 1: 3(7) + 3(8) = 21 + 24 = 45 ≡ 19 (mod 26)</div>
              <div className="text-amber-300">Fila 2: 2(7) + 5(8) = 14 + 40 = 54 ≡ 2 (mod 26)</div>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Mensaje Cifrado (2 letras)</h4>
            <input
              type="text"
              maxLength={2}
              value={hillOutput}
              onChange={(e) => setHillOutput(e.target.value)}
              placeholder="Ej: TC"
              className="w-full px-4 py-2.5 rounded-xl bg-black/40 border border-white/15 text-lg font-mono font-black tracking-widest uppercase text-center text-white"
            />
            {mission4Ok && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Exacto! HI se cifra como TC bajo H mod 26.</span>
              </div>
            )}
          </RetoPanel>
        </div>
      )}
    </RetoShell>
  );
}
