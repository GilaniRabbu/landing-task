import { MapPin, Mail, Phone } from "lucide-react";
import {
  FaFacebook,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";
import Link from "next/link";

export function Footer() {
  const socialLinks = [
    { icon: <FaFacebook className="w-6 h-6" />, href: "#" },
    { icon: <FaLinkedinIn className="w-6 h-6" />, href: "#" },
    { icon: <FaTwitter className="w-6 h-6" />, href: "#" },
    { icon: <FaInstagram className="w-6 h-6" />, href: "#" },
  ];

  const services = ["Plumbing", "Drainage", "Bathrooms", "Commercial"];

  const usefulLinks = [
    "Contact Us",
    "Customer Services",
    "Updates",
    "Updates",
    "About Us",
    "Locations",
    "Rates",
    "Sitemap",
  ];

  return (
    <footer className="p-4 py-8 md:p-10 lg:p-30">
      <div className="container mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1fr_2fr_1.5fr] gap-10 lg:gap-15">
          {/* Logo and Social Icons */}
          <div className="md:col-span-2 lg:col-span-1">
            <h2 className="text-xl md:text-[32px] font-bold mb-6 text-black">
              Business Logo
            </h2>
            <div className="flex gap-4">
              {socialLinks.map(({ icon, href }, idx) => (
                <Link key={idx} href={href} className="text-black">
                  {icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="text-base font-semibold mb-6">Our Services</h3>
            <ul className="space-y-4">
              {services.map((service, idx) => (
                <li key={idx}>
                  <Link href="#" className="text-sm">
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-base font-semibold mb-6">Useful Links</h3>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {usefulLinks.map((link, idx) => (
                <Link key={idx} href="#" className="text-sm">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 lg:col-span-1">
            <h3 className="text-base font-semibold mb-6">Contact Info</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                <span className="text-sm">1 Sail Street, London, SE11 6NQ</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                <a href="mailto:enquiries@PlumbingPros.com" className="text-sm">
                  enquiries@PlumbingPros.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-black flex-shrink-0 mt-0.5" />
                <a href="tel:02045276474" className="text-sm">
                  020 4527 6474
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-sm opacity-50">
          <p>© Plumbing Pros. All Rights Reserved</p>
          <p>Website by IH Adventure And Creative</p>
        </div>
      </div>
    </footer>
  );
}
