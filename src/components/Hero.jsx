import profilePic from "../assets/akila.jpeg";
import { HERO_CONTENT } from "../constants";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.3,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const Hero = () => {
  return (
    <section className="pb-20 pt-10 lg:pt-20 bg-gradient-to-b from-stone-950 via-stone-900 to-stone-950">
      <div className="flex flex-wrap lg:flex-row-reverse items-center">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end"
        >
          <img
            src={profilePic}
            alt="akila"
            className="rounded-3xl shadow-[0_0_30px_rgba(255,255,255,0.05)] border border-stone-800/50 hover:scale-105 transition-transform duration-700 ease-out"
            width={480}
            height={480}
          />
        </motion.div>

        {/* Text Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full lg:w-1/2 flex flex-col items-center lg:items-start px-6 lg:px-12 mt-10 text-center lg:text-left"
        >
          <motion.h2
            variants={childVariants}
            className="pb-2 text-5xl lg:text-7xl font-bold tracking-tight text-stone-100"
          >
            AKILA
          </motion.h2>

          <motion.span
            variants={childVariants}
            className="bg-gradient-to-r from-stone-300 to-stone-600 bg-clip-text text-transparent text-2xl lg:text-3xl tracking-tight font-medium"
          >
            Java Full Stack Developer
          </motion.span>

          <motion.p
            variants={childVariants}
            className="my-4 max-w-xl text-lg text-stone-400 leading-relaxed"
          >
            {HERO_CONTENT}
          </motion.p>

          <motion.a
            variants={childVariants}
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-3 text-stone-100 font-medium tracking-tight transition-all duration-300 hover:from-blue-600 hover:to-blue-700 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
          >
            <span>View Resume</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
