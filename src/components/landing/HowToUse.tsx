import { motion } from "framer-motion";
import { BookOpen, Moon, Heart } from "lucide-react";

const useCases = [
  {
    icon: BookOpen,
    title: "Aprendizado e valores",
    desc: "Para conversar sobre atitudes, escolhas e fé de forma simples.",
    bullets: ["Ajuda a criança a refletir", "Ensinamentos fáceis de lembrar"],
  },
  {
    icon: Moon,
    title: "Hora de dormir",
    desc: "Histórias calmas que aproximam e deixam a noite mais leve.",
    bullets: ["Cria rotina e acolhimento", "Ideal para 5–10 minutos"],
  },
  {
    icon: Heart,
    title: "Tempo em família",
    desc: "Estimula diálogo e fortalece o vínculo entre pais e filhos.",
    bullets: ["Conversa natural após a história", "Valores no cotidiano"],
  },
];

const HowToUse = () => {
  return (
    <section id="como-usar" className="py-12">
      <h2 className="text-2xl font-black tracking-tight">Como este e-book pode ser usado</h2>
      <p className="text-muted-foreground mt-1">
        Você não está comprando "só histórias". Você está comprando um jeito simples de{" "}
        <strong className="text-foreground">ensinar valores com carinho</strong>.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-5">
        {useCases.map((uc, i) => (
          <motion.div
            key={uc.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-xl border border-foreground/7 bg-card/75 grid place-items-center flex-shrink-0">
                <uc.icon size={18} className="text-foreground" />
              </span>
              <div>
                <div className="font-black text-foreground">{uc.title}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{uc.desc}</div>
              </div>
            </div>
            <div className="mt-4 space-y-2">
              {uc.bullets.map((b) => (
                <div key={b} className="flex items-center gap-2.5 text-sm text-muted-foreground">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-gold to-accent flex-shrink-0 shadow-[0_0_0_3px_hsla(42,82%,67%,0.18)]" />
                  {b}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowToUse;
