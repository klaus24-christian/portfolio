import React from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

// Array of professional and educational experiences
const experiences = [
  {
    id: 1,
    role: "Freelance Software Developer",
    company: "Self-Employed",
    period: "2025-2026 - Present",
    description:
      "Delivering high-quality software solutions for clients by designing, developing, and deploying responsive web applications. Specialized in frontend development, backend integration, and performance optimization, with a strong focus on clean code, scalability, and client satisfaction.",
    icon: <FaBriefcase className="text-blue-500 text-xl" />,
    type: "work",
  },
  {
    id: 2,
    role: "Software Development Intern",
    company: "Mix By Yas Agency",
    period: "Aug 2025 - Sept 2025",
    description:
      "Completed an intensive internship focused on real-world software development and digital solutions. Contributed to the design and implementation of web applications, improved UI/UX workflows, collaborated with designers and project managers, and gained hands-on experience in professional development environments under tight deadlines.",
    icon: <FaBriefcase className="text-green-500 text-xl" />,
    type: "work",
  },
  {
    id: 3,
    role: "Computer Science Student",
    company: "ESGIS (École Supérieure de Gestion, d’Informatique et des Sciences)",
    period: "2025-2026 - Present",
    description:
      "Second-year Computer Science student with a strong foundation in algorithms, programming, databases, and software engineering. Actively building practical experience through academic projects, internships, and freelance work, with a growing interest in modern software development and problem-solving at scale.",
    icon: <FaGraduationCap className="text-purple-500 text-xl" />,
    type: "education",
  },
  
];


const Experience = () => {
  return (
    <section
      data-aos="fade-up"
      data-aos-delay="250"
      id="experience"
      className="w-full py-20 px-4 sm:px-8 bg-gray-50/40"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16 relative">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Professional <span className="text-red-600">Journey</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My career path and educational background
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical timeline line */}
          <div className="hidden sm:block absolute left-1/2 h-full w-1 bg-red-300"></div>

          {/* Timeline items */}
          {experiences.map((exp, index) => (
            <div
              key={exp.id}
              className={`mb-12 flex flex-col sm:flex-row ${
                index % 2 === 0 ? "sm:flex-row-reverse" : ""
              }`}
            >
              <div className="sm:w-1/2 p-6 rounded-xl shadow-2xl bg-white border border-red-400">
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-full bg-white shadow-sm">
                    {exp.icon}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-semibold text-gray-800">
                      {exp.role}
                    </h3>
                    <p className="text-gray-600">{exp.company}</p>
                  </div>
                </div>
                <p className="text-gray-500 italic mb-2">{exp.period}</p>
                <p className="text-gray-700">{exp.description}</p>

                {/* Conditional tag */}
                {exp.type === "work" ? (
                  <div className="mt-4 px-3 py-1 rounded-full text-sm inline-block bg-blue-100 text-blue-800">
                    Work Experience
                  </div>
                ) : (
                  <div className="mt-4 px-3 py-1 rounded-full text-sm inline-block bg-purple-100 text-purple-800">
                    Education
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
