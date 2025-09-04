"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hakkimizda() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex flex-col items-center justify-start text-white overflow-hidden pt-24">
        {/* Background Desen + Mavi Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/chess-background.png"
            alt="Chess Background"
            fill
            className="object-cover object-center"
            priority
            quality={100}
          />
          <div className="absolute inset-0 bg-blue-600/60"></div>
        </div>

        {/* Logo + Slogan + CTA */}
        <div className="z-10 text-center relative px-4">
          <Image
            src="/images/logo.jpeg"
            alt="Lüleburgaz Chess Club Logo"
            width={300}
            height={300}
            className="rounded-full p-2 shadow-xl mx-auto mb-6"
          />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Hakkımızda</h1>
          <p className="text-xl md:text-2xl mb-6 max-w-3xl mx-auto">
            2002 yılından bu yana Lüleburgaz ve çevresinde satranç eğitimi
            vererek gençlerimizin zihinsel gelişimine katkıda bulunuyoruz.
          </p>
        </div>

        {/* Chess Board Görseli */}
        <div className="absolute bottom-0 top-80 left-1/2 -translate-x-1/2 w-full max-w-[1200px] z-0">
          <div className="relative w-full h-auto aspect-[2/1]">
            <Image
              src="/images/chess.png"
              alt="Chess Table"
              fill
              className="object-contain"
              quality={100}
            />
          </div>
        </div>
      </section>

      {/* Detaylı Bilgi Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold text-gray-900">Vizyonumuz</h2>
              <p className="text-lg text-gray-600">
                Satranç sporunu gençler arasında yaygınlaştırarak, stratejik
                düşünme ve problem çözme becerilerini geliştirmelerine yardımcı
                oluyoruz.
              </p>
              <div className="space-y-4">
                <p className="text-gray-600">
                  <strong>Adres:</strong> Emel Caddesi, No:120/C, Lüleburgaz,
                  Kırklareli 39750
                </p>
                <p className="text-gray-600">
                  <strong>Hizmetlerimiz:</strong>
                </p>
                <ul className="list-disc pl-5 text-gray-600 space-y-2">
                  <li>Bireysel Satranç Dersleri</li>
                  <li>Grup Eğitimleri</li>
                  <li>Turnuva Hazırlık Programları</li>
                  <li>Okullara Özel Satranç Eğitimi</li>
                </ul>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-[400px] rounded-lg overflow-hidden shadow-xl"
            >
              <Image
                src="/images/chess-back.png"
                alt="Chess Training"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
