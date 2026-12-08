import "./App.css";
import heroImage from "./assets/yazid-laptop-no-background.png";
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
import phpLogo from "./assets/php.png";
import phpMyAdminLogo from "./assets/phpmyadmin.png";
import laragonLogo from "./assets/laragon.png";
import fotoyuImage from "./assets/digidaw.jpg";
import pawiroImage from "./assets/logopcer.jpg";
import lakuPandaiImage from "./assets/lakupandai.png";
import instagramLogo from "./assets/instagram (1).png";
import linkedinLogo from "./assets/linkedin.png";
import Lanyard from "./components/Lanyard";
import DecryptedText from "./components/DecryptedText";
import TextType from "./components/TextType";
import Navbar from "./components/Navbar";
import Crosshair from "./components/Crosshair";
import LogoLoop from "./components/LogoLoop";
import ScrollStack, { ScrollStackItem } from "./components/ScrollStack";
import { ArrowUpRight, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
  { name: "Laragon", image: laragonLogo },
];

const logoLoopItems = skillLogos.map(({ name, image }) => ({
  src: image,
  alt: name,
  title: name,
}));

const projects = [
  {
    name: "Pawiro camera & equipments rental",
    image: pawiroImage,
    imageAlt: "Pawiro camera and equipment rental logo",
    date: "01 / 2026",
    role: "Fullstack Developer",
    description:
      "A Laravel & Tailwind web platform for camera rental, featuring real-time calendar booking and automated gear inventory tracking.",
  },
  {
    name: "Yazid Digidaw",
    image: fotoyuImage,
    imageAlt: "Yazid Digidaw photography service",
    role: "fotografer fotoyu",
    description:
      "Capturing every high-energy moment of runners across Yogyakarta—from the starting line to the finish line celebration with fast, sharp, and professional event photography.",
  },
  {
    name: "LakuPandai BPD SMKN 1 Bantul",
    image: lakuPandaiImage,
    imageAlt: "LakuPandai banking website",
    role: "IT Support",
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

const educationHistory = [
  {
    year: "2022",
    date: "2022 - 2025",
    title: "SMK Negeri 1 Bantul",
    description: "Software Engineering",
  },
  {
    year: "2025",
    date: "2025 - Present",
    title: "Higher Education",
    description: "Continuing my studies and building real-world digital products",
  },
  {
    year: "2027",
    date: "2027",
    title: "Future Milestone",
    description: "Ready to grow, collaborate, and create meaningful experiences",
  },
];

function App() {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light"
  ));
  const educationRef = useRef(null);

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", theme);
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    const elements = [...document.querySelectorAll(".scroll-reveal")];
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = educationRef.current;
    if (!section) return;

    let frame = 0;
    const cards = [...section.querySelectorAll(".education-card")];

    const updateTimeline = () => {
      const rect = section.getBoundingClientRect();
      const viewportMark = window.innerHeight * 0.72;
      const progress = (viewportMark - rect.top) / rect.height;
      section.style.setProperty("--timeline-progress", String(Math.max(0, Math.min(1, progress))));

      cards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        if (cardRect.top < viewportMark && cardRect.bottom > 0) {
          card.classList.add("education-card--active");
        }
      });
      frame = 0;
    };

    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateTimeline);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("education-card--visible");
      });
    }, { threshold: 0.25 });

    cards.forEach((card) => observer.observe(card));
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    updateTimeline();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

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
    <div className={`portfolio portfolio--${theme}`}>
      <Crosshair targetSelector="*" blendMode="difference" hideCursor />

      {/* Navbar */}
      <Navbar
        onNavClick={handleNavClick}
        theme={theme}
        onThemeToggle={() => setTheme((currentTheme) => (
          currentTheme === "light" ? "dark" : "light"
        ))}
      />
      {/* Hero Section */}
      <section className="hero" id="home">

        {/* Background Typography (Marquee Bergerak) */}
        <div className="background-text" aria-hidden="true">
          <div className="marquee-track">
            <span className="outline-text">YAZID ILMANY • </span>
            <span className="outline-text">YAZID ILMANY • </span>
          </div>
          <div className="marquee-track marquee-track--reverse">
            <span className="outline-text">YAZID ILMANY • </span>
            <span className="outline-text">YAZID ILMANY • </span>
          </div>
          <div className="marquee-track">
            <span className="outline-text">YAZID ILMANY • </span>
            <span className="outline-text">YAZID ILMANY • </span>
          </div>
        </div>

        <img
          className="character-image"
          src={heroImage}
          alt="Yazid holding a laptop"
        />

      </section>

      <section className="about-section" id="about">
        <div className="about-copy scroll-reveal">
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

        <div className="about-lanyard scroll-reveal scroll-reveal--delay-1" aria-label="Kartu identitas Yazid">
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
        <div className="skills-overview scroll-reveal">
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

        <article className="skills-card scroll-reveal scroll-reveal--delay-1">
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

      <div className="skills-divider scroll-reveal" aria-label="Skills logo loop">
        <LogoLoop
          logos={logoLoopItems}
          speed={55}
          direction="left"
          logoHeight={42}
          gap={44}
          pauseOnHover
          scaleOnHover
          fadeOut
          fadeOutWidth={0.12}
          labels="below"
          ariaLabel="Technology and tools"
        />
      </div>

      <section className="projects-section" id="projects" aria-label="Projects">
        <ScrollStack
          className="projects-stack"
          itemDistance={18}
          itemStackDistance={28}
          stackPosition="10%"
          itemScale={0.04}
          baseScale={0.96}
          dimAmount={0.14}
          holdDistance={240}
          useWindowScroll
        >
          {projects.map(({ name, image, imageAlt, date, role, description }) => (
            <ScrollStackItem
              itemClassName="project-card"
              key={name}
              style={{ height: "clamp(240px, 34vw, 270px)" }}
            >
              <div className="project-card__content scroll-reveal">
                <div className="project-card__heading">
                  <h2>{name}</h2>
                  {date && <time>{date}</time>}
                </div>
                <div className="project-card__body">
                  <div className="project-image-wrap">
                    <img src={image} alt={imageAlt} loading="lazy" />
                  </div>
                  <div className="project-card__details">
                    <p className="project-card__role">
                      <span>role</span>
                      <span aria-hidden="true">:</span>
                      <span>{role}</span>
                    </p>
                    <p className="project-card__description">{description}</p>
                  </div>
                  <div className="project-card__tech">
                    <p><span>Tech</span><span aria-hidden="true">:</span></p>
                    <img src={laravelLogo} alt="Laravel" loading="lazy" />
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy scroll-reveal">
          <p className="contact-eyebrow">LET'S CONNECT</p>
          <h2>
            <TextType
              as="span"
              className="contact-type-title"
              text={[
                "Let’s Build\nSomething Together",
                "Build Some Amazing\nExperiences!",
              ]}
              typingSpeed={65}
              deletingSpeed={35}
              pauseDuration={1800}
              startOnVisible
              cursorStyle="bar"
              cursorColor="currentColor"
            />
          </h2>
          <p className="contact-description">
            Have an idea or something you’d like to discuss? Get in touch and
            tell me about it. I’d love to hear from you.
          </p>
          <a
            className="contact-cta cursor-target"
            href="mailto:yazidilmany37@gmail.com"
            data-cursor-label="CONTACT"
          >
            Let’s work together <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a
            className="contact-email cursor-target"
            href="mailto:yazidilmany37@gmail.com"
            data-cursor-label="EMAIL"
          >
            <span className="contact-email-icon"><Mail size={21} aria-hidden="true" /></span>
            <span>
              <span className="contact-email-label">EMAIL ME AT</span>
              <span className="contact-email-address">yazidilmany37@gmail.com</span>
            </span>
          </a>
          <div className="contact-socials" aria-label="Social media">
            {socialLinks.map(({ name, url, image }) => (
              <a
                className="contact-social-link cursor-target"
                href={url}
                key={name}
                target="_blank"
                rel="noreferrer"
                aria-label={`Visit Yazid on ${name} (opens in a new tab)`}
                title={name}
                data-cursor-label={name.toUpperCase()}
              >
                <img src={image} alt="" />
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form scroll-reveal scroll-reveal--delay-1" onSubmit={handleContactSubmit}>
          <label htmlFor="contact-name">Your Name</label>
          <input
            className="cursor-target"
            id="contact-name"
            name="name"
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
            required
            data-cursor-label="NAME"
          />

          <label htmlFor="contact-email">Your E-mail</label>
          <input
            className="cursor-target"
            id="contact-email"
            name="email"
            type="email"
            placeholder="Enter your e-mail"
            autoComplete="email"
            required
            data-cursor-label="EMAIL"
          />

          <label htmlFor="contact-message">Your Message</label>
          <textarea
            className="cursor-target"
            id="contact-message"
            name="message"
            placeholder="Write your message here..."
            required
            data-cursor-label="MESSAGE"
          />

          <button
            type="submit"
            className="contact-submit cursor-target"
            data-cursor-label="SEND"
          >
            Send Message <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-intro scroll-reveal">
            <h2>What are you waiting for?</h2>
            <p>
              Let’s connect and collaborate to turn your ideas into functional
              digital experiences. Feel free to reach out for projects,
              opportunities, or just a quick chat.
            </p>
            <div className="footer-socials" aria-label="Social media">
              {socialLinks.map(({ name, url, image }) => (
                <a
                  className="footer-social-link cursor-target"
                  href={url}
                  key={name}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit Yazid on ${name} (opens in a new tab)`}
                  title={name}
                  data-cursor-label={name.toUpperCase()}
                >
                  <img src={image} alt="" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-navigation scroll-reveal scroll-reveal--delay-1" aria-label="Footer navigation">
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
                className="cursor-target"
                onClick={(e) => handleNavClick(e, targetId)}
                data-cursor-label={label.toUpperCase()}
              >
                {label}
              </a>
            ))}
          </nav>

          <address className="footer-details scroll-reveal scroll-reveal--delay-2">
            <p>
              <span>E-mail</span>
              <a
                className="cursor-target"
                href="mailto:yazidilmany37@gmail.com"
                data-cursor-label="EMAIL"
              >
                yazidilmany37@gmail.com
              </a>
            </p>
            <p>
              <span>Location</span>
              <span>Bantul, D.I Yogyakarta<br />Indonesia</span>
            </p>
          </address>
        </div>

        <p className="footer-copyright scroll-reveal">
          ©{new Date().getFullYear()} Yazid - Portofolio All Rights Reserved
        </p>
      </footer>

    </div>
  );
}

export default App;