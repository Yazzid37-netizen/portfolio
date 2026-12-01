import "./App.css";
import heroImage from "./assets/image-removebg-preview (1).png";
import lanyardFront from "./assets/lanyardfront.png";
import lanyardBack from "./assets/lanyardback.png";
import htmlLogo from "./assets/html-5.png";
import laravelLogo from "./assets/laravel.png";
import figmaLogo from "./assets/figma.png";
import cssLogo from "./assets/css-3.png";
import tailwindLogo from "./assets/tailwind-css-logo-png-svg.webp";
import gitLogo from "./assets/git.png";
import javascriptLogo from "./assets/js.png";
import mysqlLogo from "./assets/mysql.png";
import githubLogo from "./assets/github.png";
import phpLogo from "./assets/php.jpg";
import phpMyAdminLogo from "./assets/phpmyadmin.png";
import fotoyuImage from "./assets/digidaw.jpg";
import pawiroImage from "./assets/logopcer.jpg";
import lakuPandaiImage from "./assets/lakupandai.png";
import instagramLogo from "./assets/instagram (1).png";
import linkedinLogo from "./assets/linkedin.png";
import Lanyard from "./components/Lanyard";
import DecryptedText from "./components/DecryptedText";
import { ArrowUpRight, Mail } from "lucide-react";

const skillLogos = [
  { name: "HTML5", image: htmlLogo },
  { name: "Laravel", image: laravelLogo },
  { name: "Figma", image: figmaLogo },
  { name: "CSS3", image: cssLogo },
  { name: "Tailwind CSS", image: tailwindLogo },
  { name: "Git", image: gitLogo },
  { name: "JavaScript", image: javascriptLogo },
  { name: "MySQL", image: mysqlLogo },
  { name: "GitHub", image: githubLogo },
  { name: "PHP", image: phpLogo },
  { name: "phpMyAdmin", image: phpMyAdminLogo },
];

const projects = [
  {
    name: "FOTOYU",
    image: fotoyuImage,
    imageAlt: "FOTOYU photography service",
    description:
      "Capturing every high-energy moment of runners across Yogyakarta—from the starting line to the finish line celebration with fast, sharp, and professional event photography.",
  },
  {
    name: "Pawiro camera & equipments rental",
    image: pawiroImage,
    imageAlt: "Pawiro camera and equipment rental logo",
    description:
      "A Laravel & Tailwind web platform for camera rental, featuring real-time calendar booking and automated gear inventory tracking.",
  },
  {
    name: "LakuPandai BPD SMKN 1 Bantul",
    image: lakuPandaiImage,
    imageAlt: "LakuPandai banking website",
    description:
      "Digital banking agency concept for SMKN 1 Bantul & Bank BPD. Designed with end-to-end Figma workflows, detailed PRDs, and a student-centered UI.",
  },
];

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/f4ke_zay/",
    image: instagramLogo,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/yazid-ilmany-a05a7544a/",
    image: linkedinLogo,
  },
  {
    name: "GitHub",
    url: "https://github.com/Yazzid37-netizen",
    image: githubLogo,
  },
];

function App() {
  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");
    const subject = `Portfolio contact from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

    window.location.href = `mailto:yazidilmany37@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="portfolio">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">Yazid</div>
        <ul className="nav-links">
          <li><a href="#about" onClick={(e) => handleNavClick(e, "about")}>about</a></li>
          <li><a href="#skills" onClick={(e) => handleNavClick(e, "skills")}>skills</a></li>
          <li><a href="#projects" onClick={(e) => handleNavClick(e, "projects")}>projects</a></li>
          <li><a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        {/* Background Typography (Marquee Bergerak) */}
        <div className="background-text">
          <div className="marquee-track">
            <span className="outline-text">I'M YAZID • WELCOME • </span>
            <span className="outline-text">I'M YAZID • WELCOME • </span>
          </div>
        </div>

        <img className="character-image" src={heroImage} alt="Yazid" />

      </section>

      <section className="about-section" id="about">
        <div className="about-copy">
          <p className="about-eyebrow">WHO AM I?</p>
          <h1>
            I’M
            <br />
            <strong>
              <DecryptedText
                text="YAZID ILMANY"
                animateOn="inViewHover"
                sequential
                speed={40}
                hoverRadius={70}
                scrambleColor="#2bb673"
              />
            </strong>
          </h1>
          <p>
            I’m a junior web developer and Software Engineering student. I
            build web applications by combining system design with clean,
            well-structured backend logic.
          </p>
          <p>
            I’m passionate about creating scalable solutions and clean,
            user-friendly interfaces using technologies such as Laravel and
            PHP.
          </p>
        </div>

        <div className="about-lanyard" aria-label="Kartu identitas Yazid">
          <Lanyard
            frontImage={lanyardFront}
            backImage={lanyardBack}
            imageFit="contain"
            cardColor="#ffffff"
            strapColor="#181818"
            size={0.72}
            strapLength={0.48}
          />
        </div>
      </section>

      <section className="skills-section" id="skills">
        <div className="skills-overview">
          <div className="skills-intro">
            <h2>What Can I Do?</h2>
            <p>
              I combine UI design precision with clean backend logic to build
              functional web applications, structure databases, and transform
              ideas into intuitive digital solutions.
            </p>
          </div>

          <div className="skills-logos" aria-label="Technologies and tools">
            {skillLogos.map(({ name, image }) => (
              <div className="skill-logo" key={name}>
                <img src={image} alt={name} />
              </div>
            ))}
          </div>
        </div>

        <article className="skills-card">
          <h3>Web Development<br />&amp; System Design</h3>
          <p>
            Building responsive, end-to-end web applications—from wireframing
            in Figma to developing robust PHP/Laravel backends and clean
            frontend interfaces.
          </p>
          <ul className="skill-tags" aria-label="Related skills">
            <li>laravel</li>
            <li>php</li>
            <li>mysql</li>
            <li>Tailwind CSS</li>
            <li>figma</li>
          </ul>
        </article>
      </section>

      <section className="projects-section" id="projects" aria-label="Projects">
        <div className="projects-grid">
          {projects.map(({ name, image, imageAlt, description }, index) => (
            <article
              className="project-card"
              key={name}
              style={{ "--project-index": index }}
            >
              <h2>{name}</h2>
              <div className="project-image-wrap">
                <img src={image} alt={imageAlt} loading="lazy" />
              </div>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="contact-eyebrow">LET'S CONNECT</p>
          <h2>Let’s Build<br />Something Together</h2>
          <p className="contact-description">
            Have an idea or something you’d like to discuss? Get in touch and
            tell me about it. I’d love to hear from you.
          </p>
          <a className="contact-cta" href="mailto:yazidilmany37@gmail.com">
            Let’s work together <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a className="contact-email" href="mailto:yazidilmany37@gmail.com">
            <span className="contact-email-icon"><Mail size={21} aria-hidden="true" /></span>
            <span>
              <span className="contact-email-label">EMAIL ME AT</span>
              <span className="contact-email-address">yazidilmany37@gmail.com</span>
            </span>
          </a>
          <div className="contact-socials" aria-label="Social media">
            {socialLinks.map(({ name, url, image }) => (
              <a
                className="contact-social-link"
                href={url}
                key={name}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit Yazid on ${name} (opens in a new tab)`}
                title={name}
              >
                <img src={image} alt="" />
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleContactSubmit}>
          <label htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
            required
          />

          <label htmlFor="contact-email">Your E-mail</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="Enter your e-mail"
            autoComplete="email"
            required
          />

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Write your message here..."
            required
          />

          <button type="submit" className="contact-submit">
            Send Message <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-intro">
            <h2>What are you waiting for?</h2>
            <p>
              Let’s connect and collaborate to turn your ideas into functional
              digital experiences. Feel free to reach out for projects,
              opportunities, or just a quick chat.
            </p>
            <div className="footer-socials" aria-label="Social media">
              {socialLinks.map(({ name, url, image }) => (
                <a
                  className="footer-social-link"
                  href={url}
                  key={name}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit Yazid on ${name} (opens in a new tab)`}
                  title={name}
                >
                  <img src={image} alt="" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            {[
              ["Home", "home"],
              ["About me", "about"],
              ["Tools", "skills"],
              ["Projects", "projects"],
              ["Contact", "contact"],
            ].map(([label, targetId]) => (
              <a
                href={`#${targetId}`}
                key={targetId}
                onClick={(e) => handleNavClick(e, targetId)}
              >
                {label}
              </a>
            ))}
          </nav>

          <address className="footer-details">
            <p>
              <span>E-mail</span>
              <a href="mailto:yazidilmany37@gmail.com">
                yazidilmany37@gmail.com
              </a>
            </p>
            <p>
              <span>Location</span>
              <span>Bantul, D.I Yogyakarta<br />Indonesia</span>
            </p>
          </address>
        </div>

        <p className="footer-copyright">
          ©{new Date().getFullYear()} Yazid - Portofolio All Rights Reserved
        </p>
      </footer>

    </div>
  );
}

export default App;