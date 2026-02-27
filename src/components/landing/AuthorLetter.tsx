import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const HOTMART_LINK = "#oferta";

const AuthorLetter = () => {
  return (
    <section className="py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-6 md:p-8 max-w-2xl mx-auto relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-primary to-secondary" />

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-gold/30 grid place-items-center">
            <Heart size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-black text-foreground">Uma carta de coração</h2>
            <p className="text-xs text-muted-foreground font-bold">De quem criou este e-book para você</p>
          </div>
        </div>

        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed italic">
          <p>
            <strong className="text-foreground not-italic">Querida mãe, querido pai,</strong>
          </p>
          <p>
            Eu sei como é difícil encontrar conteúdo que realmente ensine valores de verdade 
            para os nossos filhos. Vivemos cercados de telas, barulho e pressa — e os momentos 
            em família parecem cada vez mais raros.
          </p>
          <p>
            Foi por isso que criei este e-book. Eu queria que existisse algo{" "}
            <strong className="text-foreground">simples, bonito e cheio de significado</strong> — 
            algo que um pai ou uma mãe pudesse ler em poucos minutos, e que plantasse uma 
            sementinha de coragem, perdão, gratidão e fé no coração dos pequenos.
          </p>
          <p>
            Cada uma das 30 histórias foi escrita com carinho, pensando na criança que vai ouvir 
            e no adulto que vai ler. São momentos que{" "}
            <strong className="text-foreground">viram memória</strong>, 
            que aproximam e que formam caráter.
          </p>
          <p>
            Se você está aqui, é porque se importa com a formação do seu filho. 
            E isso já faz de você um <strong className="text-foreground">pai ou mãe incrível</strong>. 💛
          </p>
          <p className="not-italic font-bold text-foreground">
            Com carinho e gratidão,<br />
            <span className="text-primary">A equipe Pequenos Corações</span>
          </p>
        </div>

        <div className="mt-6 text-center">
          <a
            href={HOTMART_LINK}
            className="inline-flex items-center px-6 py-3 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-all"
          >
            Quero fazer parte dessa história 💛
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default AuthorLetter;
