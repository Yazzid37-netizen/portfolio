import { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import logo from '../assets/logo porto.png';
import GlassSurface from './GlassSurface';
import './Navbar.css';

const navItems = [
  { id: 'home', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'contact', key: 'contact' },
];

const Navbar = ({ onNavClick, theme, onThemeToggle, copy }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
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
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${theme === 'dark' ? 'navbar--dark' : ''}`}
      role="navigation"
      aria-label={copy.mainNav}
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
          <a
            className="navbar__brand"
            href="#home"
            onClick={(e) => handleClick(e, 'home')}
            aria-label={copy.brandHome}
          >
            <img className="navbar__brand-logo" src={logo} alt="" />
            <span className="navbar__logo">Yazid.dev</span>
          </a>
          <div className="navbar__actions">
            <ul className="navbar__links" role="menubar">
              {navItems.map(({ id, key }) => (
                <li key={id} role="none">
                  <a
                    href={`#${id}`}
                    role="menuitem"
                    className="navbar__link cursor-target"
                    onClick={(e) => handleClick(e, id)}
                    aria-label={`${copy.goTo} ${copy[key]} section`}
                    data-cursor-label={copy[key].toUpperCase()}
                  >
                    {copy[key]}
                  </a>
                </li>
              ))}
            </ul>
            <button
              className="navbar__theme-toggle cursor-target"
              type="button"
              onClick={onThemeToggle}
              aria-label={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
              title={theme === 'dark' ? copy.switchToLight : copy.switchToDark}
            >
              {theme === 'dark'
                ? <Sun size={20} aria-hidden="true" />
                : <Moon size={20} aria-hidden="true" />}
            </button>
            <a
              className="navbar__hire cursor-target"
              href="#contact"
              onClick={(e) => handleClick(e, 'contact')}
              data-cursor-label={copy.hire.toUpperCase()}
            >
              {copy.hire}
            </a>
          </div>
        </div>
      </GlassSurface>
    </nav>
  );
};

export default Navbar;