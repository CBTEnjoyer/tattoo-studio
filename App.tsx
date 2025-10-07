import { useEffect, useState } from 'react';
import { ChevronDown, Menu } from 'lucide-react';
import daggerImage from './media/logo/dagger.png';

// Import zdjęć tatuaży
import tattoo1 from './media/tattoo/tattoo1.jpg';
import tattoo2 from './media/tattoo/tattoo2.jpg';
import tattoo3 from './media/tattoo/tattoo3.jpg';
import tattoo4 from './media/tattoo/tattoo4.jpg';
import tattoo5 from './media/tattoo/tattoo5.jpg';
import tattoo6 from './media/tattoo/tattoo6.jpg';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Optymalizacja scrolla z requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrollToSection={scrollToSection} />

      {menuOpen && (
        <MobileMenu scrollToSection={scrollToSection} closeMenu={() => setMenuOpen(false)} />
      )}

      <HeroSection scrollY={scrollY} scrollToSection={scrollToSection} />

      <AboutSection scrollY={scrollY} />

      <DaggerShowcase scrollY={scrollY} />

      <PortfolioSection />

      <LegacySection />

      <BookSection />

      <Footer />
    </div>
  );
}

// ------------------ COMPONENTS ------------------

function Navbar({
  menuOpen,
  setMenuOpen,
  scrollToSection,
}: {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
  scrollToSection: (id: string) => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6 flex items-center justify-between backdrop-blur-sm bg-black/30 border-b border-white/5">
      <div className="gothic-title">
        <img src="/src/media/logologo2.jpg" alt="MIZERYKORDIA TATTOO" className="h-8" />
      </div>

      <div className="hidden lg:flex items-center gap-12 text-sm tracking-wider">
        {['about', 'portfolio', 'legacy', 'book'].map((id, idx) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className="hover:text-gray-400 transition-colors"
          >
            {['O NAS', 'NASZA SZTUKA', 'FILOZOFIA', 'UMÓW SIĘ NA SESJĘ'][idx]}
          </button>
        ))}
      </div>

      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        className="lg:hidden"
      >
        <Menu className="w-6 h-6" />
      </button>
    </nav>
  );
}

function MobileMenu({
  scrollToSection,
  closeMenu,
}: {
  scrollToSection: (id: string) => void;
  closeMenu: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-40 bg-black/95 backdrop-blur-lg flex items-center justify-center"
      onClick={closeMenu}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-8 text-2xl tracking-wider text-center"
      >
        {['about', 'portfolio', 'legacy', 'book'].map((id, idx) => (
          <button
            key={id}
            onClick={() => scrollToSection(id)}
            className="hover:text-gray-400 transition-colors"
          >
            {['O NAS', 'NASZA SZTUKA', 'FILOZOFIA', 'UMÓW SIĘ NA SESJĘ'][idx]}
          </button>
        ))}
      </div>
    </div>
  );
}

function HeroSection({
  scrollY,
  scrollToSection,
}: {
  scrollY: number;
  scrollToSection: (id: string) => void;
}) {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-gray-900/50 via-black to-black"></div>

      <div
        className="absolute inset-0 opacity-30"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-700/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-600/20 rounded-full blur-3xl"></div>
      </div>

      <div
        className="relative z-10 text-center px-6 transition-opacity duration-300"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          opacity: 1 - scrollY / 800,
        }}
      >
        <div className="mb-8 relative inline-block">
          <div className="absolute inset-0 bg-white/5 blur-3xl"></div>
          <img
            src="/src/media/logo/logo.jpg"
            alt="MIZERYKORDIA"
            className="mx-auto mb-8 relative object-contain"
            style={{
              width: '70vw',
              height: '40vh',
              maxWidth: '100%',
              maxHeight: '100%',
            }}
          />
        </div>

        <div className="text-2xl md:text-3xl mb-2 tracking-widest font-light">
          Art born in darkness.
        </div>

        <p className="text-gray-400 text-sm md:text-base mb-6 tracking-wider max-w-md mx-auto">
          Gdzie ciemność spotyka się z pięknem, a ból przekształca się w mistrzostwo.
        </p>

        <button
          onClick={() => scrollToSection('book')}
          className="border border-white/40 px-12 py-4 hover:bg-white hover:text-black transition-all duration-300 tracking-widest text-sm backdrop-blur-sm"
        >
          ZAPISZ SIĘ
        </button>
      </div>

      <div className="absolute bottom-12 left-1/1.9 -translate-x-1/2 animate-bounce">
        <div className="flex flex-col items-center gap-2 text-xs tracking-widest text-gray-500">
          <span>SCROLL DOWN</span>
          <ChevronDown className="w-3 h-3" />
        </div>
      </div>
    </section>
  );
}

function AboutSection({ scrollY }: { scrollY: number }) {
  return (
    <section id="about" className="relative min-h-screen flex items-center py-32 px-6 md:px-12">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black"
          style={{ transform: `translateY(${(scrollY - 800) * 0.2}px)` }}
        ></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gMTAwIDAgTCAwIDAgMCAxMDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMC4yIiBvcGFjaXR5PSIwLjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-10"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-12">
          <div className="text-xs tracking-[0.3em] text-gray-500 mb-4">O STUDIO</div>
          <div className="w-16 h-px bg-white/30 mb-8"></div>
        </div>

        <p className="text-2xl md:text-3xl leading-relaxed font-light text-gray-300 mb-8">
          Nasze studio jest sanktuarium dla tych, których pociąga piękno mroku, poezja bólu i sztuka przemiany.
        </p>

        <p className="text-lg md:text-xl leading-relaxed text-gray-400">
          Każdy tatuaż jest świadectwem wytrwałości i szacunku — arcydziełem, które rodzi się z połączenia cienia i światła.
        </p>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: '⚔', title: 'PRECYZJA', desc: 'Każda linia opowiada swoją historię.' },
            { icon: '🕊', title: 'Oddanie', desc: 'Sztuka o świętym przeznaczeniu.' },
            { icon: '✨', title: 'Przemiana', desc: 'Od wizji do rzeczywistości.' },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="border border-white/10 p-6 backdrop-blur-sm bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="text-4xl mb-4">{icon}</div>
              <div className="text-sm tracking-widest mb-2">{title}</div>
              <div className="text-xs text-gray-500">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DaggerShowcase({ scrollY }: { scrollY: number }) {
  const sectionStart = 800;
  const sectionEnd = 3000;
  const totalDistance = sectionEnd - sectionStart;
  const rawProgress = Math.max(0, Math.min(1, (scrollY - sectionStart) / totalDistance));

  // easing dla płynniejszego ruchu
  const progress = Math.sin((rawProgress * Math.PI) / 2);

  const rotation = progress * 180;
  const scale = 1 + progress * 1.5;
  const opacity = progress > 0 ? Math.min(0.3, 0.1 + progress * 0.3) : 0;
  const translateY = (1 - progress) * -500;

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 transparent">
      <div
        className="relative transition-all duration-700 ease-out"
        style={{
          transform: `rotate(${rotation}deg) scale(${scale}) translateY(${translateY}px)`,
          opacity,
          width: 'min(65vw, 550px)',
          height: 'min(65vw, 550px)',
          maxWidth: '600px',
          maxHeight: '600px',
        }}
      >
        <img
          src={daggerImage}
          alt="Dagger"
          className="w-full h-full drop-shadow-2xl filter brightness-110 contrast-110"
          style={{
            filter: `drop-shadow(0 0 8px rgba(255, 255, 255, 0.3)) brightness(110%) contrast(110%)`,
          }}
        />
      </div>
    </div>
  );
}

function PortfolioSection() {
  const tattooImages = [tattoo1, tattoo2, tattoo3, tattoo4, tattoo5, tattoo6];

  return (
    <section id="portfolio" className="relative py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="text-xs tracking-[0.3em] text-gray-500 mb-4">GALERIA</div>
          <div className="w-16 h-px bg-white/30 mb-8 mx-auto"></div>
          <h2 className="gothic-title text-5xl md:text-7xl mb-8">Nasza Sztuka</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Odkryj mistrzostwo i precyzję w każdym detalu. Oto wybrane dzieła z naszego studia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tattooImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-500"
            >
              <img
                src={image}
                alt={`Tattoo ${index + 1}`}
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-white text-lg tracking-widest">DZIEŁO #{index + 1}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LegacySection() {
  return (
    <section id="legacy" className="relative min-h-screen flex items-center py-32 px-6 md:px-12 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-800/30 to-black"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="text-xs tracking-[0.3em] text-gray-500 mb-4">Nasze dziedzictwo</div>
          <div className="w-16 h-px bg-white/30 mb-8 mx-auto"></div>
          <h2 className="gothic-title text-5xl md:text-7xl mb-8">Filozofia</h2>
        </div>

        <div className="backdrop-blur-md bg-black/40 border border-white/10 p-12">
          <p className="text-xl md:text-2xl leading-relaxed font-light text-gray-300 mb-6">
            Mizerykordia to coś więcej niż atrament na skórze — to prawdziwe przeżycie.
          </p>

          <p className="text-lg leading-relaxed text-gray-400">
            Tworzymy symbole przemiany, oddania i tożsamości z precyzją i pasją.
            Każde dzieło niesie ze sobą ciężar znaczenia, piękno mroku oraz blask odkupienia.
          </p>

          <div className="mt-12 flex flex-col md:flex-row gap-8 text-sm">
            {[
              { title: 'MISTRZOSTWO RZEMIOSŁA', desc: 'Lata doskonalonej techniki' },
              { title: 'MISTRZOSTWO ARTYSTYCZNE', desc: 'Gotycka estetyka w nowej odsłonie' },
              { title: 'SANKTUARIUM', desc: 'Miejsce, w którym rodzi się przemiana' },
            ].map(({ title, desc }) => (
              <div key={title} className="flex-1">
                <div className="tracking-widest mb-2 text-white">{title}</div>
                <div className="text-gray-500">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BookSection() {
  return (
    <section id="book" className="relative min-h-screen flex items-center py-32 px-6 md:px-12">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/50 to-black"></div>

      <div className="max-w-2xl mx-auto relative z-10 text-center">
        <div className="mb-12">
          <svg className="w-24 h-24 mx-auto mb-8 opacity-60" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="white" strokeWidth="0.5" />
            <path d="M50 20 L50 80 M20 50 L80 50" stroke="white" strokeWidth="0.5" />
          </svg>
        </div>

        <h2 className="gothic-title text-5xl md:text-7xl mb-8">Rozpocznij swoją podróż z mistrzami tatuażu</h2>

        <p className="text-xl text-gray-400 mb-12 leading-relaxed">
          Wejdź w cień i wyjdź przemieniony. Umów się na konsultację z naszymi mistrzowskimi artystami.
        </p>

        <div className="space-y-4 mb-12">
          <input
            name="name"
            type="text"
            placeholder="IMIĘ I NAZWISKO"
            required
            className="w-full bg-transparent border border-white/20 px-6 py-4 text-sm tracking-widest focus:ring-1 focus:ring-white focus:outline-none transition-colors"
          />
          <input
            name="email"
            type="email"
            placeholder="ADRES E-MAIL"
            required
            className="w-full bg-transparent border border-white/20 px-6 py-4 text-sm tracking-widest focus:ring-1 focus:ring-white focus:outline-none transition-colors"
          />
          <textarea
            name="message"
            placeholder="OPISZ SWOJĄ WIZJĘ"
            rows={4}
            className="w-full bg-transparent border border-white/20 px-6 py-4 text-sm tracking-widest focus:ring-1 focus:ring-white focus:outline-none transition-colors resize-none"
          ></textarea>
        </div>

        <button className="w-full md:w-auto border border-white/40 px-16 py-5 hover:bg-white hover:text-black transition-all duration-300 tracking-widest text-sm backdrop-blur-sm">
          WYŚLIJ
        </button>

        <div className="mt-16 text-xs tracking-widest text-gray-600">
          <p>GODZINY OTWARCIA: TYLKO PO UMÓWIENIU</p>
          <p className="mt-2">LOKALIZACJA - Kasprowicza 15/c, 58-500 Jelenia Góra</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6 text-center">
      <div className="gothic-title text-2xl mb-4 tracking-widest">MIZERYKORDIA TATTOO</div>
      <div className="text-xs tracking-widest text-gray-600 mb-6">ART BORN FROM DARKNESS</div>
      <div className="text-xs text-gray-700">© 2025 Mizerykordia Tattoo. Wszelkie prawa zastrzeżone.</div>
    </footer>
  );
}

export default App;