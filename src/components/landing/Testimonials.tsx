import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Meu filho de 6 anos prestou atenção até o fim e depois perguntou o que ele podia fazer para ser mais bondoso. Nunca vi ele tão interessado numa leitura!",
    name: "Ana C.",
    detail: "mãe (filho de 6 anos)",
    highlight: "Nunca vi ele tão interessado",
  },
  {
    text: "Virou nosso ritual da noite. É calmo, mas ao mesmo tempo ensina algo que dá pra praticar no dia seguinte. Melhor investimento que fiz pros meus filhos.",
    name: "Marcos R.",
    detail: "pai (filha de 7 anos)",
    highlight: "Melhor investimento que fiz",
  },
  {
    text: "Comprei achando que era só pra hora de dormir, mas minha filha pede pra ler durante o dia também! Por R$ 19,99 não existe nada parecido no mercado.",
    name: "Juliana S.",
    detail: "mãe (filha de 8 anos)",
    highlight: "Não existe nada parecido",
  },
  {
    text: "Dei de presente pra minha neta e ela ama! Já lemos juntas 3 vezes o livro inteiro. São histórias que ficam no coração.",
    name: "Dona Maria",
    detail: "avó (neta de 5 anos)",
    highlight: "Histórias que ficam no coração",
  },
];

const Testimonials = () => {
  return (
    <section id="avaliacoes" className="py-12">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <h2 className="text-2xl font-black tracking-tight">O que os pais estão dizendo</h2>
          <p className="text-muted-foreground mt-1">
            Famílias reais que já transformaram a rotina com essas histórias.
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-gold/15 border border-gold/25">
          <div className="flex gap-0.5 text-gold">
            {[...Array(5)].map((_, j) => (
              <Star key={j} size={14} fill="currentColor" />
            ))}
          </div>
          <span className="text-xs font-black text-gold-foreground">4.9/5 • +200 famílias</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5 relative"
          >
            <Quote size={32} className="absolute top-4 right-4 text-gold/20" />
            <div className="flex gap-0.5 text-gold">
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={14} fill="currentColor" />
              ))}
            </div>
            <p className="mt-3 text-sm text-foreground leading-relaxed">"{r.text}"</p>
            <div className="mt-3 flex items-center justify-between">
              <p className="text-xs text-muted-foreground font-bold">
                — {r.name}, {r.detail}
              </p>
              <span className="text-xs font-black text-accent bg-accent/10 px-2 py-1 rounded-full">
                ✅ Compra verificada
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Social proof CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-5 text-center"
      >
        <a
          href="#oferta"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-transform"
        >
          Eu também quero por R$ 19,99
        </a>
      </motion.div>
    </section>
  );
};

export default Testimonials;
