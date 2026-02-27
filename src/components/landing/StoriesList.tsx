import { motion } from "framer-motion";
import { stories } from "@/lib/stories";

const storyTitles = stories.map((s) => s.title);

const StoriesList = () => {
  return (
    <section className="py-12">
      <h2 className="text-2xl font-black tracking-tight">30 histórias para um mês inteiro</h2>
      <p className="text-muted-foreground mt-1">
        Cada história traz um valor diferente. Confira os títulos incluídos no e-book:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-5">
        {storyTitles.map((title, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.02 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl border border-foreground/5 bg-card/50"
          >
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-gold/30 to-accent/20 grid place-items-center flex-shrink-0 text-xs font-black text-foreground">
              {i + 1}
            </span>
            <span className="text-sm font-bold text-foreground">{title}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default StoriesList;
