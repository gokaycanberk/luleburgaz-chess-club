"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative h-[100vh] w-full">
        {/* Background Image */}
        <Image
          src="/images/c1.jpg"
          alt="Chess Banner"
          fill
          className="object-cover"
          priority
          quality={100}
        />

        {/* Background Overlay (Daha hafif mavi ton) */}
        <div className="absolute inset-0 backdrop-brightness-60"></div>

        {/* Logo (üstte ortalanmış) */}
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 z-10">
          <Image
            src="/images/logo.jpeg"
            alt="Kulüp Logosu"
            width={320}
            height={320}
            className="rounded-full p-1 shadow-xl"
          />
        </div>

        {/* Yazı + CTA */}
        <div className="absolute top-70 inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-white mt-24">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-xl md:text-xl font-thin mb-10 italic"
            >
              &quot;Satranç tahtasında önemli olan tek şey iyi hamleler.&quot;
              Bobby Fischer
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl md:text-3xl mb-10"
            >
              Bireylere ve Kurumlara Satranç Eğitimi ve Antrenörlük Hizmeti
              Vermekteyiz
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link
                href="/programs"
                className="bg-white text-[#02365d] px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
              >
                Programlarımızı İnceleyin
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Eğitim Programları */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Eğitim Programlarımız
            </h2>
            <p className="text-xl text-gray-600">
              Her yaş ve seviyeye uygun satranç eğitimi
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{program.title}</h3>
                  <p className="text-gray-600">{program.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* İletişim CTA */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Satranç Yolculuğunuza Başlayın
            </h2>
            <p className="text-xl mb-8">
              Ücretsiz deneme dersi için bizimle iletişime geçin
            </p>
            <Link
              href="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              İletişime Geçin
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

const features = [
  {
    title: "Uzman Eğitmenler",
    description:
      "Deneyimli ve profesyonel satranç eğitmenlerimizle kaliteli eğitim",
    icon: "♔",
  },
  {
    title: "Modern Eğitim",
    description: "Güncel teknikler ve interaktif eğitim yöntemleriyle öğrenme",
    icon: "♕",
  },
  {
    title: "Turnuvalar",
    description: "Düzenli turnuvalar ile pratik yapma ve gelişim fırsatı",
    icon: "♖",
  },
];

const programs = [
  {
    title: "Başlangıç Programı",
    description: "Satranç temellerini öğrenmek isteyenler için özel program",
  },
  {
    title: "İleri Seviye Eğitim",
    description: "Turnuvalara hazırlık ve stratejik oyun geliştirme",
  },
  {
    title: "Okul Kulüpleri",
    description: "Okullara özel satranç kulübü ve eğitim programları",
  },
];
