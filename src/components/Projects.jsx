import { PROJECTS } from "../constants";
import { motion } from "framer-motion";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative min-h-screen bg-slate-950 text-stone-200 py-20 px-6 md:px-12"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          My <span className="text-[#F15A29]">Projects</span>
        </h2>

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 150 }}
              className="group relative bg-slate-900/70 backdrop-blur-md border border-slate-800 rounded-2xl p-6 shadow-md hover:shadow-[#F15A29]/30 transition-all duration-300"
            >
              {/* Project Image */}
              <div className="overflow-hidden rounded-xl mb-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover rounded-xl transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Project Info */}
              <h3 className="text-xl font-semibold mb-2 group-hover:text-[#F15A29] transition-colors duration-300">
                {project.title}
              </h3>

              <p className="text-stone-400 text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="bg-slate-800/70 px-3 py-1 rounded-full text-xs font-medium text-stone-300 border border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Hover overlay for more info or link */}
              <div className="absolute inset-0 bg-slate-900/90 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center rounded-2xl">
                <h4 className="text-[#F15A29] text-lg font-semibold mb-2">
                  {project.title}
                </h4>
                
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
