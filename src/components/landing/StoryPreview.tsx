import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { stories } from "@/lib/stories";

const HOTMART_LINK = "#oferta";
const PREVIEW_STORIES = stories.slice(0, 3);

const StoryPreview = () => {
  const [idx, setIdx] = useState(0);
  const current = PREVIEW_STORIES[idx];
  const isLocked = idx > 0;

  return (
    <section id="previa" className="py-12">
      <h2 className="text-2xl font-black tracking-tight">Conheça o estilo das histórias</h2>
      <p className="text-muted-foreground mt-1">
        Confira uma amostra gratuita. O e-book completo traz <strong className="text-foreground">30 histórias com valores</strong>.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-3 mt-5 items-start">
        {/* Book preview */}
        <div className="glass-card p-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className={`relative min-h-[280px] rounded-2xl border border-foreground/8 p-5 overflow-hidden ${
                isLocked ? "" : ""
              }`}
              style={{
                background: "radial-gradient(600px 240px at 30% 0%, hsla(42,82%,67%,0.22), transparent 60%), linear-gradient(180deg, hsla(0,0%,100%,0.88), hsla(0,0%,100%,0.72))",
              }}
            >
              <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black ${
                isLocked
                  ? "bg-primary/10 border border-primary/20 text-primary"
                  : "bg-accent/10 border border-accent/20 text-accent"
              }`}>
                {isLocked ? "🔒 CONTEÚDO PROTEGIDO" : "✅ AMOSTRA ABERTA"}
              </span>

              <h3 className="mt-3 text-lg font-black text-foreground">
                {isLocked ? `História ${idx + 1} (protegida)` : current.title}
              </h3>

              <div
                className={`mt-3 rounded-xl border border-dashed border-foreground/10 bg-card/70 p-4 leading-relaxed text-sm text-foreground/80 ${
                  isLocked ? "blur-sm opacity-80 select-none" : ""
                }`}
              >
                {isLocked ? (
                  <p>Este conteúdo está protegido. Adquira o e-book completo para ler todas as 30 histórias bíblicas com seus filhos.</p>
                ) : (
                  <>
                    <p>{current.text}</p>
                    <p className="mt-3 font-bold text-primary">💛 Moral: {current.moral}</p>
                  </>
                )}
              </div>

              {isLocked && (
                <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full border border-foreground/10 bg-card/80 text-xs font-black text-muted-foreground">
                  Conteúdo protegido • Prévia
                </div>
              )}

              <div className="absolute right-3 bottom-3 text-xs font-extrabold text-foreground/30">
                Amostra • Pequenos Corações
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-3">
            <button
              onClick={() => setIdx(Math.max(0, idx - 1))}
              disabled={idx === 0}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full border border-foreground/8 bg-card/85 font-bold text-sm disabled:opacity-40 hover:bg-foreground/5 transition-colors"
            >
              <ChevronLeft size={16} /> Voltar
            </button>
            <span className="text-xs font-extrabold text-muted-foreground">
              Página {idx + 1} de {PREVIEW_STORIES.length}
            </span>
            <button
              onClick={() => setIdx(Math.min(PREVIEW_STORIES.length - 1, idx + 1))}
              disabled={idx === PREVIEW_STORIES.length - 1}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-bold text-sm disabled:opacity-40 hover:-translate-y-0.5 transition-transform"
            >
              Próxima <ChevronRight size={16} />
            </button>
          </div>

          {/* CTA only after the user finishes the preview (more natural, less "goela abaixo") */}
          {idx === PREVIEW_STORIES.length - 1 && (
            <div className="flex flex-wrap items-center gap-3 mt-4">
              <a
                href={HOTMART_LINK}
                className="inline-flex items-center px-5 py-2.5 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-transform animate-pulse-glow"
              >
                Quero por R$ 19,99
              </a>
              <span className="text-xs text-muted-foreground font-bold">
                <span className="line-through">R$ 49,90</span> → <span className="text-primary font-black">R$ 19,99</span>
              </span>
            </div>
          )}
        </div>

        {/* Side info */}
        <div className="glass-card p-5">
          <h3 className="font-black text-foreground text-lg">O que torna esse material especial</h3>
          <p className="text-sm text-muted-foreground mt-2">
            Cada história é feita para a criança <strong className="text-foreground">entender a lição</strong> e levar para o dia a dia,
            mas com um ritmo que também funciona <strong className="text-foreground">na hora de dormir</strong>.
          </p>

          <div className="mt-4 space-y-2">
            {["Leve e claro: ideal para 4–9 anos", "Didático: ensina sem ficar pesado", "Acolhedor: aproxima e acalma", "30 histórias: um mês inteiro de leituras"].map((b) => (
              <div key={b} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-gold to-accent flex-shrink-0 shadow-[0_0_0_3px_hsla(42,82%,67%,0.18)]" />
                <span dangerouslySetInnerHTML={{ __html: b.replace(/^(.+?):/, '<strong class="text-foreground">$1:</strong>') }} />
              </div>
            ))}
          </div>

          <div className="mt-5 p-4 rounded-2xl bg-gold/15 border border-gold/25">
            <div className="font-black text-gold-foreground text-sm">📅 30 histórias = 1 mês de leituras</div>
            <div className="text-sm text-muted-foreground mt-1">
              Uma história por noite durante um mês inteiro. Seu filho aprende valores bíblicos de forma <strong className="text-foreground">natural e divertida</strong>.
            </div>
          </div>

          <div className="mt-3 p-4 rounded-2xl bg-primary/8 border border-primary/15">
            <div className="font-black text-primary text-sm">💡 Fazendo as contas...</div>
            <div className="text-sm text-muted-foreground mt-1">
              São <strong className="text-foreground">R$ 0,66 por história</strong>. Menos que um doce na padaria. E o aprendizado dura a vida toda.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoryPreview;
