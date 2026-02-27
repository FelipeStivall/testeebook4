import { motion } from "framer-motion";
import { Check, X, BookOpen } from "lucide-react";

const HOTMART_LINK = "#oferta";

const comparisons = [
  { label: "Preço médio", ebook: "R$ 19,99 (30 histórias)", physical: "R$ 40–80 (1 livro)" },
  { label: "Custo por história", ebook: "R$ 0,66", physical: "R$ 40+" },
  { label: "Acesso imediato", ebook: true, physical: false },
  { label: "Lê no celular", ebook: true, physical: false },
  { label: "Pode imprimir", ebook: true, physical: false },
  { label: "Ocupa espaço na estante", ebook: false, physical: true },
  { label: "Ilustrações em cada história", ebook: true, physical: "Depende" },
  { label: "Garantia de 7 dias", ebook: true, physical: false },
];

const ValueComparison = () => {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-black tracking-tight text-center">
        Por que esse e-book é o melhor investimento?
      </h2>
      <p className="text-muted-foreground mt-1 text-center max-w-lg mx-auto">
        Compare com livros infantis físicos e veja por que <strong className="text-foreground">+200 famílias</strong> já escolheram o nosso:
      </p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 glass-card overflow-hidden"
      >
        {/* Header */}
        <div className="grid grid-cols-[1fr_1fr_1fr] text-center text-sm font-black">
          <div className="p-4 bg-muted/50" />
          <div className="p-4 bg-primary/10 border-b-2 border-primary text-primary flex items-center justify-center gap-2">
            <BookOpen size={16} /> Nosso E-book
          </div>
          <div className="p-4 bg-muted/30 text-muted-foreground">Livro Físico</div>
        </div>

        {/* Rows */}
        {comparisons.map((row, i) => (
          <div
            key={i}
            className={`grid grid-cols-[1fr_1fr_1fr] text-center text-sm border-t border-foreground/5 ${
              i % 2 === 0 ? "bg-background/50" : ""
            }`}
          >
            <div className="p-3 text-left font-bold text-foreground pl-4">{row.label}</div>
            <div className="p-3 bg-primary/5 font-bold text-foreground flex items-center justify-center gap-1.5">
              {typeof row.ebook === "boolean" ? (
                row.ebook ? (
                  <Check size={16} className="text-accent" />
                ) : (
                  <X size={16} className="text-muted-foreground" />
                )
              ) : (
                <span className="text-primary font-black">{row.ebook}</span>
              )}
            </div>
            <div className="p-3 flex items-center justify-center gap-1.5 text-muted-foreground">
              {typeof row.physical === "boolean" ? (
                row.physical ? (
                  <Check size={16} className="text-accent" />
                ) : (
                  <X size={16} className="text-destructive/60" />
                )
              ) : (
                <span>{row.physical}</span>
              )}
            </div>
          </div>
        ))}

        {/* Bottom CTA */}
        <div className="p-5 text-center border-t border-foreground/5 bg-primary/5">
          <p className="text-sm font-bold text-foreground mb-3">
            30 histórias ilustradas por menos que <strong className="text-primary">1 cafezinho por história</strong> ☕
          </p>
          <a
            href={HOTMART_LINK}
            className="inline-flex items-center px-6 py-3 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-all animate-pulse-glow"
          >
            Quero por R$ 19,99 📖
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default ValueComparison;
