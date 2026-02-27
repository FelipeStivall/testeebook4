import { motion } from "framer-motion";
import { BookOpen, Check, ShieldCheck, Clock, Sparkles, Gift, ArrowRight } from "lucide-react";

const HOTMART_LINK = "#oferta";

const Offer = () => {
  return (
    <section id="oferta" className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 md:p-8 relative overflow-hidden"
      >
        {/* Decorative shimmer */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-gold to-secondary" />

        {/* Urgency banner */}
        <div className="flex items-center gap-2 mb-5 px-4 py-3 rounded-2xl bg-primary/10 border border-primary/20">
          <Sparkles size={16} className="text-primary flex-shrink-0" />
          <span className="text-sm font-black text-primary">
            🔥 Oferta de lançamento — preço sobe em breve para R$ 49,90
          </span>
        </div>

        <h2 className="text-2xl font-black tracking-tight">
          Invista no futuro do seu filho por menos de R$ 20
        </h2>
        <p className="text-muted-foreground mt-1">
          Compra segura pela Hotmart. Acesso imediato. Satisfação garantida ou seu dinheiro de volta.
        </p>

        {/* Pricing block */}
        <div className="mt-6 p-5 rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5 text-center">
          <div className="text-xs font-bold text-muted-foreground uppercase tracking-wide">De <span className="line-through">R$ 49,90</span> por apenas</div>
          <div className="text-5xl font-black text-primary mt-1">
            R$ 19,99
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            Pagamento único — <strong className="text-foreground">acesso vitalício</strong>
          </div>
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent/15 border border-accent/25 text-accent text-xs font-black">
            💰 Economia de R$ 29,91 (60% OFF)
          </div>

          <div className="mt-4">
            <a
              href={HOTMART_LINK}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-black text-base bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-1 hover:brightness-105 transition-all animate-pulse-glow"
            >
              Quero por R$ 19,99 <ArrowRight size={18} />
            </a>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            🔒 Pagamento seguro via Hotmart • Cartão, Pix ou Boleto
          </p>
        </div>

        {/* What you get */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="space-y-3">
            <h3 className="font-black text-foreground flex items-center gap-2">
              <BookOpen size={18} /> Você recebe
            </h3>
            {[
              "E-book completo em PDF (30 histórias)",
              "Bônus: Livro de Colorir – Pequenos Corações (PDF para imprimir)",
              "Ilustrações em cada história",
              "Morais que ensinam e inspiram",
              "Leitura simples (4–9 anos)",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check size={14} className="text-accent flex-shrink-0" /> {t}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="font-black text-foreground flex items-center gap-2">
              <Clock size={18} /> Ideal para
            </h3>
            {[
              "Hora de dormir",
              "Aprendizado em família",
              "Escola dominical",
              "Presentear alguém especial",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check size={14} className="text-accent flex-shrink-0" /> {t}
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="font-black text-foreground flex items-center gap-2">
              <ShieldCheck size={18} /> Sua segurança
            </h3>
            {[
              "Pagamento via Hotmart",
              "Acesso imediato após compra",
              "Garantia incondicional de 7 dias",
              "Suporte dedicado",
            ].map((t) => (
              <div key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check size={14} className="text-accent flex-shrink-0" /> {t}
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee */}
        <div className="mt-8 p-5 rounded-2xl bg-secondary/8 border border-secondary/15 flex gap-4 items-start">
          <span className="text-3xl flex-shrink-0">🛡️</span>
          <div>
            <div className="font-black text-secondary">Garantia incondicional de 7 dias</div>
            <div className="text-sm text-muted-foreground mt-1">
              Se por qualquer motivo você não gostar, devolvemos <strong className="text-foreground">100% do seu dinheiro</strong>. Sem perguntas, sem burocracia. O risco é todo nosso.
            </div>
          </div>
        </div>

        {/* Gift framing */}
        <div className="mt-4 p-4 rounded-2xl bg-gold/12 border border-gold/20 flex gap-3 items-start">
          <Gift size={20} className="text-gold flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-black text-gold-foreground text-sm">Presente perfeito</div>
            <div className="text-xs text-muted-foreground mt-0.5">
              Ideal para dar de presente a avós, tios, madrinhas e padrinhos. Um mimo que educa e encanta.
            </div>
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-6 text-center">
          <a
            href={HOTMART_LINK}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-black text-base bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 hover:brightness-105 transition-all"
          >
            Quero por R$ 19,99 📖
          </a>
          <p className="mt-2 text-xs text-muted-foreground">
            Junte-se a +200 famílias que já estão transformando a hora de dormir
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Offer;
