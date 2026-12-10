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
import reactLogo from "./assets/react logo.png";
import viteLogo from "./assets/vite logo.png";
import vercelLogo from "./assets/Vercel-Logo.png";
import fotoyuImage from "./assets/digidaw.jpg";
import pawiroImage from "./assets/logopcer.jpg";
import lakuPandaiImage from "./assets/lakupandai.png";
import freeCodeCertificate from "./assets/freecode certificate.jpeg";
import uinicCertificate from "./assets/doa_ibu_sertifikat_uinic8.jpg";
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
  { name: "React", image: reactLogo },
  { name: "Vite", image: viteLogo },
  { name: "Vercel", image: vercelLogo },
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
    technologies: ["Laravel", "Tailwind CSS"],
  },
  {
    name: "Yazid Digidaw",
    image: fotoyuImage,
    imageAlt: "Yazid Digidaw photography service",
    technologies: ["Photography", "Event Coverage"],
  },
  {
    name: "LakuPandai BPD SMKN 1 Bantul",
    image: lakuPandaiImage,
    imageAlt: "LakuPandai banking website",
    technologies: ["Figma", "UI/UX Design"],
  },
];

const certificates = [
  {
    name: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp × Microsoft",
    image: freeCodeCertificate,
  },
  {
    name: "Web Development Competition UINIC 8.0",
    issuer: "HMPS Informatika · UIN Sunan Kalijaga",
    image: uinicCertificate,
  },
];

const translations = {
  en: {
    nav: {
      mainNav: "Main navigation",
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      goTo: "Go to",
      hire: "Hire Me",
      brandHome: "Yazid.dev home",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
      visitSocial: "Visit Yazid on",
      opensNewTab: "opens in a new tab",
    },
    language: {
      button: "ID",
      label: "Switch language to Indonesian",
    },
    about: {
      eyebrow: "WHO AM I?",
      pronoun: "I’M",
      first:
        "I'm a junior web developer and Software Engineering student who enjoys turning complex ideas into functional, reliable web applications. I focus on combining thoughtful system design with clean, well-structured backend logic so every project runs smoothly under the hood.",
      secondBefore: "My main stack revolves around ",
      stack: "Laravel and PHP",
      secondAfter:
        ", where I build scalable solutions paired with clean, user-friendly interfaces. Whether working independently or collaborating in a team, I always prioritize maintainable code, database efficiency, and continuous learning.",
      thirdBefore:
        "Currently, I am sharpening my skills in full-stack development and actively looking for ",
      opportunities:
        "internship opportunities, freelance projects, or collaborative work",
      thirdAfter:
        " where I can contribute and grow as an engineer.",
      lanyard: "Yazid's ID card",
    },
    hero: {
      imageAlt: "Yazid holding a laptop",
    },
    skills: {
      title: "What Can I Do?",
      intro:
        "I combine UI design precision with clean backend logic to build functional web applications, structure databases, and transform ideas into intuitive digital solutions.",
      cardTitle: "Web Development",
      cardSubtitle: "& System Design",
      cardDescription:
        "Building responsive, end-to-end web applications—from wireframing in Figma to developing robust PHP/Laravel backends and clean frontend interfaces.",
      related: "Related skills",
      logos: "Technologies and tools",
    },
    projects: {
      aria: "Projects",
      roles: ["Fullstack Developer", "Photographer", "IT Support"],
      imageAlts: [
        "Pawiro camera and equipment rental logo",
        "Yazid Digidaw photography service",
        "LakuPandai banking website",
      ],
      descriptions: [
        "A Laravel & Tailwind web platform for camera rental, featuring real-time calendar booking and automated gear inventory tracking.",
        "Capturing every high-energy moment of runners across Yogyakarta—from the starting line to the finish line celebration with fast, sharp, and professional event photography.",
        "Digital banking agency concept for SMKN 1 Bantul & Bank BPD. Designed with end-to-end Figma workflows, detailed PRDs, and a student-centered UI.",
      ],
      tech: "Tech",
      technologyList: "Technologies for",
    },
    certificates: {
      eyebrow: "CERTIFICATES",
      title: "Credentials I’ve Earned",
      dates: ["January 10, 2026", "2026"],
      tags: [
        ["C#", "Developer Certification"],
        ["Web Development", "Competition Participant"],
      ],
      imageAlts: [
        "Foundational C# with Microsoft certificate awarded to Yazid Ilmany",
        "UINIC 8.0 Web Development Competition participant certificate",
      ],
      categories: "Categories for",
    },
    contact: {
      eyebrow: "LET'S CONNECT",
      headings: [
        "Let’s Build\nSomething Together",
        "Build Some Amazing\nExperiences!",
      ],
      description:
        "Have an idea or something you’d like to discuss? Get in touch and tell me about it. I’d love to hear from you.",
      cta: "Let’s work together",
      emailLabel: "EMAIL ME AT",
      name: "Your Name",
      namePlaceholder: "Enter your name",
      email: "Your E-mail",
      emailPlaceholder: "Enter your e-mail",
      message: "Your Message",
      messagePlaceholder: "Write your message here...",
      submit: "Send Message",
      emailSubject: "Portfolio contact from",
      social: "Social media",
    },
    footer: {
      title: "What are you waiting for?",
      description:
        "Let’s connect and collaborate to turn your ideas into functional digital experiences. Feel free to reach out for projects, opportunities, or just a quick chat.",
      navigation: "Footer navigation",
      links: [
        ["Home", "home"],
        ["About me", "about"],
        ["Tools", "skills"],
        ["Projects", "projects"],
        ["Contact", "contact"],
      ],
      email: "E-mail",
      location: "Location",
      copyright: (year) => `©${year} Yazid.dev | portfolio. All rights reserved.`,
    },
  },
  id: {
    nav: {
      mainNav: "Navigasi utama",
      home: "Beranda",
      about: "Tentang",
      skills: "Keahlian",
      projects: "Proyek",
      contact: "Kontak",
      goTo: "Ke bagian",
      hire: "Hubungi Saya",
      brandHome: "Beranda Yazid.dev",
      switchToLight: "Ganti ke mode terang",
      switchToDark: "Ganti ke mode gelap",
      visitSocial: "Kunjungi Yazid di",
      opensNewTab: "terbuka di tab baru",
    },
    language: {
      button: "EN",
      label: "Ganti bahasa ke Inggris",
    },
    about: {
      eyebrow: "TENTANG SAYA",
      pronoun: "SAYA",
      first:
        "Saya adalah web developer junior dan mahasiswa Rekayasa Perangkat Lunak yang senang mengubah ide-ide kompleks menjadi aplikasi web yang fungsional dan andal. Saya berfokus memadukan perancangan sistem yang matang dengan logika backend yang rapi dan terstruktur, agar setiap proyek berjalan lancar di balik layar.",
      secondBefore: "Teknologi utama saya adalah ",
      stack: "Laravel dan PHP",
      secondAfter:
        ", yang saya gunakan untuk membangun solusi skalabel dengan antarmuka yang bersih dan mudah digunakan. Baik bekerja mandiri maupun berkolaborasi dalam tim, saya selalu mengutamakan kode yang mudah dipelihara, efisiensi database, serta proses belajar berkelanjutan.",
      thirdBefore:
        "Saat ini, saya sedang mengasah kemampuan full-stack development dan aktif mencari ",
      opportunities: "kesempatan magang, proyek freelance, atau kolaborasi",
      thirdAfter:
        " agar dapat berkontribusi sekaligus berkembang sebagai engineer.",
      lanyard: "Kartu identitas Yazid",
    },
    hero: {
      imageAlt: "Yazid memegang laptop",
    },
    skills: {
      title: "Apa yang Bisa Saya Kerjakan?",
      intro:
        "Saya memadukan ketelitian desain UI dengan logika backend yang rapi untuk membangun aplikasi web fungsional, menyusun database, dan mengubah ide menjadi solusi digital yang intuitif.",
      cardTitle: "Pengembangan Web",
      cardSubtitle: "& Desain Sistem",
      cardDescription:
        "Membangun aplikasi web responsif secara menyeluruh—mulai dari wireframe di Figma hingga mengembangkan backend PHP/Laravel yang andal dan antarmuka frontend yang rapi.",
      related: "Keahlian terkait",
      logos: "Teknologi dan alat",
    },
    projects: {
      aria: "Proyek",
      roles: ["Pengembang Full-stack", "Fotografer", "Dukungan IT"],
      imageAlts: [
        "Logo penyewaan kamera dan peralatan Pawiro",
        "Layanan fotografi Yazid Digidaw",
        "Situs web LakuPandai perbankan",
      ],
      descriptions: [
        "Platform penyewaan kamera berbasis Laravel dan Tailwind, dilengkapi pemesanan kalender real-time dan pelacakan inventaris peralatan otomatis.",
        "Mengabadikan momen penuh semangat para pelari di Yogyakarta—dari garis start hingga perayaan garis finis melalui fotografi acara yang cepat, tajam, dan profesional.",
        "Konsep agen perbankan digital untuk SMKN 1 Bantul dan Bank BPD. Dirancang melalui alur kerja Figma menyeluruh, PRD terperinci, serta UI yang berpusat pada siswa.",
      ],
      tech: "Teknologi",
      technologyList: "Teknologi untuk",
    },
    certificates: {
      eyebrow: "SERTIFIKAT",
      title: "Sertifikat yang Saya Raih",
      dates: ["10 Januari 2026", "2026"],
      tags: [
        ["C#", "Sertifikasi Developer"],
        ["Pengembangan Web", "Peserta Kompetisi"],
      ],
      imageAlts: [
        "Sertifikat Foundational C# with Microsoft atas nama Yazid Ilmany",
        "Sertifikat peserta Kompetisi Web Development UINIC 8.0",
      ],
      categories: "Kategori untuk",
    },
    contact: {
      eyebrow: "MARI TERHUBUNG",
      headings: [
        "Mari Wujudkan\nSesuatu Bersama",
        "Ciptakan Pengalaman\nDigital yang Hebat!",
      ],
      description:
        "Punya ide atau hal yang ingin didiskusikan? Hubungi saya dan ceritakan. Saya akan senang mendengarnya.",
      cta: "Mari bekerja sama",
      emailLabel: "EMAIL SAYA",
      name: "Nama Anda",
      namePlaceholder: "Masukkan nama Anda",
      email: "Email Anda",
      emailPlaceholder: "Masukkan email Anda",
      message: "Pesan Anda",
      messagePlaceholder: "Tulis pesan Anda di sini...",
      submit: "Kirim Pesan",
      emailSubject: "Pesan portfolio dari",
      social: "Media sosial",
    },
    footer: {
      title: "Tunggu apa lagi?",
      description:
        "Mari terhubung dan berkolaborasi untuk mengubah ide Anda menjadi pengalaman digital yang fungsional. Silakan hubungi saya untuk proyek, peluang, atau sekadar berbincang.",
      navigation: "Navigasi footer",
      links: [
        ["Beranda", "home"],
        ["Tentang saya", "about"],
        ["Keahlian", "skills"],
        ["Proyek", "projects"],
        ["Kontak", "contact"],
      ],
      email: "Email",
      location: "Lokasi",
      copyright: (year) => `©${year} Yazid.dev | portfolio. Hak cipta dilindungi.`,
    },
  },
};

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
  const [language, setLanguage] = useState(() => (
    window.localStorage.getItem("portfolio-language") === "id" ? "id" : "en"
  ));
  const copy = translations[language];
  const educationRef = useRef(null);

  useEffect(() => {
    window.localStorage.setItem("portfolio-theme", theme);
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem("portfolio-language", language);
    document.documentElement.lang = language;
  }, [language]);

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
    const subject = `${copy.contact.emailSubject} ${name}`;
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
        copy={copy.nav}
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
          alt={copy.hero.imageAlt}
        />

      </section>

      <section className="about-section" id="about">
        <div className="about-copy scroll-reveal">
          <p className="about-eyebrow">{copy.about.eyebrow}</p>
          <h1>
            {copy.about.pronoun}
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
          <p>{copy.about.first}</p>
          <p>
            {copy.about.secondBefore}
            <strong>{copy.about.stack}</strong>
            {copy.about.secondAfter}
          </p>
          <p>
            {copy.about.thirdBefore}
            <strong>{copy.about.opportunities}</strong>
            {copy.about.thirdAfter}
          </p>
        </div>

        <div className="about-lanyard scroll-reveal scroll-reveal--delay-1" aria-label={copy.about.lanyard}>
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
            <h2>{copy.skills.title}</h2>
            <p>{copy.skills.intro}</p>
          </div>

          <div className="skills-logos" aria-label={copy.skills.logos}>
            {skillLogos.map(({ name, image }) => (
              <div className="skill-logo" key={name}>
                <img src={image} alt={name} />
              </div>
            ))}
          </div>
        </div>

        <article className="skills-card scroll-reveal scroll-reveal--delay-1">
          <h3>{copy.skills.cardTitle}<br />{copy.skills.cardSubtitle}</h3>
          <p>{copy.skills.cardDescription}</p>
          <ul className="skill-tags" aria-label={copy.skills.related}>
            <li>laravel</li>
            <li>php</li>
            <li>mysql</li>
            <li>Tailwind CSS</li>
            <li>figma</li>
          </ul>
        </article>
      </section>

      <div className="skills-divider scroll-reveal" aria-label={copy.skills.logos}>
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
          ariaLabel={copy.skills.logos}
        />
      </div>

      <section className="projects-section" id="projects" aria-label={copy.projects.aria}>
        <ScrollStack
          className="projects-stack"
          itemDistance={56}
          itemStackDistance={32}
          stackPosition="10%"
          itemScale={0.04}
          itemTranslateY={-8}
          baseScale={0.96}
          dimAmount={0.14}
          holdDistance={240}
          useWindowScroll
        >
          {projects.map(({ name, image, date, technologies }, index) => (
            <ScrollStackItem
              itemClassName="project-card"
              key={name}
            >
              <div className="project-card__content scroll-reveal">
                <div className="project-card__heading">
                  <h2>{name}</h2>
                  <div className="project-card__metadata">
                    <span className="project-card__role">{copy.projects.roles[index]}</span>
                    {date && <time>{date}</time>}
                  </div>
                </div>
                <div className="project-card__body">
                  <div className="project-image-wrap">
                    <img src={image} alt={copy.projects.imageAlts[index]} loading="lazy" />
                  </div>
                  <div className="project-card__details">
                    <p className="project-card__description">{copy.projects.descriptions[index]}</p>
                    <div className="project-card__tech">
                      <span className="project-card__tech-label">{copy.projects.tech}</span>
                      <ul aria-label={`${copy.projects.technologyList} ${name}`}>
                        {technologies.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>

      <section className="certificates-section" id="certifications" aria-labelledby="certifications-title">
        <div className="certificates-heading scroll-reveal">
          <div>
            <p className="certificates-eyebrow">{copy.certificates.eyebrow}</p>
            <h2 id="certifications-title">{copy.certificates.title}</h2>
          </div>
          <span className="certificates-heading-rule" aria-hidden="true" />
        </div>
        <div className="certificates-grid">
          {certificates.map(({ name, issuer, image }, index) => (
            <article
              className={`certificate-card scroll-reveal scroll-reveal--delay-${index + 1}`}
              key={name}
            >
              <div className="certificate-card__image">
                <img src={image} alt={copy.certificates.imageAlts[index]} loading="lazy" />
              </div>
              <div className="certificate-card__content">
                <p className="certificate-card__issuer">{issuer}</p>
                <h3>{name}</h3>
                <time>{copy.certificates.dates[index]}</time>
                <ul
                  className="certificate-card__tags"
                  aria-label={`${copy.certificates.categories} ${name}`}
                >
                  {copy.certificates.tags[index].map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy scroll-reveal">
          <p className="contact-eyebrow">{copy.contact.eyebrow}</p>
          <h2>
            <TextType
              as="span"
              className="contact-type-title"
              text={copy.contact.headings}
              typingSpeed={65}
              deletingSpeed={35}
              pauseDuration={1800}
              startOnVisible
              cursorStyle="bar"
              cursorColor="currentColor"
            />
          </h2>
          <p className="contact-description">
            {copy.contact.description}
          </p>
          <a
            className="contact-cta cursor-target"
            href="mailto:yazidilmany37@gmail.com"
            data-cursor-label={copy.contact.cta.toUpperCase()}
          >
            {copy.contact.cta} <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <a
            className="contact-email cursor-target"
            href="mailto:yazidilmany37@gmail.com"
            data-cursor-label="EMAIL"
          >
            <span className="contact-email-icon"><Mail size={21} aria-hidden="true" /></span>
            <span>
              <span className="contact-email-label">{copy.contact.emailLabel}</span>
              <span className="contact-email-address">yazidilmany37@gmail.com</span>
            </span>
          </a>
          <div className="contact-socials" aria-label={copy.contact.social}>
            {socialLinks.map(({ name, url, image }) => (
              <a
                className="contact-social-link cursor-target"
                href={url}
                key={name}
                target="_blank"
                rel="noreferrer"
                aria-label={`${copy.nav.visitSocial} ${name} (${copy.nav.opensNewTab})`}
                title={name}
                data-cursor-label={name.toUpperCase()}
              >
                <img src={image} alt="" />
              </a>
            ))}
          </div>
        </div>

        <form className="contact-form scroll-reveal scroll-reveal--delay-1" onSubmit={handleContactSubmit}>
          <label htmlFor="contact-name">{copy.contact.name}</label>
          <input
            className="cursor-target"
            id="contact-name"
            name="name"
            type="text"
            placeholder={copy.contact.namePlaceholder}
            autoComplete="name"
            required
            data-cursor-label={copy.contact.name.toUpperCase()}
          />

          <label htmlFor="contact-email">{copy.contact.email}</label>
          <input
            className="cursor-target"
            id="contact-email"
            name="email"
            type="email"
            placeholder={copy.contact.emailPlaceholder}
            autoComplete="email"
            required
            data-cursor-label={copy.contact.email.toUpperCase()}
          />

          <label htmlFor="contact-message">{copy.contact.message}</label>
          <textarea
            className="cursor-target"
            id="contact-message"
            name="message"
            placeholder={copy.contact.messagePlaceholder}
            required
            data-cursor-label={copy.contact.message.toUpperCase()}
          />

          <button
            type="submit"
            className="contact-submit cursor-target"
            data-cursor-label="SEND"
          >
            {copy.contact.submit} <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </form>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-intro scroll-reveal">
            <h2>{copy.footer.title}</h2>
            <p>{copy.footer.description}</p>
            <div className="footer-socials" aria-label={copy.contact.social}>
              {socialLinks.map(({ name, url, image }) => (
                <a
                  className="footer-social-link cursor-target"
                  href={url}
                  key={name}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${copy.nav.visitSocial} ${name} (${copy.nav.opensNewTab})`}
                  title={name}
                  data-cursor-label={name.toUpperCase()}
                >
                  <img src={image} alt="" />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer-navigation scroll-reveal scroll-reveal--delay-1" aria-label={copy.footer.navigation}>
            {copy.footer.links.map(([label, targetId]) => (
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
              <span>{copy.footer.email}</span>
              <a
                className="cursor-target"
                href="mailto:yazidilmany37@gmail.com"
                data-cursor-label="EMAIL"
              >
                yazidilmany37@gmail.com
              </a>
            </p>
            <p>
              <span>{copy.footer.location}</span>
              <span>Bantul, D.I Yogyakarta<br />Indonesia</span>
            </p>
          </address>
        </div>

        <p className="footer-copyright scroll-reveal">
          {copy.footer.copyright(new Date().getFullYear())}
        </p>
      </footer>

      <button
        className="language-toggle cursor-target"
        type="button"
        onClick={() => setLanguage((currentLanguage) => (
          currentLanguage === "en" ? "id" : "en"
        ))}
        aria-label={copy.language.label}
        title={copy.language.label}
      >
        {copy.language.button}
      </button>
    </div>
  );
}

export default App;