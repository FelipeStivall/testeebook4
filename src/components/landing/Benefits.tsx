import { motion } from "framer-motion";
import { Brain, MessageCircle, Moon, BookOpen, Heart, Shield } from "lucide-react";

const benefits = [
  { icon: Brain, title: "Ajuda a criança a compreender", desc: "Valores bíblicos apresentados de forma simples e memorável para a faixa de 4 a 9 anos." },
  { icon: MessageCircle, title: "Estimula conversas em família", desc: "As histórias abrem espaço para perguntas e diálogo — sem precisar \"forçar assunto\"." },
  { icon: Moon, title: "Rotina que acalma e ensina", desc: "Funciona muito bem antes de dormir: aproxima, tranquiliza e deixa um ensinamento no coração." },
  { icon: BookOpen, title: "30 histórias completas", desc: "Um mês inteiro de leituras. Uma história nova a cada noite para manter o interesse da criança." },
  { icon: Heart, title: "Fortalece o vínculo familiar", desc: "Momentos de leitura compartilhada criam memórias que duram a vida toda." },
  { icon: Shield, title: "Valores para a vida toda", desc: "Coragem, perdão, honestidade, gratidão, fé — ensinamentos que formam o caráter." },
];

const Benefits = () => {
  return (
    <section id="beneficios" className="py-12">
      <h2 className="text-2xl font-black tracking-tight">Benefícios que os pais realmente valorizam</h2>
      <p className="text-muted-foreground mt-1">
        Foco em resultados: rotina, conversa, reflexão e valores — do jeito que a criança entende.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass-card p-5"
          >
            <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold/20 to-accent/10 border border-foreground/7 grid place-items-center mb-3">
              <b.icon size={20} className="text-foreground" />
            </span>
            <h3 className="font-black text-foreground">{b.title}</h3>
            <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Benefits;
