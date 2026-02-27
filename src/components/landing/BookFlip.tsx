import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { stories } from "@/lib/stories";
import previewJesus from "@/assets/preview-jesus-criancas.png";
import previewOvelhinha from "@/assets/preview-ovelhinha.png";
import previewMenino from "@/assets/preview-menino.png";

const HOTMART_LINK = "#oferta";

// Order matters: start with the most "bíblico + emocional" preview to hook parents.
// (Escolhemos 3 artes que equilibram: bíblico forte + emocional + moral clara.)
const storyImages = [previewJesus, previewOvelhinha, previewMenino];

type Mask = { inset: string; blur: number; opacity?: number };

// Cada página revela um "pedacinho" diferente (para gerar curiosidade sem entregar tudo).
// A base da ilustração fica visível; cobrimos (com blur) apenas faixas onde o texto costuma estar.
const MASK_PRESETS: Record<1 | 2 | 3, Mask[]> = {
  // Prévia 1: vende pela arte (texto muito protegido)
  1: [
    { inset: "0 0 76% 0", blur: 18, opacity: 0.98 },
    { inset: "32% 0 46% 0", blur: 20, opacity: 0.97 },
    { inset: "60% 0 0 0", blur: 24, opacity: 0.98 },
  ],
  // Prévia 2: deixa uma "dica" da moral (protege o miolo)
  2: [
    { inset: "0 0 80% 0", blur: 16, opacity: 0.97 },
    { inset: "30% 0 40% 0", blur: 22, opacity: 0.98 },
    // Bottom: protege quase tudo, mas deixa um pequeno espaço p/ a dica aparecer via texto (overlay)
    { inset: "70% 0 0 0", blur: 20, opacity: 0.96 },
  ],
  // Prévia 3: mostra uma frase curta (dica) e protege a moral
  3: [
    { inset: "0 0 78% 0", blur: 16, opacity: 0.97 },
    { inset: "38% 0 42% 0", blur: 18, opacity: 0.96 },
    { inset: "64% 0 0 0", blur: 26, opacity: 0.98 },
  ],
};

const moralHint = (m: string, words = 7) => {
  const parts = m.split(/\s+/).filter(Boolean);
  return parts.length <= words ? m : `${parts.slice(0, words).join(" ")}...`;
};

const phraseHint = (title: string) => {
  // Um toque curto e genérico (sem revelar texto do livro), mas que parece "trecho".
  // Mantemos seguro para não entregar conteúdo literal.
  if (title.toLowerCase().includes("ovelha")) return "\"Ele não desistiu de procurá-la...\"";
  if (title.toLowerCase().includes("criança") || title.toLowerCase().includes("crian")) return "\"Jesus as acolheu com carinho...\"";
  if (title.toLowerCase().includes("compart")) return "\"Um pequeno gesto mudou tudo...\"";
  return "\"Uma lição simples para o dia a dia...\"";
};

const PREVIEW_PAGES = [
  {
    type: "cover" as const,
    title: "Pequenos Corações,\nGrandes Ensinamentos",
    subtitle: "30 Histórias Bíblicas para Crianças",
  },
  ...stories.slice(0, 3).map((s, i) => ({
    type: "story" as const,
    num: i + 1,
    title: s.title,
    image: storyImages[i],
    moral: s.moral,
    preset: (i + 1) as 1 | 2 | 3,
  })),
];

const BookFlip = () => {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const current = PREVIEW_PAGES[page];

  const go = (dir: number) => {
    setDirection(dir);
    setPage((p) => Math.max(0, Math.min(PREVIEW_PAGES.length - 1, p + dir)));
  };

  const variants = {
    enter: (d: number) => ({
      rotateY: d > 0 ? 45 : -45,
      opacity: 0,
      scale: 0.92,
    }),
    center: { rotateY: 0, opacity: 1, scale: 1 },
    exit: (d: number) => ({
      rotateY: d > 0 ? -45 : 45,
      opacity: 0,
      scale: 0.92,
    }),
  };

  return (
    <section id="folheie-o-ebook" className="py-12" aria-label="Prévia do e-book">
      <h2 className="text-2xl font-black tracking-tight text-center">
        Folheie o e-book 📖
      </h2>
      <p className="text-muted-foreground mt-1 text-center">
        Veja como as histórias são apresentadas — simples, bonitas e cheias de ensinamentos.
      </p>

      <div className="mt-6 flex flex-col items-center" style={{ perspective: "1200px" }}>
        <div className="relative w-full max-w-md aspect-[3/4]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={page}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 glass-card overflow-hidden flex flex-col"
              style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
            >
              {current.type === "cover" ? (
                <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-primary/10 via-gold/15 to-secondary/10">
                  <div className="w-16 h-1 rounded-full bg-gradient-to-r from-primary to-secondary mb-6" />
                  <h3 className="text-2xl md:text-3xl font-black text-center leading-tight text-foreground whitespace-pre-line">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm font-bold text-muted-foreground text-center">
                    {current.subtitle}
                  </p>
                  <div className="w-16 h-1 rounded-full bg-gradient-to-r from-gold to-accent mt-6" />
                  <p className="mt-6 text-xs text-muted-foreground">Deslize para folhear →</p>
                </div>
              ) : (
                <div className="flex-1 flex flex-col relative">
                  {/* Illustration (keep the artwork visible, protect the text areas) */}
                  <div className="relative flex-1 overflow-hidden">
                    {/* Base image: sharp (the drawing sells). */}
                    <img
                      src={(current as any).image}
                      alt={(current as any).title}
                      className="absolute inset-0 w-full h-full object-cover select-none"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />

                    {/* Protected areas (variam por página) */}
                    {(MASK_PRESETS[(current as any).preset as 1 | 2 | 3] || []).map((m, idx) => (
                      <img
                        key={idx}
                        src={(current as any).image}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover select-none"
                        style={{
                          filter: `blur(${m.blur}px)`,
                          clipPath: `inset(${m.inset} round 0px)`,
                          opacity: m.opacity ?? 0.97,
                        }}
                        draggable={false}
                      />
                    ))}

                    {/* Soft overlays for readability + "premium" look */}
                    <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/0 to-background/30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent" />
                    
                    {/* Lock badge */}
                    <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-sm border border-foreground/10 text-xs font-black text-muted-foreground">
                      🔒 Prévia protegida
                    </div>

                    {/* Ribbon: looks premium + reinforces protection */}
                    <div className="absolute left-0 right-0 top-16 mx-auto w-[92%] md:w-[88%]">
                      <div className="px-4 py-2 rounded-2xl bg-background/70 backdrop-blur-sm border border-foreground/10 text-[11px] font-black text-muted-foreground text-center">
                        Prévia ilustrativa — conteúdo protegido
                      </div>
                    </div>

                    {/* Story number */}
                    <span className="absolute top-3 left-3 px-3 py-1.5 rounded-full bg-primary/90 text-primary-foreground text-xs font-black">
                      História {(current as any).num} de 30
                    </span>
                  </div>

                  {/* Bottom info (keep it discreet; CTA only after the last page) */}
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="text-lg font-black text-foreground">
                      {(current as any).title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      {(current as any).preset === 2 ? (
                        <>
                          💛 Moral: <span className="font-bold">{moralHint((current as any).moral, 7)}</span>
                        </>
                      ) : (current as any).preset === 3 ? (
                        <>
                          ✨ Trecho: <span className="font-bold">{phraseHint((current as any).title)}</span>
                        </>
                      ) : (
                        <>
                          💛 Moral: <span className="font-bold">(protegida na prévia)</span>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-5">
          <button
            onClick={() => go(-1)}
            disabled={page === 0}
            className="w-10 h-10 rounded-full border border-foreground/10 bg-card grid place-items-center disabled:opacity-30 hover:bg-muted/50 transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs font-black text-muted-foreground">
            {page + 1} / {PREVIEW_PAGES.length}
          </span>
          <button
            onClick={() => go(1)}
            disabled={page === PREVIEW_PAGES.length - 1}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground grid place-items-center disabled:opacity-30 hover:-translate-y-0.5 transition-transform"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Single CTA only after the last preview page */}
        {page === PREVIEW_PAGES.length - 1 && (
          <div className="mt-5 flex flex-col items-center">
            <a
              href={HOTMART_LINK}
              className="inline-flex items-center justify-center px-7 py-3 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-transform"
            >
              Quero por R$ 19,99
            </a>
            <div className="mt-2 text-xs font-bold text-muted-foreground">
              <span className="line-through">R$ 49,90</span> → <span className="text-primary font-black">R$ 19,99</span> • Acesso imediato
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default BookFlip;
