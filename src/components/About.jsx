const skills = [
  "Java",
  "OOP",
  "Data Structures",
  "Algorithms",
  "SQL",
  "Git",
  "Problem Solving",
  "Debugging",
  "HTML/CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
];

function About() {
  return (
    <section id="about" className="bg-gray-50 py-24">
      <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl font-bold mb-10">About Me</h2>

          <p className="text-2xl text-gray-600 leading-relaxed mb-8">
            I'm a third-year IT student with a passion for software
            development. I enjoy building Java applications and modern web
            interfaces using React and Tailwind CSS.
          </p>

          <p className="text-2xl text-gray-600 leading-relaxed">
            When I'm not studying, you'll find me working on personal projects,
            learning new programming concepts, and exploring different aspects
            of software development.
          </p>
        </div>

        <div>
          <h3 className="text-4xl font-bold mb-8">Skills</h3>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="bg-gray-200 px-6 py-3 rounded-full text-xl"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
