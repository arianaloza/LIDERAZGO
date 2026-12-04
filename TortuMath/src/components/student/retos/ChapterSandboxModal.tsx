import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calculator, X } from "lucide-react";

export default function ChapterSandboxModal({
  isOpen,
  onClose,
  capitulo,
}: {
  isOpen: boolean;
  onClose: () => void;
  capitulo: number;
}) {
  // Cap 1: Inclusion-Exclusion
  const [uVal, setUVal] = useState(300);
  const [aVal, setAVal] = useState(180);
  const [bVal, setBVal] = useState(140);
  const [abVal, setAbVal] = useState(80);

  // Cap 2: Euclides
  const [eucA, setEucA] = useState(30);
  const [eucB, setEucB] = useState(18);

  // Cap 3: Cramer 2x2
  const [mA, setMA] = useState(2);
  const [mB, setMB] = useState(1);
  const [mC, setMC] = useState(1);
  const [mD, setMD] = useState(3);
  const [rhs1, setRhs1] = useState(11);
  const [rhs2, setRhs2] = useState(18);

  // Cap 4: Costo C(n) = costA * n + costB / n
  const [costA, setCostA] = useState(3);
  const [costB, setCostB] = useState(250);

  // Cap 5: Stats list
  const [rawData, setRawData] = useState("20, 22, 22, 24, 26, 28, 30, 100");

  const renderCap1 = () => {
    const soloA = aVal - abVal;
    const soloB = bVal - abVal;
    const union = aVal + bVal - abVal;
    const fuera = uVal - union;
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { l: "Universo |U|", v: uVal, s: setUVal },
            { l: "Conjunto |A|", v: aVal, s: setAVal },
            { l: "Conjunto |B|", v: bVal, s: setBVal },
            { l: "Ambos |A∩B|", v: abVal, s: setAbVal },
          ].map((f) => (
            <div key={f.l} className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">{f.l}</label>
              <input
                type="number"
                value={f.v}
                onChange={(e) => f.s(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white"
              />
            </div>
          ))}
        </div>
        <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 font-mono text-xs space-y-1.5 text-slate-200">
          <div>1. Solo A = {aVal} − {abVal} = <strong className="text-emerald-400">{soloA}</strong></div>
          <div>2. Solo B = {bVal} − {abVal} = <strong className="text-cyan-400">{soloB}</strong></div>
          <div>3. Unión |A ∪ B| = {aVal} + {bVal} − {abVal} = <strong className="text-amber-300">{union}</strong></div>
          <div>4. Fuera de ambos = {uVal} − {union} = <strong>{fuera}</strong></div>
        </div>
      </div>
    );
  };

  const renderCap2 = () => {
    let x = Math.max(1, Math.abs(Math.round(eucA)));
    let y = Math.max(1, Math.abs(Math.round(eucB)));
    const steps: string[] = [];
    let a = Math.max(x, y);
    let b = Math.min(x, y);
    while (b !== 0 && steps.length < 12) {
      const q = Math.floor(a / b);
      const r = a % b;
      steps.push(`${a} = ${q} · (${b}) + ${r}`);
      a = b;
      b = r;
    }
    const mcd = a;
    const mcm = (x * y) / mcd;
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300">Número A</label>
            <input type="number" value={eucA} onChange={(e) => setEucA(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white" />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300">Número B</label>
            <input type="number" value={eucB} onChange={(e) => setEucB(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white" />
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 font-mono text-xs space-y-1 text-slate-200">
          {steps.map((s, i) => (
            <div key={i}>{i + 1}. {s}</div>
          ))}
          <div className="pt-1 text-emerald-400 font-bold">MCD({x}, {y}) = {mcd}  |  MCM({x}, {y}) = {mcm}</div>
        </div>
      </div>
    );
  };

  const renderCap3 = () => {
    const det = mA * mD - mB * mC;
    const detX = rhs1 * mD - mB * rhs2;
    const detY = mA * rhs2 - rhs1 * mC;
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-3 gap-2">
          {[
            { l: "a₁₁", v: mA, s: setMA },
            { l: "a₁₂", v: mB, s: setMB },
            { l: "b₁", v: rhs1, s: setRhs1 },
            { l: "a₂₁", v: mC, s: setMC },
            { l: "a₂₂", v: mD, s: setMD },
            { l: "b₂", v: rhs2, s: setRhs2 },
          ].map((f) => (
            <div key={f.l} className="space-y-1">
              <label className="text-[11px] font-bold text-slate-300">{f.l}</label>
              <input type="number" value={f.v} onChange={(e) => f.s(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white" />
            </div>
          ))}
        </div>
        <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 font-mono text-xs space-y-1 text-slate-200">
          <div>1. det(A) = ({mA})({mD}) − ({mB})({mC}) = <strong className="text-amber-300">{det}</strong></div>
          {det !== 0 ? (
            <>
              <div>2. det(Aₓ) = ({rhs1})({mD}) − ({mB})({rhs2}) = {detX} ⇒ <strong className="text-emerald-400">x = {(detX / det).toFixed(2)}</strong></div>
              <div>3. det(Aᵧ) = ({mA})({rhs2}) − ({rhs1})({mC}) = {detY} ⇒ <strong className="text-cyan-400">y = {(detY / det).toFixed(2)}</strong></div>
            </>
          ) : (
            <div className="text-rose-400 font-bold">det(A) = 0: el sistema no tiene solución única ni inversa.</div>
          )}
        </div>
      </div>
    );
  };

  const renderCap4 = () => {
    const a = Math.max(0.1, costA);
    const b = Math.max(1, costB);
    const nStar = Math.sqrt(b / a);
    const nLow = Math.max(1, Math.floor(nStar));
    const nHigh = Math.ceil(nStar);
    const cLow = a * nLow + b / nLow;
    const cHigh = a * nHigh + b / nHigh;
    return (
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300">Costo por servidor (A)</label>
            <input type="number" value={costA} onChange={(e) => setCostA(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white" />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-300">Penalización carga (B)</label>
            <input type="number" value={costB} onChange={(e) => setCostB(Number(e.target.value))} className="w-full px-2.5 py-1.5 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white" />
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 font-mono text-xs space-y-1 text-slate-200">
          <div>1. Derivada C'(n) = {a} − {b}/n² = 0 ⇒ n* = √({b}/{a}) ≈ <strong className="text-amber-300">{nStar.toFixed(2)}</strong></div>
          <div>2. Entero inferior: C({nLow}) = {cLow.toFixed(2)} | Entero superior: C({nHigh}) = {cHigh.toFixed(2)}</div>
          <div className="text-emerald-400 font-bold">
            Óptimo entero recomendado: {cLow <= cHigh ? nLow : nHigh} servidores
          </div>
        </div>
      </div>
    );
  };

  const renderCap5 = () => {
    const nums = rawData
      .split(",")
      .map((s) => parseFloat(s.trim()))
      .filter((n) => !Number.isNaN(n))
      .sort((x, y) => x - y);
    if (nums.length < 4) {
      return <div className="text-xs text-rose-300">Ingresa al menos 4 números separados por coma.</div>;
    }
    const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
    const medianOf = (arr: number[]) => {
      const m = Math.floor(arr.length / 2);
      return arr.length % 2 === 0 ? (arr[m - 1] + arr[m]) / 2 : arr[m];
    };
    const med = medianOf(nums);
    const half = Math.floor(nums.length / 2);
    const q1 = medianOf(nums.slice(0, half));
    const q3 = medianOf(nums.slice(nums.length % 2 === 0 ? half : half + 1));
    const iqr = q3 - q1;
    const upperFence = q3 + 1.5 * iqr;
    const outliers = nums.filter((n) => n > upperFence || n < q1 - 1.5 * iqr);

    return (
      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-300">Ingresa tus datos separados por coma:</label>
          <input
            type="text"
            value={rawData}
            onChange={(e) => setRawData(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-black/50 border border-white/15 text-xs font-mono text-white"
          />
        </div>
        <div className="p-3.5 rounded-xl bg-black/45 border border-white/10 font-mono text-xs space-y-1 text-slate-200">
          <div>1. Ordenados (n={nums.length}): [{nums.join(", ")}]</div>
          <div>2. Media x̄ = <strong className="text-rose-300">{mean.toFixed(2)}</strong> | Mediana = <strong className="text-emerald-400">{med}</strong></div>
          <div>3. Q₁ = {q1}, Q₃ = {q3}, IQR = {iqr} → Cerca sup. = <strong className="text-amber-300">{upperFence.toFixed(2)}</strong></div>
          <div>4. Atípicos detectados: <strong className="text-cyan-300">{outliers.length ? outliers.join(", ") : "Ninguno"}</strong></div>
        </div>
      </div>
    );
  };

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
            className="w-full max-w-xl rounded-2xl bg-[#0b1613] border border-amber-500/35 shadow-2xl overflow-hidden text-white"
          >
            <div className="px-5 py-4 bg-black/50 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-black">Calculadora Paso a Paso — Cap. {capitulo}</h3>
                  <p className="text-[11px] text-slate-400">Prueba tus propios números y mira cómo se resuelve</p>
                </div>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3 bg-black/30 p-3 rounded-xl border border-white/10">
                <img src="./tortuga/TortuSeñalando.png" alt="Tortu calculadora" className="w-16 h-16 object-contain scale-125 shrink-0" />
                <p className="text-xs text-slate-200 leading-relaxed">
                  Ingresa los valores de cualquier ejercicio de tu cuaderno o del libro y Tortu te mostrará cada paso del procedimiento.
                </p>
              </div>

              {capitulo === 1 && renderCap1()}
              {capitulo === 2 && renderCap2()}
              {capitulo === 3 && renderCap3()}
              {capitulo === 4 && renderCap4()}
              {capitulo === 5 && renderCap5()}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
