const HOTMART_LINK = "#oferta";

const MobileCTA = () => {
  return (
    <div className="fixed left-0 right-0 bottom-0 z-50 lg:hidden bg-background/90 border-t border-foreground/8 backdrop-blur-md px-4 py-3">
      <div className="container flex items-center justify-between gap-3">
        <div>
          <div className="font-black text-foreground text-sm">
            <span className="line-through text-muted-foreground text-xs font-bold mr-1">R$ 49,90</span>
            <span className="text-primary">R$ 19,99</span>
          </div>
          <span className="text-xs text-muted-foreground font-bold">30 histórias • Acesso imediato</span>
        </div>
        <a
          href={HOTMART_LINK}
          className="inline-flex items-center px-5 py-2.5 rounded-full font-black text-sm bg-gradient-to-r from-primary to-secondary text-primary-foreground shadow-lg whitespace-nowrap animate-pulse-glow"
        >
          Garantir agora 🔥
        </a>
      </div>
    </div>
  );
};

export default MobileCTA;
