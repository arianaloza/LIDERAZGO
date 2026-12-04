import React, { useMemo, useState } from "react";
import { Calculator, CheckCircle2, Clock, Network, Server } from "lucide-react";
import RetoShell, { MissionConfig, RetoCommonProps, RetoPanel, RetoTheme, THEME_STYLES } from "./retos/RetoShell";

export type RetoCapitulo2Props = RetoCommonProps;

export default function RetoCapitulo2(props: RetoCapitulo2Props) {
  const [theme, setTheme] = useState<RetoTheme>(
    () => (localStorage.getItem("tortumath_student_theme") as RetoTheme) || props.initialTheme || "tortuga"
  );
  const [activeMission, setActiveMission] = useState(0);
  const styles = THEME_STYLES[theme];

  // Misión 1: Matriz de Conteo con Incompatibilidades (Taller 2.1)
  // 3 navegadores x 2 SO, pero 1 navegador solo en 1 SO -> 5 parejas x 4 perfiles = 20 casos
  const [perfiles, setPerfiles] = useState(2);
  const [compatMatrix, setCompatMatrix] = useState<boolean[]>([true, true, true, true, true, false]);
  const validPairs = compatMatrix.filter(Boolean).length;
  const totalValidCases = validPairs * perfiles;
  const mission1Ok = validPairs === 5 && perfiles === 4 && totalValidCases === 20;

  // Misión 2: Euclides (18, 30) & Índice Circular mod 15 (Taller 2.4 + Cierre 2.7)
  const [mcmInput, setMcmInput] = useState("");
  const [turnos, setTurnos] = useState(0);
  const posCircular = (4 + 6 * turnos) % 15;
  const mission2Ok = mcmInput.trim() === "90" && turnos >= 8;

  // Misión 3: Dijkstra (Cierre 2.9: AB=3, AC=1, CB=1, BD=2, CD=6)
  const [visitedOrder, setVisitedOrder] = useState<string[]>(["A"]);
  const targetOrder = ["A", "C", "B", "D"];
  const handleVisitNode = (node: string) => {
    if (visitedOrder.includes(node)) return;
    setVisitedOrder((prev) => [...prev, node]);
  };
  const resetDijkstra = () => setVisitedOrder(["A"]);
  const dijkstraExact =
    visitedOrder.length === targetOrder.length && visitedOrder.every((v, i) => v === targetOrder[i]);

  // Misión 4: Topología en Anillo A-B-C-D-A (Cierre 2.10)
  // 4 enlaces: AB, BC, CD, DA. Conectado si fallan 0 o 1 enlace (5 de 16 estados).
  const [linkFailures, setLinkFailures] = useState<[boolean, boolean, boolean, boolean]>([false, false, false, false]);
  const [connectedStatesAnswer, setConnectedStatesAnswer] = useState("");
  const failedCount = linkFailures.filter(Boolean).length;
  const ringConnected = failedCount <= 1;
  const toggleLink = (idx: number) => {
    setLinkFailures((prev) => {
      const next = [...prev] as [boolean, boolean, boolean, boolean];
      next[idx] = !next[idx];
      return next;
    });
  };
  const mission4Ok = failedCount >= 2 && connectedStatesAnswer === "5";

  const missions: MissionConfig[] = useMemo(
    () => [
      {
        id: "m1",
        title: "Matriz de Pruebas con Incompatibilidades",
        shortTitle: "Conteo y Matriz",
        bookRef: "Sec. 2.1 • Taller 2.1",
        formula: "Casos = (2·2 + 1·1) · 4 = 20",
        objective:
          "Mantén 5 parejas válidas navegador–SO en la matriz y ajusta los perfiles a 4 para obtener exactamente 20 casos válidos.",
        hint: "Con 2 navegadores completos (2×2 = 4) y 1 navegador restringido a 1 SO (1×1 = 1), tienes 5 parejas válidas. Multiplica por 4 perfiles para llegar a 20.",
        theory: {
          concept: "El principio multiplicativo solo se aplica directo cuando todas las opciones se combinan libremente. Si hay incompatibilidades (ej. Safari no corre en Linux), separamos en casos válidos y sumamos.",
          exampleTitle: "Conteo con restricciones:",
          exampleSteps: [
            "Chrome y Firefox (2) × 2 SO = 4 parejas.",
            "Safari (1) × 1 SO = 1 pareja. Total = 5 parejas.",
            "Con 4 perfiles: 5 × 4 = 20 casos válidos.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Revisa la matriz Navegador × SO",
            instruction: "Deja 5 celdas en '✓ Compatible' y 1 en '✕ Incompatible' (por ejemplo Safari en Windows o Linux).",
          },
          {
            side: "right",
            title: "Ajusta los perfiles a 4",
            instruction: "Mueve el deslizador de perfiles hasta 4 para obtener 5 × 4 = 20 casos totales.",
          },
        ],
        explanation: {
          why: "Sin restricciones tendrías 3 × 2 × 4 = 24 pruebas, pero Safari no corre en uno de los sistemas, así que se descartan 4 combinaciones imposibles y quedan exactamente 20 pruebas reales.",
          realWorld: "Un equipo de calidad (QA) usa estas matrices antes de lanzar una app para calcular cuántas horas de prueba necesita realmente y no perder tiempo intentando probar combinaciones que no existen.",
        },
        completed: mission1Ok,
        icon: <Calculator className="w-3.5 h-3.5 text-emerald-400" />,
      },
      {
        id: "m2",
        title: "Sincronización por Euclides y Reloj Modular",
        shortTitle: "Euclides y Módulo",
        bookRef: "Sec. 2.4–2.5 • Taller 2.4",
        formula: "MCM(18,30) = 18·30 / MCD(18,30)",
        objective:
          "Calcula el MCM de dos respaldos (18 y 30 min) e ingresa el resultado, luego avanza el índice circular (inicio 4, paso +6 mod 15) hasta el turno 8.",
        hint: "MCD(18,30) = 6, así que MCM = 540 / 6 = 90 minutos. Luego presiona 'Avanzar +1 turno' 8 veces para ver (4 + 48) mod 15 = 7.",
        theory: {
          concept: "El algoritmo de Euclides encuentra el Máximo Común Divisor (MCD) dividiendo residuos. Con él calculamos el MCM para sincronizar tareas periódicas. La aritmética modular (mod N) modela arreglos circulares y relojes.",
          exampleTitle: "Euclides + Reloj Modular:",
          exampleSteps: [
            "MCD(18, 30) = 6 → MCM(18, 30) = (18 × 30) / 6 = 90 min.",
            "En anillo de 15 posiciones: pos = (4 + 6 · turno) mod 15.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Calcula el MCM",
            instruction: "Mira los pasos de Euclides (MCD = 6) y escribe 90 en el campo de MCM.",
          },
          {
            side: "right",
            title: "Gira el reloj modular 8 veces",
            instruction: "Haz clic en 'Avanzar +1 turno (+6 mod 15)' hasta llegar al Turno 8.",
          },
        ],
        explanation: {
          why: "Cada 18 y 30 minutos las tareas avanzan a distinto ritmo; 90 es el primer minuto donde ambos ciclos completan vueltas exactas (5 vueltas de 18 min y 3 vueltas de 30 min). En el reloj módulo 15, al llegar al 14 das la vuelta al 0 como en un reloj normal.",
          realWorld: "Sirve para saber cuándo chocarán dos copias de seguridad automáticas para evitar que saturen el disco duro, y los índices circulares se usan en colas de turnos y cifrado de mensajes.",
        },
        completed: mission2Ok,
        icon: <Clock className="w-3.5 h-3.5 text-cyan-400" />,
      },
      {
        id: "m3",
        title: "Camino Más Corto con Dijkstra en Red",
        shortTitle: "Grafo y Dijkstra",
        bookRef: "Sec. 2.6 • Cierre 2.9",
        formula: "d(v) = min(d(v), d(u) + w(u,v))",
        objective:
          "Partiendo desde A, haz clic en los nodos en el orden exacto en que Dijkstra los fija hasta llegar a D (costo mínimo = 4).",
        hint: "Desde A (0), el vecino más cercano es C (1). Desde C, B baja a 1+1 = 2 (mejor que 3 directo). Finalmente desde B llegas a D con costo 2+2 = 4.",
        theory: {
          concept: "El algoritmo de Dijkstra encuentra la ruta más barata en redes con pesos positivos. En cada paso fija el nodo no visitado con menor distancia acumulada y actualiza a sus vecinos.",
          exampleTitle: "Traza desde A:",
          exampleSteps: [
            "Inicio: A=0. Vecinos: C=1, B=3 → fijamos C (1).",
            "Desde C: B mejora a 1+1=2; D=1+6=7 → fijamos B (2).",
            "Desde B: D mejora a 2+2=4 → fijamos D (4).",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Haz clic en los nodos en orden Dijkstra",
            instruction: "A ya está fijado. Haz clic en C, luego en B y por último en D sobre el grafo.",
          },
          {
            side: "right",
            title: "Comprueba la secuencia A → C → B → D",
            instruction: "Si te equivocas, presiona 'Reiniciar recorrido' para intentarlo de nuevo.",
          },
        ],
        explanation: {
          why: "Aunque hay un camino directo A → B que cuesta 3, dar un pequeño rodeo por C (A → C → B) solo cuesta 1 + 1 = 2. Sumando el tramo final a D (+2), el total baja a 4.",
          realWorld: "Es la misma lógica que usa Google Maps para elegir la ruta con menos tráfico, o los routers de Internet para enviar tus mensajes por los cables menos congestionados.",
        },
        completed: dijkstraExact,
        icon: <Network className="w-3.5 h-3.5 text-amber-400" />,
      },
      {
        id: "m4",
        title: "Disponibilidad y Corte en Anillo de Servidores",
        shortTitle: "Anillo y Redundancia",
        bookRef: "Sec. 2.7 • Cierre 2.10",
        formula: "Estados conectados = C(4,0) + C(4,1) = 5",
        objective:
          "Simula un corte de enlace haciendo fallar al menos 2 enlaces en el anillo A–B–C–D–A y responde cuántos de los 16 estados totales mantienen la red conectada.",
        hint: "Un ciclo de 4 enlaces soporta 0 fallos (1 estado) o 1 fallo (4 estados). Con 2 o más fallos el anillo se parte. Total conectado = 5 de 16.",
        theory: {
          concept: "En redes de servidores, una topología en anillo tolera 1 enlace caído porque los datos dan la vuelta por el otro lado. Con 2 enlaces caídos, el anillo se divide en islas desconectadas.",
          exampleTitle: "Combinatoria de fallos (4 enlaces):",
          exampleSteps: [
            "0 fallos: C(4,0) = 1 estado conectado.",
            "1 fallo: C(4,1) = 4 estados conectados. Total = 5 de 16.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Simula un corte en el anillo",
            instruction: "Haz clic sobre al menos 2 enlaces verdes del anillo para ver cómo la red pasa a PARTICIONADA.",
          },
          {
            side: "right",
            title: "Selecciona los estados conectados",
            instruction: "Elige el botón '5' (1 estado sin fallos + 4 estados con 1 fallo).",
          },
        ],
        explanation: {
          why: "En un anillo cerrado, si se corta 1 solo cable, los servidores todavía pueden comunicarse dando la vuelta por el otro lado (eso da 1 estado sin fallos + 4 estados con 1 fallo = 5). Pero si se cortan 2 cables, la red queda partida en dos islas.",
          realWorld: "Las redes de fibra óptica de las ciudades se construyen en anillo justamente para que, si una excavadora corta un cable por accidente, el servicio de Internet siga funcionando sin que nadie lo note.",
        },
        completed: mission4Ok,
        icon: <Server className="w-3.5 h-3.5 text-teal-400" />,
      },
    ],
    [mission1Ok, mission2Ok, dijkstraExact, mission4Ok]
  );

  return (
    <RetoShell
      {...props}
      capitulo={2}
      titulo="Matemática discreta"
      subtitulo="Explora matrices de compatibilidad, algoritmo de Euclides, aritmética modular, Dijkstra y tolerancia a fallos en grafos."
      quizTitle="Reto Libro Cap. 2: Matemática discreta (Conteo, Euclides, Modular & Grafos)"
      heroIcon={<Network className="w-6 h-6 text-cyan-400" />}
      missions={missions}
      activeMissionIndex={activeMission}
      onSelectMission={setActiveMission}
      theme={theme}
      onThemeChange={setTheme}
    >
      {/* MISIÓN 1: MATRIZ DE COMPATIBILIDAD */}
      {activeMission === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Matriz Navegador × Sistema Operativo</h4>
            <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
              <div className="text-slate-400 py-2">Navegador \ SO</div>
              <div className="text-cyan-300 py-2 bg-black/30 rounded-lg">Linux</div>
              <div className="text-emerald-300 py-2 bg-black/30 rounded-lg">Windows</div>
              {["Chrome", "Firefox", "Safari"].map((nav, r) => (
                <React.Fragment key={nav}>
                  <div className="flex items-center justify-center text-slate-200 bg-black/20 rounded-lg py-2">{nav}</div>
                  {[0, 1].map((c) => {
                    const idx = r * 2 + c;
                    const active = compatMatrix[idx];
                    return (
                      <button
                        key={c}
                        onClick={() =>
                          setCompatMatrix((prev) => prev.map((v, i) => (i === idx ? !v : v)))
                        }
                        className={`py-2.5 rounded-xl border font-mono cursor-pointer transition-all ${
                          active
                            ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                            : "bg-rose-500/15 border-rose-500/40 text-rose-300"
                        }`}
                      >
                        {active ? "✓ Compatible" : "✕ Incompatible"}
                      </button>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Perfiles de Prueba y Tiempo Total</h4>
            <div className={`p-3.5 rounded-xl ${styles.bgCardSubtle} space-y-2`}>
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Cantidad de Perfiles</span>
                <span className="font-mono text-cyan-300">{perfiles} perfiles</span>
              </div>
              <input
                type="range"
                min={1}
                max={6}
                value={perfiles}
                onChange={(e) => setPerfiles(Number(e.target.value))}
                className={`w-full cursor-pointer ${styles.sliderAccent}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Parejas válidas</div>
                <div className="text-xl font-mono font-black text-white">{validPairs} / 6</div>
              </div>
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Casos Totales</div>
                <div className={`text-xl font-mono font-black ${totalValidCases === 20 ? "text-emerald-400" : "text-amber-300"}`}>
                  {totalValidCases}
                </div>
              </div>
            </div>

            <div className="text-xs text-slate-300 bg-black/30 p-3 rounded-xl border border-white/10">
              Con 6 min por caso y 4 ejecutores en paralelo: tiempo ideal ={" "}
              <strong className="text-amber-300">{(totalValidCases * 6) / 4} minutos</strong>.
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 2: EUCLIDES Y RELOJ MODULAR */}
      {activeMission === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Algoritmo de Euclides: Respaldos cada 18 y 30 min</h4>
            <div className="space-y-1.5 font-mono text-xs bg-black/40 p-3.5 rounded-xl border border-white/10">
              <div>30 = 1 · (18) + 12</div>
              <div>18 = 1 · (12) + 6</div>
              <div className="text-emerald-400 font-bold">12 = 2 · (6) + 0  ⇒  MCD(18, 30) = 6 min</div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 block">
                ¿Cada cuántos minutos coinciden ambos respaldos (MCM)?
              </label>
              <input
                type="number"
                value={mcmInput}
                onChange={(e) => setMcmInput(e.target.value)}
                placeholder="Ej: 90"
                className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-sm font-mono text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} flex flex-col items-center space-y-4`}>
            <h4 className="font-extrabold text-sm text-white self-start">Índice Circular (mod 15): Inicio 4, Paso +6</h4>
            <svg viewBox="0 0 220 220" className="w-48 h-48">
              <circle cx="110" cy="110" r="82" fill="none" stroke="#334155" strokeWidth="2" />
              {Array.from({ length: 15 }).map((_, i) => {
                const angle = (i / 15) * Math.PI * 2 - Math.PI / 2;
                const x = 110 + 82 * Math.cos(angle);
                const y = 110 + 82 * Math.sin(angle);
                const isCurrent = i === posCircular;
                return (
                  <g key={i}>
                    <circle
                      cx={x}
                      cy={y}
                      r={isCurrent ? 14 : 10}
                      fill={isCurrent ? "#10b981" : "#0f172a"}
                      stroke={isCurrent ? "#a7f3d0" : "#475569"}
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      fill={isCurrent ? "#000000" : "#cbd5e1"}
                      fontSize="10"
                      fontWeight="bold"
                    >
                      {i}
                    </text>
                  </g>
                );
              })}
              <text x="110" y="106" textAnchor="middle" fill="#94a3b8" fontSize="11">
                Turno {turnos}
              </text>
              <text x="110" y="124" textAnchor="middle" fill="#34d399" fontSize="16" fontWeight="bold">
                pos = {posCircular}
              </text>
            </svg>

            <div className="flex gap-2 w-full">
              <button
                onClick={() => setTurnos((t) => t + 1)}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-black cursor-pointer ${styles.accentBg}`}
              >
                Avanzar +1 turno (+6 mod 15)
              </button>
              <button
                onClick={() => setTurnos(0)}
                className="py-2 px-3 rounded-xl text-xs font-bold bg-white/5 border border-white/10 text-slate-300 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 3: DIJKSTRA */}
      {activeMission === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Haz clic en los nodos en orden de visita Dijkstra (desde A)</h4>
            <svg viewBox="0 0 400 210" className="w-full rounded-xl bg-black/40 border border-white/10">
              {/* Edges */}
              {[
                { x1: 70, y1: 105, x2: 200, y2: 45, w: "3", lx: 128, ly: 64 },
                { x1: 70, y1: 105, x2: 200, y2: 165, w: "1", lx: 128, ly: 148, best: true },
                { x1: 200, y1: 165, x2: 200, y2: 45, w: "1", lx: 214, ly: 108, best: true },
                { x1: 200, y1: 45, x2: 330, y2: 105, w: "2", lx: 272, ly: 64, best: true },
                { x1: 200, y1: 165, x2: 330, y2: 105, w: "6", lx: 272, ly: 148 },
              ].map((e, i) => (
                <g key={i}>
                  <line
                    x1={e.x1}
                    y1={e.y1}
                    x2={e.x2}
                    y2={e.y2}
                    stroke={dijkstraExact && e.best ? "#10b981" : "#475569"}
                    strokeWidth={dijkstraExact && e.best ? "3.5" : "2"}
                  />
                  <text x={e.lx} y={e.ly} fill="#fbbf24" fontSize="13" fontWeight="bold">
                    {e.w}
                  </text>
                </g>
              ))}
              {/* Nodes */}
              {[
                { id: "A", x: 70, y: 105 },
                { id: "B", x: 200, y: 45 },
                { id: "C", x: 200, y: 165 },
                { id: "D", x: 330, y: 105 },
              ].map((n) => {
                const idx = visitedOrder.indexOf(n.id);
                const visited = idx !== -1;
                return (
                  <g key={n.id} onClick={() => handleVisitNode(n.id)} className="cursor-pointer">
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r="22"
                      fill={visited ? "#10b981" : "#0f172a"}
                      stroke={visited ? "#a7f3d0" : "#38bdf8"}
                      strokeWidth="2.5"
                    />
                    <text
                      x={n.x}
                      y={n.y + 5}
                      textAnchor="middle"
                      fill={visited ? "#000000" : "#ffffff"}
                      fontSize="14"
                      fontWeight="bold"
                    >
                      {n.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Secuencia Seleccionada</h4>
            <div className="p-3.5 rounded-xl bg-black/40 border border-white/10 font-mono text-sm text-cyan-300">
              {visitedOrder.join(" → ")}
            </div>
            <div className="text-xs text-slate-300 space-y-1">
              <div>• d(A) = 0</div>
              <div>• d(C) = 1 (menor vecino desde A)</div>
              <div>• d(B) = min(3, 1 + 1) = 2</div>
              <div>• d(D) = min(1 + 6, 2 + 2) = 4</div>
            </div>
            <button
              onClick={resetDijkstra}
              className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-slate-300 cursor-pointer"
            >
              Reiniciar recorrido
            </button>
            {dijkstraExact && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Ruta óptima A → C → B → D con costo total 4!</span>
              </div>
            )}
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 4: ANILLO DE SERVIDORES */}
      {activeMission === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} flex flex-col items-center space-y-3`}>
            <h4 className="font-extrabold text-sm text-white self-start">Haz clic en los enlaces para simular fallos</h4>
            <svg viewBox="0 0 260 200" className="w-full max-w-xs rounded-xl bg-black/40 border border-white/10">
              {[
                { idx: 0, x1: 60, y1: 45, x2: 200, y2: 45, label: "A-B" },
                { idx: 1, x1: 200, y1: 45, x2: 200, y2: 155, label: "B-C" },
                { idx: 2, x1: 200, y1: 155, x2: 60, y2: 155, label: "C-D" },
                { idx: 3, x1: 60, y1: 155, x2: 60, y2: 45, label: "D-A" },
              ].map((edge) => {
                const failed = linkFailures[edge.idx];
                return (
                  <line
                    key={edge.idx}
                    x1={edge.x1}
                    y1={edge.y1}
                    x2={edge.x2}
                    y2={edge.y2}
                    stroke={failed ? "#f43f5e" : "#10b981"}
                    strokeWidth="6"
                    strokeDasharray={failed ? "6 4" : undefined}
                    className="cursor-pointer"
                    onClick={() => toggleLink(edge.idx)}
                  />
                );
              })}
              {[
                { id: "A", x: 60, y: 45 },
                { id: "B", x: 200, y: 45 },
                { id: "C", x: 200, y: 155 },
                { id: "D", x: 60, y: 155 },
              ].map((n) => (
                <g key={n.id}>
                  <circle cx={n.x} cy={n.y} r="18" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="bold">
                    {n.id}
                  </text>
                </g>
              ))}
            </svg>
            <div
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                ringConnected
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                  : "bg-rose-500/15 border-rose-500/40 text-rose-300"
              }`}
            >
              {ringConnected
                ? `Red CONECTADA (${failedCount} enlace caído)`
                : `Red PARTICIONADA (${failedCount} enlaces caídos)`}
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Conteo de Estados Conectados (de 2⁴ = 16)</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Cada uno de los 4 enlaces puede estar activo o caído (16 estados en total). ¿En cuántos de esos 16 estados
              todos los servidores siguen comunicados entre sí?
            </p>
            <div className="grid grid-cols-4 gap-2">
              {["1", "4", "5", "8"].map((val) => (
                <button
                  key={val}
                  onClick={() => setConnectedStatesAnswer(val)}
                  className={`py-2.5 rounded-xl border text-sm font-mono font-black cursor-pointer ${
                    connectedStatesAnswer === val ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-400">
              Pista rápida: suma 0 fallos + 1 fallo cualquiera.
            </div>
          </RetoPanel>
        </div>
      )}
    </RetoShell>
  );
}
