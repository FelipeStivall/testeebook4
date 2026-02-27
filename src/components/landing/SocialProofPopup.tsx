import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";

const buyers = [
  { name: "Maria", city: "São Paulo" },
  { name: "Ana", city: "Rio de Janeiro" },
  { name: "Juliana", city: "Belo Horizonte" },
  { name: "Camila", city: "Curitiba" },
  { name: "Fernanda", city: "Brasília" },
  { name: "Patrícia", city: "Salvador" },
  { name: "Larissa", city: "Recife" },
  { name: "Renata", city: "Porto Alegre" },
  { name: "Carla", city: "Fortaleza" },
  { name: "Priscila", city: "Goiânia" },
  { name: "Débora", city: "Manaus" },
  { name: "Raquel", city: "Florianópolis" },
];

const SocialProofPopup = () => {
  const [visible, setVisible] = useState(false);
  const [current, setCurrent] = useState(0);
  const [minutes, setMinutes] = useState(3);

  useEffect(() => {
    // First popup after 8s, then every 25s
    const initial = setTimeout(() => {
      setMinutes(Math.floor(Math.random() * 12) + 1);
      setVisible(true);
      setTimeout(() => setVisible(false), 4500);
    }, 8000);

    const interval = setInterval(() => {
      setCurrent((c) => (c + 1) % buyers.length);
      setMinutes(Math.floor(Math.random() * 15) + 1);
      setVisible(true);
      setTimeout(() => setVisible(false), 4500);
    }, 25000);

    return () => {
      clearTimeout(initial);
      clearInterval(interval);
    };
  }, []);

  const buyer = buyers[current];

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="fixed bottom-20 lg:bottom-6 left-4 z-50 max-w-xs"
        >
          <div className="glass-card p-3 flex items-center gap-3 shadow-lg border border-accent/20">
            <div className="w-9 h-9 rounded-full bg-accent/15 grid place-items-center flex-shrink-0">
              <ShoppingBag size={16} className="text-accent" />
            </div>
            <div>
              <p className="text-xs font-black text-foreground">
                {buyer.name} de {buyer.city}
              </p>
              <p className="text-[11px] text-muted-foreground">
                comprou há {minutes} min atrás
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SocialProofPopup;
