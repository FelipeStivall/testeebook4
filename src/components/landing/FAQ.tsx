import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Como recebo o e-book após a compra?",
    a: "Após comprar pela Hotmart, você recebe acesso imediatamente por e-mail e pela área do comprador. É instantâneo!",
  },
  {
    q: "Funciona no celular?",
    a: "Sim! Você pode ler no celular, tablet ou computador. O PDF é otimizado para todos os dispositivos. Muitas mães leem direto do celular na cama!",
  },
  {
    q: "Para qual idade é indicado?",
    a: "Indicado para crianças de 4 a 9 anos — uma fase em que elas já entendem histórias com significado e conseguem absorver as lições. Mas cada criança tem seu ritmo, e com a leitura dos pais o material funciona super bem!",
  },
  {
    q: "Meu filho não gosta de ler. Vai funcionar?",
    a: "As histórias são curtas (2-3 minutos cada) e com linguagem fácil. Foram pensadas para serem OUVIDAS — você lê em voz alta e seu filho absorve a lição. Muitos pais relatam que os filhos passam a PEDIR para ler!",
  },
  {
    q: "Este e-book é só para a hora de dormir?",
    a: "Não! Ele funciona para qualquer momento: hora de dormir, café da manhã, almoço em família, viagem de carro, escola dominical. Onde houver uma criança e um adulto, há um momento perfeito.",
  },
  {
    q: "Quantas histórias estão incluídas?",
    a: "São 30 histórias bíblicas completas e ilustradas — uma para cada dia do mês! Cada história traz um valor diferente como coragem, perdão, honestidade, gratidão e fé.",
  },
  {
    q: "E se eu não gostar? Posso devolver?",
    a: "Claro! Você tem garantia INCONDICIONAL de 7 dias. Se por qualquer motivo não ficar satisfeito, devolvemos 100% do valor. Sem perguntas, sem burocracia. O risco é ZERO.",
  },
  {
    q: "O e-book é religioso demais? Meu filho vai entender?",
    a: "As histórias usam linguagem simples e foca em VALORES universais: coragem, amizade, perdão, honestidade. São inspiradas na Bíblia, mas escritas para crianças entenderem naturalmente, sem ser pesado.",
  },
  {
    q: "Posso imprimir o e-book?",
    a: "Sim! O PDF pode ser impresso para que seu filho tenha uma versão física. Algumas mães imprimem uma história por vez e montam um caderninho especial.",
  },
  {
    q: "O bônus do Livro de Colorir vem como?",
    a: "Você recebe um PDF para imprimir com desenhos das histórias (Livro de Colorir – Pequenos Corações). É digital e você pode imprimir quantas vezes quiser para uso em casa.",
  },
  {
    q: "R$ 19,99 é o preço final? Tem mensalidade?",
    a: "É pagamento ÚNICO! Você paga uma vez e tem acesso vitalício ao e-book completo. Sem mensalidade, sem surpresas. E considerando que são 30 histórias, sai R$ 0,66 cada — menos que um cafezinho.",
  },
  {
    q: "Posso dar de presente?",
    a: "Com certeza! É um presente perfeito para avós, tios, madrinhas e padrinhos darem. Após a compra, basta enviar o PDF por WhatsApp ou e-mail.",
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-12">
      <h2 className="text-2xl font-black tracking-tight">Dúvidas frequentes</h2>
      <p className="text-muted-foreground mt-1">Tudo que você precisa saber antes de garantir o seu.</p>

      <div className="mt-5 space-y-2.5">
        {faqs.map((faq, i) => (
          <button
            key={i}
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full text-left glass-card p-4 rounded-2xl"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-black text-foreground text-sm">{faq.q}</span>
              <ChevronDown
                size={18}
                className={`text-muted-foreground flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`}
              />
            </div>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
