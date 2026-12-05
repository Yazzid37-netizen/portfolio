import { useState, useEffect, useRef } from 'react';
import GlassSurface from './GlassSurface';
import './Navbar.css';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [darkBackground, setDarkBackground] = useState(false);
  const navbarRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const navbar = navbarRef.current;
      if (!navbar) return;

      const navbarCenter = navbar.getBoundingClientRect().top + navbar.offsetHeight / 2;
      const darkSections = document.querySelectorAll(
        '.about-section, .skills-section, .projects-section, .contact-section, .site-footer'
      );
      const overDarkSection = Array.from(darkSections).some((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= navbarCenter && bounds.bottom >= navbarCenter;
      });

      setDarkBackground(overDarkSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleClick = (e, targetId) => {
    e.preventDefault();
    onNavClick?.(e, targetId);
  };

  return (
    <nav
      ref={navbarRef}
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${darkBackground ? 'navbar--dark' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <GlassSurface
        width="100%"
        height={56}
        borderRadius={12}
        borderWidth={0.05}
        brightness={100}
        opacity={0.15}
        blur={18}
        backgroundOpacity={0.08}
        saturation={1}
        displace={0.5}
        className="navbar__glass"
        style={{ width: '100%', height: '100%' }}
      >
        <div className="navbar__content">
          <div className="navbar__brand" aria-label="Home">
            <span className="navbar__logo">Yazid</span>
          </div>
          <ul className="navbar__links" role="menubar">
            {navItems.map(({ id, label }) => (
              <li key={id} role="none">
                <a
                  href={`#${id}`}
                  role="menuitem"
                  className="navbar__link cursor-target"
                  onClick={(e) => handleClick(e, id)}
                  aria-label={`Go to ${label} section`}
                  data-cursor-label={label.toUpperCase()}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </GlassSurface>
    </nav>
  );
};

export default Navbar;