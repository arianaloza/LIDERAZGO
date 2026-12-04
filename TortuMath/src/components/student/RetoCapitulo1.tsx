import React, { useMemo, useState } from "react";
import { Binary, CheckCircle2, GitBranch, Lock, ShieldCheck, TrendingDown, Users, Unlock } from "lucide-react";
import RetoShell, { MissionConfig, RetoCommonProps, RetoPanel, RetoTheme, THEME_STYLES } from "./retos/RetoShell";

export type RetoCapitulo1Props = RetoCommonProps;

export default function RetoCapitulo1(props: RetoCapitulo1Props) {
  const [theme, setTheme] = useState<RetoTheme>(
    () => (localStorage.getItem("tortumath_student_theme") as RetoTheme) || props.initialTheme || "tortuga"
  );
  const [activeMission, setActiveMission] = useState(0);
  const styles = THEME_STYLES[theme];

  // Misión 1: Conjuntos e Inclusión-Exclusión (U=300, W=180, M=140, W∩M=80)
  const [soloWeb, setSoloWeb] = useState(80);
  const [ambos, setAmbos] = useState(80);
  const [soloMovil, setSoloMovil] = useState(40);
  const [inactivos, setInactivos] = useState(100);
  const totalVenn = soloWeb + ambos + soloMovil + inactivos;
  const mission1Ok = soloWeb === 100 && ambos === 80 && soloMovil === 60 && inactivos === 60;

  // Misión 2: Lógica Booleana & De Morgan (P = T ∧ A ∧ ¬M)
  const [tokenValido, setTokenValido] = useState(true);
  const [cuentaActiva, setCuentaActiva] = useState(true);
  const [mantenimiento, setMantenimiento] = useState(false);
  const [testedGrant, setTestedGrant] = useState(true);
  const [testedBlock, setTestedBlock] = useState(false);
  const [deMorganChoice, setDeMorganChoice] = useState<string>("");

  const accessGranted = tokenValido && cuentaActiva && !mantenimiento;
  const handleToggleBool = (which: "T" | "A" | "M") => {
    const nextT = which === "T" ? !tokenValido : tokenValido;
    const nextA = which === "A" ? !cuentaActiva : cuentaActiva;
    const nextM = which === "M" ? !mantenimiento : mantenimiento;
    setTokenValido(nextT);
    setCuentaActiva(nextA);
    setMantenimiento(nextM);
    const nextAccess = nextT && nextA && !nextM;
    if (nextAccess) setTestedGrant(true);
    else setTestedBlock(true);
  };
  const mission2Ok = testedGrant && testedBlock && deMorganChoice === "or_neg";

  // Misión 3: Relaciones y Cierre Transitivo R+ sobre {1,2,3,4}
  // R = {(1,2),(2,3),(3,4)} -> faltan (1,3), (2,4), (1,4)
  const [selectedClosure, setSelectedClosure] = useState<string[]>([]);
  const [installOrder, setInstallOrder] = useState<string>("");
  const requiredIndirect = ["1,3", "2,4", "1,4"];
  const togglePair = (key: string) => {
    setSelectedClosure((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  };
  const closureExact =
    requiredIndirect.every((k) => selectedClosure.includes(k)) &&
    selectedClosure.length === requiredIndirect.length;
  const mission3Ok = closureExact && installOrder === "4-3-2-1";

  // Misión 4: Big-O y Descenso del Gradiente J(w,b) = (w-2)^2 + 2(b+1)^2
  const [bigOChoice, setBigOChoice] = useState<string>("");
  const [wVal, setWVal] = useState<number>(0);
  const [bVal, setBVal] = useState<number>(1);
  const [stepsTaken, setStepsTaken] = useState<number>(0);
  const alpha = 0.1;
  const currentLoss = (wVal - 2) ** 2 + 2 * (bVal + 1) ** 2;

  const takeGradientStep = () => {
    const gradW = 2 * (wVal - 2);
    const gradB = 4 * (bVal + 1);
    setWVal(Number((wVal - alpha * gradW).toFixed(4)));
    setBVal(Number((bVal - alpha * gradB).toFixed(4)));
    setStepsTaken((s) => s + 1);
  };
  const resetGradient = () => {
    setWVal(0);
    setBVal(1);
    setStepsTaken(0);
  };
  const mission4Ok = bigOChoice === "On2" && stepsTaken >= 2 && currentLoss < 3.5;

  const missions: MissionConfig[] = useMemo(
    () => [
      {
        id: "m1",
        title: "Inclusión–Exclusión en Usuarios de Plataforma",
        shortTitle: "Conjuntos y Venn",
        bookRef: "Sec. 1.1 • Taller 1.1",
        formula: "|W ∪ M| = |W| + |M| − |W ∩ M|",
        objective:
          "De U = 300 usuarios, 180 usan web (W), 140 móvil (M) y 80 ambas. Ajusta las 4 regiones disjuntas del diagrama de Venn.",
        hint: "Solo Web = 180 − 80 = 100. Solo Móvil = 140 − 80 = 60. Activos = 100 + 80 + 60 = 240, así que Inactivos = 300 − 240 = 60.",
        theory: {
          concept: "En bases de datos y analítica, cuando sumas usuarios de Web y Móvil, los que usan ambos se cuentan dos veces. Por eso restamos la intersección |W ∩ M|.",
          exampleTitle: "Ejemplo rápido (Inclusión–Exclusión):",
          exampleSteps: [
            "Solo Web = |W| − |W ∩ M| = 180 − 80 = 100.",
            "Solo Móvil = |M| − |W ∩ M| = 140 − 80 = 60.",
            "Activos = 100 + 80 + 60 = 240 → Inactivos = 300 − 240 = 60.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Observa el diagrama de Venn",
            instruction: "Aquí ves los 4 grupos disjuntos: Solo Web, Ambos (W ∩ M), Solo Móvil e Inactivos. La meta es que la suma total sea 300.",
          },
          {
            side: "right",
            title: "Ajusta los deslizadores",
            instruction: "Mueve los sliders a: Solo Web = 100, Ambos = 80, Solo Móvil = 60 e Inactivos = 60. Verás que |W| da 180 y |M| da 140.",
          },
        ],
        explanation: {
          why: "Si sumaras directo 180 + 140 = 320, ¡te pasarías del total de 300 personas! Eso pasa porque los 80 usuarios que usan Web y Móvil se contaron dos veces. Al separarlos en 4 grupos que no se cruzan (100 + 80 + 60 + 60), la suma cuadra exacto en 300.",
          realWorld: "Cuando una empresa cuenta cuánta gente usó su plataforma esta semana, necesita saber los usuarios únicos (240, o el 80%), no las sesiones repetidas. Así decide si invertir más en la app móvil o en la web.",
        },
        completed: mission1Ok,
        icon: <Users className="w-3.5 h-3.5 text-emerald-400" />,
      },
      {
        id: "m2",
        title: "Regla Verificable de Acceso y De Morgan",
        shortTitle: "Lógica y De Morgan",
        bookRef: "Sec. 1.2 • Taller 1.2",
        formula: "¬(T ∧ A ∧ ¬M) ≡ ¬T ∨ ¬A ∨ M",
        objective:
          "Prueba la compuerta lógica P = T ∧ A ∧ ¬M en un caso permitido y otro bloqueado, y selecciona su negación equivalente por De Morgan.",
        hint: "Al negar una conjunción, cada ∧ cambia a ∨ y cada literal se niega: ¬(T ∧ A ∧ ¬M) = ¬T ∨ ¬A ∨ M.",
        theory: {
          concept: "En programación, los permisos usan lógica booleana (AND = ∧, OR = ∨, NOT = ¬). Las leyes de De Morgan permiten invertir una condición de acceso para programar el mensaje de error.",
          exampleTitle: "Ley de De Morgan:",
          exampleSteps: [
            "Acceso: P = T ∧ A ∧ ¬M (todo debe cumplirse).",
            "Bloqueo: ¬P = ¬T ∨ ¬A ∨ M (basta que falle el token, o esté inactiva, o haya mantenimiento).",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Prueba la compuerta lógica",
            instruction: "Haz clic en los botones T, A y M arriba para probar al menos un caso con ACCESO PERMITIDO y otro con ACCESO BLOQUEADO.",
          },
          {
            side: "right",
            title: "Verifica en la Tabla de Verdad",
            instruction: "Mira cómo la fila resaltada cambia en vivo entre los 8 casos posibles (2³ = 8).",
          },
          {
            side: "left",
            title: "Elige la negación de De Morgan",
            instruction: "En la parte inferior del recuadro izquierdo, selecciona ¬P = ¬T ∨ ¬A ∨ M.",
          },
        ],
        explanation: {
          why: "Para entrar se necesitan las tres cosas al mismo tiempo (un 'Y' lógico). Por eso, para bloquear el paso basta con que falle UNA sola condición (un 'O' lógico): token malo, O cuenta inactiva, O sistema en mantenimiento.",
          realWorld: "Así funcionan los inicios de sesión de bancos o redes sociales: aunque tu contraseña sea correcta, si la app está en mantenimiento o tu cuenta fue suspendida, el sistema te muestra el bloqueo al instante.",
        },
        completed: mission2Ok,
        icon: <Lock className="w-3.5 h-3.5 text-cyan-400" />,
      },
      {
        id: "m3",
        title: "Dependencias de Despliegue y Cierre Transitivo",
        shortTitle: "Relaciones y R⁺",
        bookRef: "Sec. 1.3 • Taller 1.3",
        formula: "R⁺ = R ∪ {(1,3), (2,4), (1,4)}",
        objective:
          "Dada la cadena 1 → 2 → 3 → 4, marca las 3 dependencias indirectas en la matriz para hallar R⁺ y elige el orden de instalación.",
        hint: "Si 1 depende de 2 y 2 de 3, entonces (1,3) es indirecta. Igualmente (2,4) y (1,4). Para instalar sin fallos, empieza por el servicio 4 que no depende de nadie.",
        theory: {
          concept: "Si un microservicio 1 depende de 2, y 2 depende de 3, entonces 1 también depende indirectamente de 3. El cierre transitivo R⁺ descubre todas esas dependencias ocultas.",
          exampleTitle: "Cierre transitivo en 1 → 2 → 3 → 4:",
          exampleSteps: [
            "Directas R: (1,2), (2,3), (3,4).",
            "Indirectas de 2 saltos: (1,3) y (2,4).",
            "Indirecta de 3 saltos: (1,4). Orden de despliegue: 4 → 3 → 2 → 1.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Marca las dependencias indirectas",
            instruction: "En el recuadro izquierdo, haz clic en los botones (1,3), (2,4) y (1,4) para dibujar las flechas punteadas en el grafo.",
          },
          {
            side: "right",
            title: "Elige el orden de instalación",
            instruction: "En el recuadro derecho, revisa la matriz 4×4 y selecciona el orden '4 → 3 → 2 → 1' para instalar primero las bases.",
          },
        ],
        explanation: {
          why: "Aunque en la lista solo diga '1 necesita a 2' y '2 necesita a 3', en la práctica 1 tampoco puede arrancar sin 3 ni sin 4. Es como una cadena de fichas de dominó: debes armar primero la base (4), luego 3, luego 2 y al final 1.",
          realWorld: "Cuando instalas un programa o despliegas una app en un servidor, el instalador revisa estas dependencias ocultas para instalar primero las librerías base y evitar que todo falle.",
        },
        completed: mission3Ok,
        icon: <GitBranch className="w-3.5 h-3.5 text-amber-400" />,
      },
      {
        id: "m4",
        title: "Complejidad Big-O y Descenso del Gradiente",
        shortTitle: "Big-O y Gradiente",
        bookRef: "Sec. 1.4–1.5 • Cierre 1.8 y 1.10",
        formula: "θₙ₊₁ = θₙ − α∇J(θₙ)",
        objective:
          "Clasifica el costo 7n² + 2n + 5 y ejecuta al menos 2 pasos de descenso del gradiente desde (0,1) para reducir la pérdida J(w,b) por debajo de 3.5.",
        hint: "El término dominante de 7n² + 2n + 5 es n², por lo que es O(n²). Presiona 'Dar paso α = 0.1' dos o más veces para acercarte al mínimo (2, −1).",
        theory: {
          concept: "Big-O mide cómo crece el tiempo de un algoritmo cuando n es grande (solo importa la potencia mayor). El descenso del gradiente ajusta parámetros dando pasos en contra de la pendiente para bajar el error.",
          exampleTitle: "Reglas clave:",
          exampleSteps: [
            "7n² + 2n + 5 está dominado por n² → complejidad O(n²).",
            "En J(w,b) = (w−2)² + 2(b+1)², el mínimo global está en (2, −1) donde J = 0.",
          ],
        },
        tutorialSteps: [
          {
            side: "left",
            title: "Clasifica la complejidad Big-O",
            instruction: "Observa las curvas de crecimiento y selecciona O(n²) como la clase de T(n) = 7n² + 2n + 5.",
          },
          {
            side: "right",
            title: "Ejecuta el Descenso del Gradiente",
            instruction: "Haz clic al menos 2 veces en 'Dar paso de gradiente (α = 0.1)' para ver cómo w se acerca a 2, b a −1 y la pérdida baja de 3.5.",
          },
        ],
        explanation: {
          why: "Cuando n crece mucho, el término 7n² crece muchísimo más rápido que 2n o 5, por eso domina el tiempo total. Y en el gradiente, cada paso mueve w y b cuesta abajo por la curva de error hasta acercarse al punto más bajo (2, −1).",
          realWorld: "Elegir un algoritmo O(n log n) en lugar de O(n²) hace que una búsqueda tarde milisegundos en vez de horas. Y el descenso del gradiente es exactamente el motor con el que aprende una inteligencia artificial.",
        },
        completed: mission4Ok,
        icon: <TrendingDown className="w-3.5 h-3.5 text-teal-400" />,
      },
    ],
    [mission1Ok, mission2Ok, mission3Ok, mission4Ok]
  );

  return (
    <RetoShell
      {...props}
      capitulo={1}
      titulo="Fundamentos matemáticos"
      subtitulo="Domina conjuntos, lógica proposicional, cierre transitivo y descenso del gradiente con laboratorios visuales conectados al Capítulo 1."
      quizTitle="Reto Libro Cap. 1: Fundamentos matemáticos (Conjuntos, Lógica, Relaciones & Gradiente)"
      heroIcon={<Binary className="w-6 h-6 text-emerald-400" />}
      missions={missions}
      activeMissionIndex={activeMission}
      onSelectMission={setActiveMission}
      theme={theme}
      onThemeChange={setTheme}
    >
      {/* MISIÓN 1: VENN */}
      {activeMission === 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-7 p-5 rounded-2xl ${styles.bgCard} flex flex-col items-center justify-center`}>
            <div className="w-full flex items-center justify-between mb-3 text-xs">
              <span className="font-bold text-slate-300">Universo U = 300 usuarios</span>
              <span
                className={`px-2.5 py-1 rounded-full font-mono font-bold ${
                  totalVenn === 300 ? "bg-emerald-500/20 text-emerald-300" : "bg-rose-500/20 text-rose-300"
                }`}
              >
                Suma actual: {totalVenn} / 300
              </span>
            </div>

            <svg viewBox="0 0 440 240" className="w-full max-w-lg rounded-xl bg-black/40 border border-white/10 p-2">
              <rect x="8" y="8" width="424" height="224" rx="14" fill="none" stroke="#334155" strokeDasharray="5 4" />
              <text x="20" y="28" fill="#94a3b8" fontSize="11" fontWeight="bold">
                U = 300
              </text>
              {/* Web Circle */}
              <circle cx="170" cy="122" r="76" fill="rgba(16,185,129,0.18)" stroke="#10b981" strokeWidth="2.5" />
              {/* Movil Circle */}
              <circle cx="265" cy="122" r="76" fill="rgba(6,182,212,0.18)" stroke="#06b6d4" strokeWidth="2.5" />

              <text x="115" y="62" fill="#34d399" fontSize="12" fontWeight="bold">
                Web (W)
              </text>
              <text x="272" y="62" fill="#22d3ee" fontSize="12" fontWeight="bold">
                Móvil (M)
              </text>

              {/* Solo Web */}
              <text x="128" y="126" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="bold">
                {soloWeb}
              </text>
              <text x="128" y="144" textAnchor="middle" fill="#a7f3d0" fontSize="10">
                Solo Web
              </text>

              {/* Ambos */}
              <text x="217" y="126" textAnchor="middle" fill="#fde047" fontSize="22" fontWeight="bold">
                {ambos}
              </text>
              <text x="217" y="144" textAnchor="middle" fill="#fef08a" fontSize="10">
                W ∩ M
              </text>

              {/* Solo Movil */}
              <text x="306" y="126" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="bold">
                {soloMovil}
              </text>
              <text x="306" y="144" textAnchor="middle" fill="#a5f3fc" fontSize="10">
                Solo Móvil
              </text>

              {/* Inactivos */}
              <rect x="342" y="180" width="78" height="40" rx="8" fill="rgba(15,23,42,0.85)" stroke="#475569" />
              <text x="381" y="198" textAnchor="middle" fill="#cbd5e1" fontSize="15" fontWeight="bold">
                {inactivos}
              </text>
              <text x="381" y="212" textAnchor="middle" fill="#94a3b8" fontSize="9">
                Inactivos
              </text>
            </svg>

            <div className="grid grid-cols-3 gap-2 w-full mt-3 text-center text-xs">
              <div className={`p-2 rounded-lg ${styles.bgCardSubtle}`}>
                <div className="text-slate-400">|W| = Solo W + Ambos</div>
                <div className={`font-mono font-black ${soloWeb + ambos === 180 ? "text-emerald-400" : "text-amber-300"}`}>
                  {soloWeb + ambos} (meta: 180)
                </div>
              </div>
              <div className={`p-2 rounded-lg ${styles.bgCardSubtle}`}>
                <div className="text-slate-400">|M| = Solo M + Ambos</div>
                <div className={`font-mono font-black ${soloMovil + ambos === 140 ? "text-emerald-400" : "text-amber-300"}`}>
                  {soloMovil + ambos} (meta: 140)
                </div>
              </div>
              <div className={`p-2 rounded-lg ${styles.bgCardSubtle}`}>
                <div className="text-slate-400">Activos |W ∪ M|</div>
                <div className="font-mono font-black text-cyan-300">{soloWeb + ambos + soloMovil}</div>
              </div>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-5 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Ajusta las 4 regiones disjuntas</h4>
            {[
              { label: "Solo Web |W \\ M|", val: soloWeb, set: setSoloWeb, color: "text-emerald-400" },
              { label: "Ambos canales |W ∩ M|", val: ambos, set: setAmbos, color: "text-amber-300" },
              { label: "Solo Móvil |M \\ W|", val: soloMovil, set: setSoloMovil, color: "text-cyan-400" },
              { label: "Inactivos |U \\ (W ∪ M)|", val: inactivos, set: setInactivos, color: "text-slate-300" },
            ].map((item) => (
              <div key={item.label} className={`p-3 rounded-xl ${styles.bgCardSubtle} space-y-1.5`}>
                <div className="flex justify-between text-xs font-bold">
                  <span className={item.color}>{item.label}</span>
                  <span className="font-mono text-white">{item.val}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={200}
                  step={10}
                  value={item.val}
                  onChange={(e) => item.set(Number(e.target.value))}
                  className={`w-full cursor-pointer ${styles.sliderAccent}`}
                />
              </div>
            ))}
            {mission1Ok && (
              <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>¡Perfecto! 100 + 80 + 60 + 60 = 300 (80% de actividad semanal).</span>
              </div>
            )}
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 2: LÓGICA Y DE MORGAN */}
      {activeMission === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Simulador de Compuerta: P = T ∧ A ∧ ¬M</h4>
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { key: "T" as const, label: "Token Válido (T)", val: tokenValido },
                { key: "A" as const, label: "Cuenta Activa (A)", val: cuentaActiva },
                { key: "M" as const, label: "Mantenimiento (M)", val: mantenimiento },
              ].map((sw) => (
                <button
                  key={sw.key}
                  onClick={() => handleToggleBool(sw.key)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    sw.val
                      ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-200"
                      : "bg-slate-900/70 border-slate-700 text-slate-400"
                  }`}
                >
                  <div className="text-[11px] font-bold">{sw.label}</div>
                  <div className="text-base font-black font-mono mt-1">{sw.val ? "V (1)" : "F (0)"}</div>
                </button>
              ))}
            </div>

            <div
              className={`p-4 rounded-xl border flex items-center justify-between ${
                accessGranted
                  ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300"
                  : "bg-rose-500/15 border-rose-500/50 text-rose-300"
              }`}
            >
              <div className="flex items-center gap-3">
                {accessGranted ? <Unlock className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
                <div>
                  <div className="text-sm font-black">
                    {accessGranted ? "ACCESO PERMITIDO (P = V)" : "ACCESO BLOQUEADO (P = F)"}
                  </div>
                  <div className="text-xs opacity-80 font-mono">
                    ({tokenValido ? "V" : "F"}, {cuentaActiva ? "V" : "F"}, {mantenimiento ? "V" : "F"}) → P ={" "}
                    {accessGranted ? "V" : "F"}
                  </div>
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 opacity-70" />
            </div>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-300">
                ¿Cuál es la regla equivalente de bloqueo ¬P aplicando las leyes de De Morgan?
              </div>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: "and_neg", text: "¬P = ¬T ∧ ¬A ∧ M" },
                  { id: "or_neg", text: "¬P = ¬T ∨ ¬A ∨ M" },
                  { id: "or_same", text: "¬P = ¬T ∨ ¬A ∨ ¬M" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setDeMorganChoice(opt.id)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-mono font-bold cursor-pointer transition-all ${
                      deMorganChoice === opt.id
                        ? styles.buttonActive
                        : "bg-black/30 border-white/10 text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-3`}>
            <h4 className="font-extrabold text-sm text-white">Tabla de Verdad Exhaustiva (2³ = 8 casos)</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono text-center border-collapse">
                <thead>
                  <tr className="border-b border-white/15 text-slate-400">
                    <th className="py-2">T</th>
                    <th>A</th>
                    <th>M</th>
                    <th>P = T∧A∧¬M</th>
                    <th>¬P (Bloqueo)</th>
                  </tr>
                </thead>
                <tbody>
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                    const t = Boolean(i & 4);
                    const a = Boolean(i & 2);
                    const m = Boolean(i & 1);
                    const p = t && a && !m;
                    const isCurrent = t === tokenValido && a === cuentaActiva && m === mantenimiento;
                    return (
                      <tr
                        key={i}
                        className={`border-b border-white/5 ${
                          isCurrent ? "bg-amber-500/20 text-white font-bold" : "text-slate-300"
                        }`}
                      >
                        <td className="py-1.5">{t ? "V" : "F"}</td>
                        <td>{a ? "V" : "F"}</td>
                        <td>{m ? "V" : "F"}</td>
                        <td className={p ? "text-emerald-400 font-bold" : "text-slate-500"}>{p ? "V" : "F"}</td>
                        <td className={!p ? "text-rose-400 font-bold" : "text-slate-500"}>{!p ? "V" : "F"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 3: RELACIONES Y CIERRE TRANSITIVO */}
      {activeMission === 2 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Grafo de Dependencias Directas R: 1 → 2 → 3 → 4</h4>
            <svg viewBox="0 0 420 150" className="w-full rounded-xl bg-black/40 border border-white/10">
              <defs>
                <marker id="arrowDirect" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#10b981" />
                </marker>
                <marker id="arrowIndirect" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L8,3 z" fill="#f59e0b" />
                </marker>
              </defs>
              {/* Direct edges */}
              {[
                [60, 145],
                [165, 250],
                [270, 355],
              ].map(([x1, x2], idx) => (
                <line
                  key={idx}
                  x1={x1 + 20}
                  y1={85}
                  x2={x2 - 20}
                  y2={85}
                  stroke="#10b981"
                  strokeWidth="2.5"
                  markerEnd="url(#arrowDirect)"
                />
              ))}
              {/* Indirect edges toggled */}
              {selectedClosure.includes("1,3") && (
                <path
                  d="M 60 65 Q 165 20 265 65"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrowIndirect)"
                />
              )}
              {selectedClosure.includes("2,4") && (
                <path
                  d="M 165 105 Q 270 145 370 105"
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrowIndirect)"
                />
              )}
              {selectedClosure.includes("1,4") && (
                <path
                  d="M 60 60 Q 215 -10 370 60"
                  fill="none"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrowIndirect)"
                />
              )}

              {[1, 2, 3, 4].map((n, idx) => {
                const cx = 60 + idx * 105;
                return (
                  <g key={n}>
                    <circle cx={cx} cy={85} r="20" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
                    <text x={cx} y={90} textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold">
                      {n}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300">
                Selecciona las parejas indirectas que faltan para completar el cierre transitivo R⁺:
              </div>
              <div className="grid grid-cols-3 gap-2">
                {["1,3", "2,4", "1,4", "3,1", "4,2", "2,2"].map((pair) => {
                  const active = selectedClosure.includes(pair);
                  return (
                    <button
                      key={pair}
                      onClick={() => togglePair(pair)}
                      className={`p-2 rounded-xl border text-xs font-mono font-bold cursor-pointer transition-all ${
                        active ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                      }`}
                    >
                      ({pair})
                    </button>
                  );
                })}
              </div>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Matriz de R⁺ y Orden de Instalación</h4>
            <div className="grid grid-cols-5 gap-1.5 text-center font-mono text-xs max-w-xs">
              <div />
              {[1, 2, 3, 4].map((c) => (
                <div key={c} className="text-slate-400 font-bold">
                  {c}
                </div>
              ))}
              {[1, 2, 3, 4].map((r) => (
                <React.Fragment key={r}>
                  <div className="text-slate-400 font-bold flex items-center justify-center">{r}</div>
                  {[1, 2, 3, 4].map((c) => {
                    const isDirect = (r === 1 && c === 2) || (r === 2 && c === 3) || (r === 3 && c === 4);
                    const isPicked = selectedClosure.includes(`${r},${c}`);
                    return (
                      <div
                        key={c}
                        className={`py-2 rounded-lg border font-bold ${
                          isDirect
                            ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                            : isPicked
                            ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                            : "bg-black/30 border-white/5 text-slate-600"
                        }`}
                      >
                        {isDirect || isPicked ? "1" : "0"}
                      </div>
                    );
                  })}
                </React.Fragment>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <div className="text-xs font-bold text-slate-300">
                Si (i,j) significa «i requiere a j», ¿en qué orden debes instalar los servicios?
              </div>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { id: "1-2-3-4", text: "1 → 2 → 3 → 4 (empezar por 1)" },
                  { id: "4-3-2-1", text: "4 → 3 → 2 → 1 (instalar primero las dependencias)" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setInstallOrder(opt.id)}
                    className={`p-2.5 rounded-xl border text-left text-xs font-bold cursor-pointer ${
                      installOrder === opt.id
                        ? styles.buttonActive
                        : "bg-black/30 border-white/10 text-slate-300 hover:border-white/30"
                    }`}
                  >
                    {opt.text}
                  </button>
                ))}
              </div>
            </div>
          </RetoPanel>
        </div>
      )}

      {/* MISIÓN 4: BIG-O Y DESCENSO DEL GRADIENTE */}
      {activeMission === 3 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <RetoPanel side="left" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Complejidad Algorítmica: T(n) = 7n² + 2n + 5</h4>
            <svg viewBox="0 0 360 170" className="w-full rounded-xl bg-black/40 border border-white/10">
              <line x1="35" y1="145" x2="340" y2="145" stroke="#475569" strokeWidth="1.5" />
              <line x1="35" y1="15" x2="35" y2="145" stroke="#475569" strokeWidth="1.5" />
              {/* O(n^2) */}
              <path d="M 35 145 Q 190 130 330 25" fill="none" stroke="#f59e0b" strokeWidth="2.5" />
              <text x="275" y="34" fill="#fbbf24" fontSize="11" fontWeight="bold">
                O(n²)
              </text>
              {/* O(n log n) */}
              <path d="M 35 145 Q 190 115 330 85" fill="none" stroke="#06b6d4" strokeWidth="2" />
              <text x="275" y="80" fill="#22d3ee" fontSize="11" fontWeight="bold">
                O(n log n)
              </text>
              {/* O(n) */}
              <line x1="35" y1="145" x2="330" y2="115" stroke="#10b981" strokeWidth="2" />
              <text x="295" y="112" fill="#34d399" fontSize="11" fontWeight="bold">
                O(n)
              </text>
            </svg>
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300">¿A qué clase asintótica pertenece T(n) = 7n² + 2n + 5?</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: "On", label: "O(n)" },
                  { id: "Onlogn", label: "O(n log n)" },
                  { id: "On2", label: "O(n²)" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    onClick={() => setBigOChoice(opt.id)}
                    className={`p-2.5 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                      bigOChoice === opt.id ? styles.buttonActive : "bg-black/30 border-white/10 text-slate-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </RetoPanel>

          <RetoPanel side="right" className={`lg:col-span-6 p-5 rounded-2xl ${styles.bgCard} space-y-4`}>
            <h4 className="font-extrabold text-sm text-white">Descenso del Gradiente: J(w,b) = (w − 2)² + 2(b + 1)²</h4>
            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Parámetro w</div>
                <div className="text-lg font-mono font-black text-cyan-300">{wVal}</div>
                <div className="text-[10px] text-slate-500">meta: 2</div>
              </div>
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Parámetro b</div>
                <div className="text-lg font-mono font-black text-amber-300">{bVal}</div>
                <div className="text-[10px] text-slate-500">meta: −1</div>
              </div>
              <div className={`p-3 rounded-xl ${styles.bgCardSubtle}`}>
                <div className="text-[11px] text-slate-400">Pérdida J(w,b)</div>
                <div className={`text-lg font-mono font-black ${currentLoss < 3.5 ? "text-emerald-400" : "text-rose-400"}`}>
                  {currentLoss.toFixed(3)}
                </div>
                <div className="text-[10px] text-slate-500">pasos: {stepsTaken}</div>
              </div>
            </div>

            <div className="flex gap-2.5">
              <button
                onClick={takeGradientStep}
                className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-black cursor-pointer ${styles.accentBg}`}
              >
                Dar paso de gradiente (α = 0.1)
              </button>
              <button
                onClick={resetGradient}
                className="py-2.5 px-4 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 cursor-pointer"
              >
                Reiniciar (0, 1)
              </button>
            </div>
          </RetoPanel>
        </div>
      )}
    </RetoShell>
  );
}
