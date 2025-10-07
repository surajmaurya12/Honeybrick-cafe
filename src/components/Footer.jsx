import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const socials = [
    { name: "Instagram", icon: <FaInstagram />, url: "https://instagram.com" },
    { name: "Facebook", icon: <FaFacebookF />, url: "https://facebook.com" },
    { name: "Twitter", icon: <FaTwitter />, url: "https://twitter.com" },
  ];

  const footerLinks = [
    { title: "Menu", url: "/menu" },
    { title: "Specials", url: "/specials" },
    { title: "Gallery", url: "#gallery" },
    { title: "Events", url: "#events" },
    { title: "Community", url: "#community" },
    { title: "Contact", url: "#contact" },
  ];

  return (
    <footer className="bg-yellow-950 text-white relative overflow-hidden">
      {/* Decorative Background Circles */}
      <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute -bottom-16 -right-16 w-72 h-72  rounded-full opacity-30 blur-3xl"></div>

      {/* Community Section */}
      <section id="community" className="py-16 text-center z-10 relative p-4">
        <h2 className="text-4xl md:text-5xl font-extrabold text-brown-800 mb-6">Join Our Community</h2>
        <p className="max-w-3xl mx-auto text-gray-200 mb-12 text-lg md:text-xl">
          Be part of the Honeybrick family! Follow us for updates, exclusive offers, and behind-the-scenes fun.
        </p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-6">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-red-950 text-white px-6 py-3 rounded-full font-semibold text-lg hover:bg-red-800 hover:text-brown-800 transition transform hover:scale-105 shadow-lg"
            >
              <span className="text-xl">{social.icon}</span>
              <span>{social.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Footer Links and Info */}
      <section className="border-t border-gray-700 mt-12 py-8 px-6 z-10 relative">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Footer Links */}
          <ul className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-6 text-gray-300 font-medium">
            {footerLinks.map((link) => (
              <li key={link.title}>
                <a
                  href={link.url}
                  className="hover:text-red-800 transition"
                >
                  {link.title}
                </a>
              </li>
            ))}
          </ul>

          {/* Copyright */}
          <p className="text-gray-400 text-sm md:text-right">
            © {new Date().getFullYear()} Honeybrick Café. All rights reserved.
          </p>
        </div>
      </section>
    </footer>
  );
}
