import { EDUCATION } from "../constants";
import { motion } from "framer-motion";

const Education = () => {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const tagVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
  };

  return (
    <section className="rounded-xl pb-20 bg-gradient-to-r from-[#F15A29]/10  to-[#F15A29]/10">
      <motion.h2
        className="pt-20 pb-10 text-center text-4xl font-bold tracking-tight text-stone-100"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        Education
      </motion.h2>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="flex flex-col items-center"
      >
        {EDUCATION.map((exp, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="group relative mb-10 w-full max-w-4xl rounded-2xl bg-stone-900/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-stone-800/70 hover:shadow-[0_0_25px_rgba(255,255,255,0.05)]"
          >
            <div className="flex flex-wrap justify-between gap-4 border-l-2 border-stone-700 pl-4">
              <div className="w-full md:w-1/4">
                <p className="text-sm text-stone-400">{exp.year}</p>
              </div>

              <div className="w-full md:w-3/4">
                <h3 className="text-lg font-semibold text-stone-100">
                   {exp.company}
                  {/* <span className="text-sm font-normal text-stone-400">
                    — {exp.company}
                  </span> */}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-400">
                  {exp.description}
                </p>

                <div className="mt-4 flex flex-wrap">
                  {exp.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      variants={tagVariants}
                      className="mr-2 mb-2 rounded-xl bg-stone-800 px-3 py-1 text-sm text-stone-300 transition-all group-hover:bg-stone-700"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Education;
