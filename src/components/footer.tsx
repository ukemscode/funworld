import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
        >

          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-white">
              Endless<span className="text-indigo-500">.</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              A simple educational guide to help new users understand
              and explore the Endless platform with confidence.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wide">
              Explore
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href="#about" className="hover:text-white transition">About</a></li>
              <li><a href="#how" className="hover:text-white transition">How It Works</a></li>
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#get-started" className="hover:text-white transition">Get Started</a></li>
            </ul>
          </div>

          {/* External */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wide">
              Platform
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="https://www.endless.link/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Visit Endless
                </a>
              </li>
            </ul>
          </div>

        </motion.div>

        {/* Bottom */}
        <div className="mt-12 border-t border-gray-800 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Endless Guide. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
