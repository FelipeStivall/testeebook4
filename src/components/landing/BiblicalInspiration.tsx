import { motion } from "framer-motion";
import { BookOpen, Sparkles, Heart, Star } from "lucide-react";

const HOTMART_LINK = "#oferta";

const inspirations = [
  {
    icon: Heart,
    title: "Parábolas que Jesus contou",
    desc: "O Bom Samaritano, os Peixinhos Multiplicados, a Tempestade Acalmada — histórias que Jesus usou para ensinar amor, fé e generosidade, recontadas com palavras que uma criança de 5 anos entende.",
  },
  {
    icon: Star,
    title: "Heróis de coragem e fé",
    desc: "Davi enfrentou um gigante. Daniel orou entre leões. Esther salvou seu povo. Seus filhos vão conhecer personagens reais da Bíblia que mostram que coragem nasce da confiança em Deus.",
  },
  {
    icon: Sparkles,
    title: "Valores que formam caráter",
    desc: "Perdão, honestidade, gratidão, humildade, respeito — cada história planta uma sementinha diferente. Sem sermão, sem peso. Apenas uma boa história com uma lição que fica no coração.",
  },
];

const BiblicalInspiration = () => {
  return (
    <section id="previa" className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-2xl font-black tracking-tight">
          Conheça a inspiração por trás das histórias
        </h2>
        <p className="text-muted-foreground mt-1 max-w-2xl">
          Cada uma das 30 histórias é inspirada em passagens reais da Bíblia — 
          reescritas com <strong className="text-foreground">leveza e carinho</strong> para 
          que crianças absorvam sabedoria milenar de forma natural.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {inspirations.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold/25 to-primary/15 grid place-items-center mb-4">
                <item.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-black text-foreground">{item.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Wisdom callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 glass-card p-5 md:p-6 flex flex-col md:flex-row gap-5 items-start"
        >
          <div className="w-12 h-12 rounded-xl bg-gold/20 grid place-items-center flex-shrink-0">
            <BookOpen size={22} className="text-gold-foreground" />
          </div>
          <div className="flex-1">
            <h3 className="font-black text-foreground">
              Sabedoria de séculos, na linguagem do seu filho
            </h3>
            <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
              A Bíblia é o livro mais lido da história — e seus ensinamentos atravessam gerações. 
              Mas para uma criança de 4 a 9 anos, as palavras podem parecer difíceis e distantes. 
              Por isso, cada história deste e-book foi <strong className="text-foreground">cuidadosamente 
              adaptada</strong>: mantendo a essência, a lição e o valor original, mas com um tom 
              acolhedor, leve e cheio de afeto. Seu filho não vai apenas ouvir — vai{" "}
              <strong className="text-foreground">sentir</strong> a mensagem.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {["Gênesis", "Êxodo", "1 Samuel", "Daniel", "Jonas", "Rute", "Ester", "Evangelhos"].map((book) => (
                <span
                  key={book}
                  className="px-3 py-1.5 rounded-full border border-gold/20 bg-gold/10 text-xs font-black text-gold-foreground"
                >
                  📖 {book}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-5 text-center">
          <a
            href={HOTMART_LINK}
            className="inline-flex items-center px-6 py-3 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-all animate-pulse-glow"
          >
            Quero ensinar valores ao meu filho 📖
          </a>
          <p className="mt-2 text-xs text-muted-foreground">
            30 histórias bíblicas por apenas <strong className="text-primary font-black">R$ 19,99</strong>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default BiblicalInspiration;
