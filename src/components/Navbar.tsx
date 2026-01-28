import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import BurgerMenu from './BurgerMenu';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close menu on route change
    setIsMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass-panel py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2">
            <div className="relative w-10 h-10">
              {/* Logo mark */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <path
                  d="M50 10 L90 90 L10 90 Z"
                  fill="none"
                  stroke="hsl(156, 100%, 50%)"
                  strokeWidth="3"
                  className="group-hover:drop-shadow-[0_0_10px_hsl(156,100%,50%)] transition-all"
                />
                <path
                  d="M50 30 L70 70 L30 70 Z"
                  fill="hsl(156, 100%, 50%)"
                  fillOpacity="0.3"
                />
              </svg>
            </div>
            <div className="font-display font-bold text-lg tracking-wider">
              <span className="text-foreground">PEAK</span>
              <span className="text-primary">FLOW</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <NavLink to="/" current={location.pathname}>Home</NavLink>
            <NavLink to="/about" current={location.pathname}>About</NavLink>
            <NavLink to="/services" current={location.pathname}>Services</NavLink>
            <NavLink to="/work" current={location.pathname}>Work</NavLink>
            <NavLink to="/testimonials" current={location.pathname}>Testimonials</NavLink>
            <NavLink to="/contact" current={location.pathname}>Contact</NavLink>
          </div>

          {/* CTA Button - Desktop */}
          <Link
            to="/contact"
            className="hidden lg:block btn-magnetic text-sm"
          >
            Get Started
          </Link>

          {/* Burger Menu Button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 group"
            aria-label="Open menu"
          >
            <span className="w-6 h-0.5 bg-foreground group-hover:bg-primary transition-colors" />
            <span className="w-4 h-0.5 bg-foreground group-hover:bg-primary transition-colors ml-auto" />
            <span className="w-6 h-0.5 bg-foreground group-hover:bg-primary transition-colors" />
          </button>
        </div>
      </nav>

      {/* Mobile/Tablet Menu */}
      <BurgerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}

function NavLink({ to, current, children }: { to: string; current: string; children: React.ReactNode }) {
  const isActive = current === to;
  
  return (
    <Link
      to={to}
      className={`relative font-body text-sm tracking-wider uppercase transition-colors ${
        isActive ? 'text-primary' : 'text-foreground hover:text-primary'
      }`}
    >
      {children}
      <span
        className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
          isActive ? 'w-full' : 'w-0'
        }`}
      />
    </Link>
  );
}
