import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="relative mt-20 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950 text-center text-stone-400 py-10 border-t border-stone-800">
      {/* Animated border glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent blur-sm" />

      {/* Name / Credit */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-sm mb-6"
      >
        Built by{" "}
        <span className="text-stone-100 font-semibold hover:text-blue-400 transition-colors duration-300">
          Akila
        </span>
      </motion.p>

      {/* Social Icons */}
      <motion.div
        className="flex justify-center gap-8 text-2xl mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <a
           href="https://github.com/AKILA-Code-Skills"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-400 hover:text-white transition-all duration-300 hover:scale-125 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
        >
          <FaGithub />
        </a>
        <a
           href="https://www.linkedin.com/in/akilaanandhan/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-400 hover:text-blue-400 transition-all duration-300 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        >
          <FaLinkedin />
        </a>
        <a
          href="https://www.instagram.com/aki_la____?igsh=MXBxcHF6dTNtaHdpcg=="
          target="_blank"
          rel="noopener noreferrer"
          className="text-stone-400 hover:text-pink-400 transition-all duration-300 hover:scale-125 hover:drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]"
        >
          <FaInstagram />
        </a>
      </motion.div>

      {/* Email */}
      <motion.a
        href="mailto:akilala1703@gmail.com"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        viewport={{ once: true }}
        className="text-sm text-stone-500 hover:text-stone-200 transition-colors duration-300"
      >
       akilala1703@gmail.com
      </motion.a>

      {/* Bottom Glow */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-600/20 to-transparent blur-md" />
    </footer>
  );
};

export default Footer;
