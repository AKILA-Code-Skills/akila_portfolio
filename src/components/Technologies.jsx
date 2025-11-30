import { DiJava, DiDocker, DiPostgresql } from "react-icons/di";
import { FaNodeJs, FaPython } from "react-icons/fa";
import { RiReactjsLine } from "react-icons/ri";
import { SiMongodb, SiRedux } from "react-icons/si";
import { motion } from "framer-motion";

const iconVariants = (duration) => ({
  initial: { y: -20 },
  animate: {
    y: [10, -10],
    transition: {
      duration,
      ease: "linear",
      repeat: Infinity,
      repeatType: "reverse",
    },
  },
});

const Technologies = () => {
  return (
    <section
      id="technologies"
      className="relative min-h-screen flex flex-col justify-center items-center bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-stone-200 py-20"
    >
      {/* Glow background accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F15A29]/10 via-transparent to-[#F15A29]/10 blur-3xl opacity-40"></div>

      <motion.h2
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -60 }}
        transition={{ duration: 1 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16 z-10"
      >
        Technologies <span className="text-[#F15A29]">Known</span>
      </motion.h2>

      <motion.div
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -100 }}
        transition={{ duration: 1.2 }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10 z-10"
      >
        {[
          { Icon: RiReactjsLine, color: "text-cyan-400" },
          { Icon: DiJava, color: "text-orange-500" },
          { Icon: SiMongodb, color: "text-green-400" },
          { Icon: FaNodeJs, color: "text-green-600" },
          { Icon: FaPython, color: "text-yellow-400" },
          { Icon: SiRedux, color: "text-purple-500" },
          { Icon: DiDocker, color: "text-blue-500" },
          { Icon: DiPostgresql, color: "text-blue-700" },
        ].map(({ Icon, color }, index) => (
          <motion.div
            key={index}
            initial="initial"
            animate="animate"
            variants={iconVariants(2 + index * 0.3)}
            whileHover={{
              scale: 1.15,
              rotate: 3,
              transition: { duration: 0.3 },
            }}
            className="relative group p-6 rounded-2xl bg-slate-900/40 backdrop-blur-lg border border-slate-800 shadow-lg hover:shadow-[#F15A29]/40 transition-all duration-300 flex items-center justify-center"
          >
            {/* Icon */}
            <Icon className={`text-6xl sm:text-7xl ${color} transition-all`} />

            {/* Glow on hover */}
            <div className="absolute inset-0 rounded-2xl bg-[#F15A29]/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"></div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Technologies;
