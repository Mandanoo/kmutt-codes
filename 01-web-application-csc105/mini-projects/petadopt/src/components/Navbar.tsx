import { useEffect, useState } from 'react';
import Button from './Button';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Adopt Pets', id: 'pets' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sectionIds = ['home', 'about', 'pets', 'contact'];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let index = sectionIds.length - 1; index >= 0; index -= 1) {
        const section = document.getElementById(sectionIds[index]);

        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionIds[index]);
          return;
        }
      }

      setActiveSection('home');
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/40 bg-white/80 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <div>
          <button
            type="button"
            className="cursor-pointer text-xl font-extrabold tracking-tight text-orange-500"
            onClick={() => scrollTo('home')}
          >
            PetAdopt
          </button>
        </div>

        <nav className="hidden flex-1 justify-center md:flex">
          <ul className="flex items-center gap-8 text-sm font-medium text-gray-600">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`relative cursor-pointer pb-1 transition hover:text-orange-500 ${
                    activeSection === link.id ? 'text-orange-500' : ''
                  }`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollTo(link.id);
                  }}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-orange-500 transition-all ${
                      activeSection === link.id ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex justify-end">
          <Button onClick={() => scrollTo('pets')}>Adopt Now</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
