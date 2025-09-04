"use client";

import Link from "next/link";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold mb-4">
              Lüleburgaz Satranç Spor Kulübü
            </h3>
            <p className="text-gray-300 mb-4">
              Satranç eğitimi ile genç zihinleri güçlendiriyoruz. Stratejik
              düşünme ve bilişsel becerileri geliştirme misyonumuza katılın.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <FaInstagram size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                <FaTwitter size={24} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/hakkimizda"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Hakkimizda
                </Link>
              </li>
              <li>
                <Link
                  href="/programlar"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Programlar
                </Link>
              </li>
              <li>
                <Link
                  href="/haberler"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  Haberler
                </Link>
              </li>
              <li>
                <Link
                  href="/iletisim"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-300">
              <li>Emel Caddesi, N0:120/C</li>
              <li>Lüleburgaz, Kırklareli</li>
              <li>Phone: (555) 123-4567</li>
              <li>Email: info@luleburgazsatranckulubu.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; {new Date().getFullYear()} Lüleburgaz Satranç Spor Kulübü.
            Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
