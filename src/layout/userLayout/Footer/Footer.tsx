// components/layout/Footer.tsx
import React from "react";
import logo from "../../../assets/images/jOHARA_lOGO.png";

const Footer: React.FC = () => {
  return (
    <footer className=" text-white/90 border-t border-white/80 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* الصف العلوي: شعار + قوائم */}
        <div className="py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* الشعار */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4">
              {/* لو ما عندك لوجو صورة، بدل <img> بنص */}
              <img
                src={logo}
                alt="JOHARA"
                className="h-24 w-auto object-contain select-none"
              />
            </div>
          </div>

          {/* القوائم */}
          <nav className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 text-sm">
            <ul className="space-y-3">
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Projects
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  About Us
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Our Project
                </a>
              </li>
            </ul>

            <ul className="space-y-3">
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Blog
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Contact
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Team
                </a>
              </li>
            </ul>

            <ul className="space-y-3">
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Services
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Interior
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Exterior
                </a>
              </li>
            </ul>

            <ul className="space-y-3">
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  Our work
                </a>
              </li>
              <li>
                <a className="hover:underline underline-offset-4" href="#">
                  News
                </a>
              </li>
            </ul>
          </nav>
        </div>

        {/* فاصل رفيع */}
        <div className="border-t border-white/10" />

        {/* الصف الأوسط: Office / Phone / Email / Social */}
        <div className="py-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
          <div>
            <div className="text-white/80 font-medium mb-3">Office</div>
            <div className="space-y-1 text-white/70">
              <p>Damascus - Syria</p>
              <p>UAE - Dubai</p>
            </div>
          </div>

          <div>
            <div className="text-white/80 font-medium mb-3">Phone</div>
            <a
              href="tel:+963950099150"
              className="text-white/70 hover:underline underline-offset-4"
            >
              +963 950 099 150
            </a>
          </div>

          <div>
            <div className="text-white/80 font-medium mb-3">Email</div>
            <a
              href="mailto:marketing@johara-arch.com"
              className="text-white/70 hover:underline underline-offset-4 break-all"
            >
              marketing@johara-arch.com
            </a>
          </div>

          <div>
            <div className="text-white/80 font-medium mb-3">LinkedIn</div>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:underline underline-offset-4"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-white/70 hover:underline underline-offset-4"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* فاصل رفيع */}
        <div className="border-t border-white/10" />

        {/* كابيرايت */}
        <div className="py-6 text-center text-xs text-white/50">
          © Al Johara Architecture {new Date().getFullYear()}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
