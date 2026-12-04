import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, X } from "lucide-react";

interface FormulaItem {
  name: string;
  formula: string;
  note: string;
}

const CHAPTER_FORMULAS: Record<number, { title: string; items: FormulaItem[] }> = {
  1: {
    title: "Capítulo 1: Fundamentos matemáticos",
    items: [
      {
        name: "Inclusión–Exclusión (2 conjuntos)",
        formula: "|A ∪ B| = |A| + |B| − |A ∩ B|",
        note: "Resta la intersección para no contar dos veces a los elementos repetidos.",
      },
      {
        name: "Leyes de De Morgan",
        formula: "¬(p ∧ q) ≡ ¬p ∨ ¬q   |   ¬(p ∨ q) ≡ ¬p ∧ ¬q",
        note: "Al negar, cambia ∧ por ∨ (y viceversa) y niega cada proposición.",
      },
      {
        name: "Cierre Transitivo (R⁺)",
        formula: "Si (a,b) ∈ R y (b,c) ∈ R ⇒ (a,c) ∈ R⁺",
        note: "Detecta dependencias indirectas en grafos de despliegue.",
      },
      {
        name: "Descenso del Gradiente",
        formula: "θₙ₊₁ = θₙ − α ∇J(θₙ)",
        note: "Da pasos en dirección opuesta al gradiente para minimizar el error J.",
      },
    ],
  },
  2: {
    title: "Capítulo 2: Matemática discreta",
    items: [
      {
        name: "Principio Multiplicativo y Combinaciones",
        formula: "C(n, k) = n! / (k!(n − k)!)   |   P(n, k) = n! / (n − k)!",
        note: "Usa C(n,k) si el orden no importa; P(n,k) si hay cargos o importa el orden.",
      },
      {
        name: "Euclides (MCD y MCM)",
        formula: "MCD(a, b) = MCD(b, a mod b)   |   MCM(a, b) = (a · b) / MCD(a, b)",
        note: "El MCM encuentra cuándo vuelven a coincidir tareas periódicas.",
      },
      {
        name: "Aritmética Modular",
        formula: "a ≡ b (mod m) ⇔ m divide a (a − b)",
        note: "Modela relojes, índices circulares y cifrado.",
      },
      {
        name: "Relajación de Dijkstra",
        formula: "d(v) = min(d(v), d(u) + w(u, v))",
        note: "Encuentra el camino más corto en grafos con pesos positivos.",
      },
    ],
  },
  3: {
    title: "Capítulo 3: Álgebra",
    items: [
      {
        name: "Determinante 2×2",
        formula: "det([[a, b], [c, d]]) = a·d − b·c",
        note: "Si det(A) ≠ 0, la matriz tiene inversa y el sistema tiene solución única.",
      },
      {
        name: "Regla de Cramer",
        formula: "x = det(Aₓ) / det(A)   |   y = det(Aᵧ) / det(A)",
        note: "Sustituye la columna de la variable por el vector de términos independientes.",
      },
      {
        name: "Cambio de Área Lineal",
        formula: "Área' = |det(A)| · Área",
        note: "El valor absoluto del determinante mide cuánto escala el área.",
      },
      {
        name: "Cifrado de Hill (mod 26)",
        formula: "C ≡ H · P (mod 26)",
        note: "Multiplica la matriz clave H por el vector de letras (A=0..Z=25) mod 26.",
      },
    ],
  },
  4: {
    title: "Capítulo 4: Cálculo",
    items: [
      {
        name: "Extensión Continua",
        formula: "L̃(a) = lim(x→a) L(x)",
        note: "Factoriza o racionaliza para eliminar indeterminaciones 0/0.",
      },
      {
        name: "Aproximación Lineal (Tangente)",
        formula: "f(a + h) ≈ f(a) + f'(a)·h",
        note: "Estima cambios pequeños usando la derivada como sensibilidad local.",
      },
      {
        name: "Criterio de Optimización",
        formula: "f'(x*) = 0   y   f''(x*) > 0 ⇒ mínimo",
        note: "Si la variable es entera (servidores), compara los enteros vecinos.",
      },
      {
        name: "Integral y Suma de Riemann",
        formula: "∫ₐᵇ f(t) dt ≈ Σ f(tᵢ) Δt,   Δt = (b − a) / N",
        note: "Acumula una tasa en el tiempo; mayor N da mejor precisión.",
      },
    ],
  },
  5: {
    title: "Capítulo 5: Probabilidad y estadística",
    items: [
      {
        name: "Teorema de Bayes",
        formula: "P(F | A) = P(A | F) P(F) / P(A)",
        note: "Actualiza la probabilidad de un fallo después de observar una alerta.",
      },
      {
        name: "Poisson y Normal Estándar",
        formula: "P(X = k) = e⁻λ λᵏ / k!   |   Z = (X − μ) / σ",
        note: "Poisson cuenta llegadas por intervalo; Z estandariza mediciones normales.",
      },
      {
        name: "Cercas de Atípicos (Tukey)",
        formula: "IQR = Q₃ − Q₁   |   Cerca Sup. = Q₃ + 1.5 · IQR",
        note: "Valores fuera de las cercas son posibles picos o valores atípicos.",
      },
      {
        name: "Mínimos Cuadrados",
        formula: "min Σ (yᵢ − (w xᵢ + b))²",
        note: "Encuentra la recta ŷ = wx + b que minimiza el error cuadrático total.",
      },
    ],
  },
};

export default function FormulaSheetModal({
  isOpen,
  onClose,
  capitulo,
}: {
  isOpen: boolean;
  onClose: () => void;
  capitulo: number;
}) {
  const data = CHAPTER_FORMULAS[capitulo] ?? CHAPTER_FORMULAS[1];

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
            className="w-full max-w-2xl rounded-2xl bg-[#0b1613] border border-emerald-500/35 shadow-2xl overflow-hidden text-white"
          >
            <div className="px-5 py-4 bg-black/50 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="text-sm sm:text-base font-black">Hoja de Fórmulas — {data.title}</h3>
                  <p className="text-[11px] text-slate-400">Resumen rápido sincronizado con el libro impreso</p>
                </div>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-3 max-h-[75vh] overflow-y-auto">
              {data.items.map((item) => (
                <div key={item.name} className="p-4 rounded-xl bg-black/40 border border-white/10 space-y-1.5">
                  <div className="text-xs font-extrabold text-emerald-300">{item.name}</div>
                  <div className="font-mono text-sm text-amber-300 bg-black/50 px-3 py-2 rounded-lg border border-white/5">
                    {item.formula}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
