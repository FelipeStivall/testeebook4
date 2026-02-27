import { motion } from "framer-motion";
import { Download, Palette, Sparkles } from "lucide-react";

const BonusColoring = () => {
  return (
    <section id="bonus-colorir" className="py-12" aria-label="Bônus Livro de Colorir">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="glass-card p-6 md:p-8"
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-gold/15 border border-gold/25 text-gold-foreground text-xs font-black">
              🎁 BÔNUS EXCLUSIVO
            </span>
            <h2 className="mt-3 text-2xl md:text-3xl font-black tracking-tight">
              Livro de Colorir – Pequenos Corações
            </h2>
            <p className="mt-2 text-muted-foreground leading-relaxed max-w-2xl">
              Ao adquirir o e-book, você recebe também um <strong className="text-foreground">PDF para imprimir</strong> com
              desenhos das histórias — para seu filho <strong className="text-foreground">pintar, desenhar</strong> e reforçar os
              ensinamentos de forma divertida.
            </p>
          </div>

          <div className="flex flex-col gap-2 min-w-[220px]">
            <div className="p-4 rounded-2xl bg-primary/8 border border-primary/15">
              <div className="flex items-center gap-2 text-sm font-black text-primary">
                <Download size={16} /> PDF para imprimir
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                Entrega junto com o e-book.
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl border border-foreground/8 bg-card/80">
            <div className="flex items-center gap-2 text-sm font-black">
              <Palette size={16} className="text-accent" /> Criatividade
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Estimula coordenação, atenção e imaginação.
            </p>
          </div>
          <div className="p-4 rounded-2xl border border-foreground/8 bg-card/80">
            <div className="flex items-center gap-2 text-sm font-black">
              <Sparkles size={16} className="text-gold" /> Aprendizado
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Ajuda a criança a lembrar a moral da história.
            </p>
          </div>
          <div className="p-4 rounded-2xl border border-foreground/8 bg-card/80">
            <div className="flex items-center gap-2 text-sm font-black">
              👨‍👩‍👧 Momentos em família
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Um tempo gostoso juntos, sem telas.
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-muted-foreground font-bold">
          * O bônus é digital (PDF) e pode ser impresso quantas vezes você quiser para uso em casa.
        </p>
      </motion.div>
    </section>
  );
};

export default BonusColoring;
