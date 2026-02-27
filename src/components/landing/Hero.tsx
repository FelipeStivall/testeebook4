import { motion } from "framer-motion";
import { Smartphone, ShieldCheck, Zap, Lock, Users } from "lucide-react";
import capaImg from "@/assets/capa-ebook.png";

const HOTMART_LINK = "#oferta";

const badges = [
  { icon: Smartphone, text: "Lê no celular" },
  { icon: Lock, text: "Pagamento seguro" },
  { icon: Zap, text: "Acesso imediato" },
  { icon: ShieldCheck, text: "Garantia 7 dias" },
];

const Hero = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-4 pt-4" aria-label="Apresentação">
      {/* Left */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-card p-6 md:p-8"
      >
        <span className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent font-extrabold text-xs">
          ✅ Para crianças de 4 a 9 anos • 30 histórias ilustradas • Acesso imediato
        </span>

        <h1 className="mt-4 mb-4 text-[clamp(1.75rem,4vw,2.875rem)] leading-[1.06] font-black tracking-tight">
          Seu filho vai <span className="text-primary">aprender valores bíblicos</span> enquanto se diverte antes de dormir
        </h1>

        <p className="text-muted-foreground leading-relaxed max-w-lg">
          <strong className="text-foreground">30 histórias ilustradas</strong> que ensinam coragem, perdão, honestidade e fé
          — escritas especialmente para crianças de 4 a 9 anos.
          <br /><br />
          Ideal para a <strong className="text-foreground">hora de dormir</strong> e para{" "}
          <strong className="text-foreground">momentos em família</strong> que criam memórias e formam o caráter.
        </p>

        {/* Price anchor in hero */}
        <div className="mt-5 flex items-end gap-3 flex-wrap">
          <div className="flex items-baseline gap-2">
            <span className="text-sm text-muted-foreground line-through">R$ 49,90</span>
            <span className="text-3xl font-black text-primary">R$ 19,99</span>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black">
            🔥 60% OFF — Oferta de lançamento
          </span>
        </div>

        <p className="mt-1 text-xs text-muted-foreground">
          Apenas <strong className="text-foreground">R$ 0,66 por história</strong> — menos que um cafezinho ☕
        </p>

        <div className="flex flex-wrap gap-3 mt-5">
          <a
            href={HOTMART_LINK}
            className="inline-flex items-center px-6 py-3 rounded-full font-black bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 hover:brightness-105 transition-all animate-pulse-glow"
          >
            Quero por R$ 19,99 📖
          </a>
          <a
            href="#folheie-o-ebook"
            className="inline-flex items-center px-5 py-3 rounded-full font-bold border border-secondary/20 bg-secondary/5 text-secondary hover:bg-secondary/10 transition-colors"
          >
            Ver amostra grátis
          </a>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {badges.map((b) => (
            <span
              key={b.text}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-foreground/8 bg-card/70 text-xs font-bold text-muted-foreground"
            >
              <b.icon size={14} />
              {b.text}
            </span>
          ))}
        </div>

        {/* Social proof micro */}
        <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
          <Users size={14} className="text-accent" />
          <span>
            <strong className="text-foreground">+200 famílias</strong> já estão lendo com seus filhos
          </span>
        </div>
      </motion.div>

      {/* Right – Cover */}
      <motion.aside
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="glass-card p-4 flex flex-col items-center"
        aria-label="Capa do e-book"
      >
        <div className="relative">
          <div className="absolute inset-0 rounded-2xl bg-gold/20 blur-3xl -z-10" />
          <img
            src={capaImg}
            alt="Capa do e-book Pequenos Corações, Grandes Ensinamentos"
            className="w-full max-w-sm rounded-2xl border border-foreground/8 shadow-[var(--shadow-cover)] animate-float"
          />
        </div>

        {/* Price reminder on cover */}
        <div className="mt-4 w-full max-w-sm p-3 rounded-2xl bg-gold/15 border border-gold/25 text-center">
          <div className="text-xs font-black text-gold-foreground">
            ⏰ Preço de lançamento por tempo limitado
          </div>
          <div className="flex items-center justify-center gap-2 mt-1">
            <span className="text-sm text-muted-foreground line-through">R$ 49,90</span>
            <span className="text-xl font-black text-primary">R$ 19,99</span>
          </div>
        </div>

        <p className="mt-2 text-xs text-muted-foreground text-center">
          📱 E-book digital em PDF — celular, tablet ou computador
        </p>
      </motion.aside>
    </section>
  );
};

export default Hero;
