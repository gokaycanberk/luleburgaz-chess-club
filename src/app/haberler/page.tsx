"use client";

import { motion } from "framer-motion";

export default function Haberler() {
  return (
    <div className="min-h-screen">
      {/* HERO BANNER */}
      <section className="relative h-[50vh] flex items-center justify-center">
        <img
          src="images/haberler-banner.jpeg"
          alt="Haberler Banner"
          className="absolute inset-0 bg-black/50 w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Haberler</h1>
          <p className="text-lg md:text-xl">
            Satranç Kulübümüzden en güncel paylaşımlar, turnuvalar ve başarılar
          </p>
        </div>
      </section>
      {/* Sayfa Başlığı */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      ></motion.div>

      {/* Instagram Embed */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-6xl mx-auto"
      >
        <div className="w-full aspect-[1/1] sm:aspect-[4/4] overflow-hidden rounded-xl">
          <iframe
            src="https://www.instagram.com/luleburgazsatrancsporkulubu/embed"
            className="w-full h-full"
            allowTransparency={true}
            allow="encrypted-media"
            title="Instagram Embed"
          ></iframe>
        </div>

        <div className="text-center mb-10">
          <a
            href="https://www.instagram.com/luleburgazsatrancsporkulubu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#02365d] text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Daha Fazla Göster
          </a>
        </div>
      </motion.div>
    </div>
  );
}
