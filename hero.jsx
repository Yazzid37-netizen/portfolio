import React from 'react';
import './Marqueetext.css';

export default function Hero() {
  const textContent = "RICHARD MICULOB • ";

  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background Marquee Text */}
      <div className="marquee-container">
        <div className="marquee-track">
          {/* Teks didobungkan agar perulangan animasi mulus (seamless loop) */}
          <span className="marquee-text">{textContent.repeat(4)}</span>
          <span className="marquee-text">{textContent.repeat(4)}</span>
        </div>
      </div>

      {/* Konten Hero (Foto / Teks Utama / Tombol) */}
      <div className="relative z-10 text-white text-center">
        <h1 className="text-4xl font-bold">Halo, Selamat Datang</h1>
        <p className="text-gray-400">Frontend Developer & Designer</p>
      </div>
    </section>
  );
}