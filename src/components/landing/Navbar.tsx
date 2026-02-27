import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#como-usar", label: "Como usar" },
  { href: "#folheie-o-ebook", label: "Prévia" },
  { href: "#bonus-colorir", label: "Bônus" },
  { href: "#beneficios", label: "Benefícios" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#oferta", label: "Oferta" },
  { href: "#faq", label: "Dúvidas" },
];

const HOTMART_LINK = "#oferta";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 backdrop-blur-md border-b transition-all duration-300 ${
        scrolled ? "bg-background/80 border-foreground/8" : "bg-transparent border-transparent"
      }`}
    >
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-2.5 font-black text-foreground">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold to-background-soft border border-foreground/8 shadow-md" />
          <span className="text-sm">Pequenos Corações</span>
        </div>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-3 py-2 rounded-full text-sm font-bold text-muted-foreground hover:bg-foreground/5 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={HOTMART_LINK}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-black bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg hover:-translate-y-0.5 transition-transform"
          >
            R$ 19,99 — Garanta já
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-foreground/5"
            aria-label="Menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-foreground/5"
          >
            <div className="container py-3 flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-sm font-bold text-muted-foreground hover:bg-foreground/5"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={HOTMART_LINK}
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-3 rounded-xl text-sm font-black text-center bg-gradient-to-r from-primary to-secondary text-primary-foreground"
              >
                R$ 19,99 — Garanta já 🔥
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
