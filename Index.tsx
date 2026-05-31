import heroImg from "@/assets/hero-grill.jpg";
import parrillaImg from "@/assets/parrilla.jpg";
import burgerImg from "@/assets/burger.jpg";
import arepaImg from "@/assets/arepa.jpg";
import picadaImg from "@/assets/picada.jpg";
import { Button } from "@/components/ui/button";
import { Flame, MapPin, Star, Clock, Award, Phone, MessageCircle, Navigation } from "lucide-react";

const WHATSAPP = "573001234567"; // Cambiar por número real
const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

const menu = [
  {
    title: "Parrilla",
    image: parrillaImg,
    items: [
      { name: "Churrasco a la parrilla", desc: "300g de carne con chimichurri, papas y arepa", price: "$38.000" },
      { name: "Punta de anca", desc: "350g jugosa al carbón", price: "$42.000" },
      { name: "Costillas BBQ", desc: "Cocción lenta, salsa de la casa", price: "$36.000" },
      { name: "Pechuga a la parrilla", desc: "Con vegetales asados", price: "$28.000" },
    ],
  },
  {
    title: "Hamburguesas",
    image: burgerImg,
    items: [
      { name: "Punto Z Burger", desc: "Doble carne, tocineta, queso cheddar, salsa Z", price: "$24.000" },
      { name: "Smash Clásica", desc: "Carne smash, queso americano, pepinillos", price: "$19.000" },
      { name: "BBQ Bacon", desc: "Carne 150g, tocineta crocante, BBQ", price: "$22.000" },
    ],
  },
  {
    title: "Arepas",
    image: arepaImg,
    items: [
      { name: "Arepa de la casa", desc: "Carne desmechada, queso fundido", price: "$14.000" },
      { name: "Arepa mixta", desc: "Pollo, carne, chorizo, queso", price: "$16.000" },
      { name: "Arepa hawaiana", desc: "Pollo, piña, queso", price: "$13.000" },
    ],
  },
  {
    title: "Picadas",
    image: picadaImg,
    items: [
      { name: "Picada Z (2 personas)", desc: "Carne, pollo, chorizo, chicharrón, papas, arepa", price: "$58.000" },
      { name: "Picada Familiar (4 personas)", desc: "Selección completa de la parrilla", price: "$110.000" },
      { name: "Picada Express", desc: "Para una persona, ideal para acompañar cervezas", price: "$32.000" },
    ],
  },
  {
    title: "Bebidas",
    image: null,
    items: [
      { name: "Cerveza Nacional", desc: "Águila, Poker, Club Colombia", price: "$5.000" },
      { name: "Limonada de coco", desc: "Vaso de 16 oz", price: "$8.000" },
      { name: "Jugo natural", desc: "Mora, maracuyá, mango", price: "$6.000" },
      { name: "Gaseosa", desc: "Personal", price: "$4.000" },
    ],
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-40 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-2">
            <Flame className="h-6 w-6 text-primary animate-ember" />
            <span className="font-display text-xl tracking-wider">PUNTO <span className="text-primary">Z</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm uppercase tracking-wide font-medium">
            <a href="#menu" className="hover:text-primary transition-colors">Menú</a>
            <a href="#nosotros" className="hover:text-primary transition-colors">Nosotros</a>
            <a href="#ubicacion" className="hover:text-primary transition-colors">Ubicación</a>
          </nav>
          <Button asChild variant="default" size="sm" className="bg-gradient-fire hover:opacity-90 shadow-fire">
            <a href={waLink("Hola Punto Z, quiero hacer un pedido 🔥")} target="_blank" rel="noopener">
              <MessageCircle className="h-4 w-4" /> Pedir
            </a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-screen flex items-center hero-overlay overflow-hidden pt-16">
        <img
          src={heroImg}
          alt="Carne y costillas a la parrilla con brasas en Punto Z Bello"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1280}
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
        <div className="container relative z-10 py-20">
          <div className="max-w-3xl animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs uppercase tracking-widest font-semibold mb-6">
              <Flame className="h-3.5 w-3.5" /> Bello · Antioquia
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] mb-6">
              Parrilla de verdad <br />
              en <span className="text-gradient-fire">Bello</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8">
              Carnes al carbón, hamburguesas jugosas y picadas para compartir.
              Sabor que se siente, precio que enamora.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-gradient-fire hover:opacity-90 shadow-fire text-base h-14 px-8">
                <a href={waLink("Hola Punto Z 🔥, quiero ordenar:")} target="_blank" rel="noopener">
                  <MessageCircle className="h-5 w-5" /> Pedir por WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-14 px-8 text-base border-foreground/30 hover:bg-foreground/10">
                <a href="#menu">Ver menú</a>
              </Button>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < 4 ? "fill-accent text-accent" : "fill-accent/50 text-accent"}`} />
                  ))}
                </div>
                <span className="font-semibold text-foreground">4.5</span>
                <span>· +300 reseñas</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5">
                <Clock className="h-4 w-4" /> 12pm – 11pm
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NOSOTROS */}
      <section id="nosotros" className="py-24 bg-gradient-dark">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-primary text-sm uppercase tracking-widest font-semibold">Nosotros</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3 mb-5">Sabor a leña, hecho con el alma</h2>
            <p className="text-muted-foreground text-lg">
              En Punto Z preparamos cada plato como en casa: con buena carne, fuego real
              y sazón antioqueña. Calidad premium a precios honestos.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Calidad premium", desc: "Carnes seleccionadas y marinadas en casa." },
              { icon: Flame, title: "Precio justo", desc: "Porciones generosas que valen cada peso." },
              { icon: Clock, title: "Rápido y caliente", desc: "Pedidos despachados en menos de 30 min." },
            ].map((f) => (
              <div key={f.title} className="bg-card border border-border rounded-xl p-8 text-center shadow-card hover:border-primary/50 transition-all hover:-translate-y-1">
                <div className="inline-flex p-4 rounded-full bg-gradient-fire shadow-fire mb-4">
                  <f.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl mb-2">{f.title}</h3>
                <p className="text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="py-24">
        <div className="container">
          <div className="text-center mb-14">
            <span className="text-primary text-sm uppercase tracking-widest font-semibold">Nuestro menú</span>
            <h2 className="font-display text-4xl md:text-5xl mt-3">Para todos los antojos</h2>
          </div>

          <div className="space-y-16">
            {menu.map((cat, idx) => (
              <div key={cat.title} className="grid lg:grid-cols-5 gap-8 items-start">
                {cat.image && (
                  <div className={`lg:col-span-2 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                    <div className="relative rounded-2xl overflow-hidden shadow-card aspect-[4/3] group">
                      <img
                        src={cat.image}
                        alt={`${cat.title} en Punto Z Parrilla Bello`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                      <h3 className="absolute bottom-5 left-5 font-display text-3xl text-foreground">{cat.title}</h3>
                    </div>
                  </div>
                )}
                <div className={`${cat.image ? "lg:col-span-3" : "lg:col-span-5"}`}>
                  {!cat.image && <h3 className="font-display text-3xl mb-6 border-l-4 border-primary pl-4">{cat.title}</h3>}
                  <div className="divide-y divide-border">
                    {cat.items.map((it) => (
                      <div key={it.name} className="flex justify-between gap-4 py-4 group">
                        <div className="flex-1">
                          <h4 className="font-semibold text-lg group-hover:text-primary transition-colors">{it.name}</h4>
                          <p className="text-sm text-muted-foreground mt-0.5">{it.desc}</p>
                        </div>
                        <div className="font-display text-xl text-accent whitespace-nowrap">{it.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRUEBA SOCIAL */}
      <section className="py-20 bg-gradient-dark border-y border-border">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-left">
              <div className="font-display text-7xl text-gradient-fire">4.5</div>
              <div className="flex justify-center md:justify-start mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-5 w-5 ${i < 4 ? "fill-accent text-accent" : "fill-accent/60 text-accent"}`} />
                ))}
              </div>
              <p className="text-muted-foreground mt-2">+300 reseñas en Bello</p>
            </div>
            {[
              { name: "Andrés M.", text: "La mejor parrilla del barrio. La picada Z es brutal, repetiré seguro." },
              { name: "Laura P.", text: "Pedí por WhatsApp y llegó calientico en 25 min. Sabor espectacular." },
            ].map((r) => (
              <div key={r.name} className="bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-accent text-accent" />)}
                </div>
                <p className="text-foreground/90 italic mb-3">"{r.text}"</p>
                <p className="text-sm text-muted-foreground font-semibold">— {r.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UBICACION */}
      <section id="ubicacion" className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-primary text-sm uppercase tracking-widest font-semibold">Visítanos</span>
              <h2 className="font-display text-4xl md:text-5xl mt-3 mb-6">Estamos en Bello</h2>
              <div className="space-y-4 text-lg">
                <p className="flex items-start gap-3"><MapPin className="h-5 w-5 text-primary mt-1 shrink-0" /> Calle 50 # 52-30, Bello, Antioquia</p>
                <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /> +57 300 123 4567</p>
                <p className="flex items-center gap-3"><Clock className="h-5 w-5 text-primary" /> Lun – Dom · 12:00 pm – 11:00 pm</p>
              </div>
              <div className="flex flex-wrap gap-3 mt-8">
                <Button asChild size="lg" className="bg-gradient-fire shadow-fire">
                  <a href="https://www.google.com/maps/dir/?api=1&destination=Bello+Antioquia" target="_blank" rel="noopener">
                    <Navigation className="h-5 w-5" /> Cómo llegar
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-foreground/30">
                  <a href={`tel:+57${WHATSAPP.slice(2)}`}><Phone className="h-5 w-5" /> Llamar</a>
                </Button>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-border shadow-card aspect-[4/3]">
              <iframe
                title="Ubicación Punto Z Parrilla Bello"
                src="https://www.google.com/maps?q=Bello,Antioquia,Colombia&output=embed"
                className="w-full h-full grayscale-[30%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-fire opacity-90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(0_0%_0%/0.4),transparent_70%)]" />
        <div className="container relative z-10 text-center">
          <Flame className="h-12 w-12 mx-auto mb-4 text-primary-foreground animate-ember" />
          <h2 className="font-display text-4xl md:text-6xl text-primary-foreground mb-4">¿Antojado? Encendemos la parrilla por ti</h2>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-xl mx-auto">Haz tu pedido por WhatsApp y recíbelo calientico en minutos.</p>
          <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 h-14 px-10 text-base shadow-card">
            <a href={waLink("Hola Punto Z 🔥, quiero ordenar:")} target="_blank" rel="noopener">
              <MessageCircle className="h-5 w-5" /> Pedir ahora por WhatsApp
            </a>
          </Button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 border-t border-border bg-background">
        <div className="container text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Flame className="h-5 w-5 text-primary" />
            <span className="font-display text-lg tracking-wider text-foreground">PUNTO <span className="text-primary">Z</span> PARRILLA & BAR</span>
          </div>
          <p>© {new Date().getFullYear()} Punto Z · Bello, Antioquia · Hecho con fuego 🔥</p>
        </div>
      </footer>

      {/* WhatsApp flotante */}
      <a
        href={waLink("Hola Punto Z 🔥, quiero ordenar:")}
        target="_blank"
        rel="noopener"
        aria-label="Pedir por WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-whatsapp text-white rounded-full p-4 shadow-fire animate-pulse-fire hover:scale-110 transition-transform"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
};

export default Index;
