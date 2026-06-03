import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "Student Management System",
    description:
      "A Java console application for managing student records with features for adding, updating, and viewing information.",
    tags: ["Java", "OOP", "File I/O"],
  },
  {
    title: "Calculator Application",
    description:
      "Simple calculator with arithmetic operations and a user-friendly interface built using Java Swing.",
    tags: ["Java", "Swing", "GUI"],
  },
  {
    title: "Library Management System",
    description:
      "Console-based system for managing books, borrowers, and loan records with data persistence.",
    tags: ["Java", "Collections", "Database"],
  },
  {
    title: "Banking System Simulator",
    description:
      "Simple banking application demonstrating account creation, deposits, withdrawals, and balance checking.",
    tags: ["Java", "OOP", "Arrays"],
  },
];

function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-5xl font-bold mb-16">Featured Projects</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-3xl p-10 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-3xl font-bold">{project.title}</h3>
                <FiExternalLink size={30} className="text-gray-500" />
              </div>

              <p className="text-gray-600 text-xl leading-relaxed mb-8">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-4">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="bg-gray-200 px-5 py-2 rounded-xl text-lg"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
