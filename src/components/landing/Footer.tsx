const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-foreground/8 bg-card/55 py-6 mt-8">
      <div className="container flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
        <div>© {year} • Pequenos Corações, Grandes Ensinamentos</div>
        <div>
          Feito com 💛 para famílias que acreditam no poder das histórias
        </div>
      </div>
    </footer>
  );
};

export default Footer;
