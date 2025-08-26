import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import logo from "../assets/logo@4x.png";

export default function Footer() {
  return (
    <footer className="relative bg-zinc-900 text-zinc-300 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand / Logo */}
          <div>
            <div className="flex items-center gap-2">
              <img src={logo} alt="Logo" className="h-10 w-10" />
              <h2 className="text-xl font-bold text-white">AlfanBagus</h2>
            </div>
            <p className="mt-3 text-sm text-zinc-400 leading-relaxed">Membantu UMKM & startup membangun brand yang kuat melalui desain logo, website, dan identitas visual yang profesional.</p>
          </div>

          {/* Navigasi */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white">Menu</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#about" className="hover:text-white">
                    Tentang
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Layanan
                  </a>
                </li>
                <li>
                  <a href="#testimonials" className="hover:text-white">
                    Testimoni
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Layanan</h3>
              <ul className="mt-3 space-y-2 text-sm">
                <li>
                  <a href="#services" className="hover:text-white">
                    Logo Design
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Website Design
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Brand Identity
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Sosial Media */}
          <div>
            <h3 className="text-sm font-semibold text-white">Ikuti Kami</h3>
            <div className="mt-3 flex space-x-4">
              <a href="#" className="hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-zinc-700 pt-6 text-center text-sm text-zinc-500">© {new Date().getFullYear()} AlfanBagus. Semua Hak Dilindungi.</div>
      </div>
    </footer>
  );
}
