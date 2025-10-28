import { motion } from 'framer-motion';

// Skill logos (add more as needed)
const skillLogos = {
  "Node.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "JavaScript": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
  "MySQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "PostgreSQL": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
};

// Skill links
const skillLinks = {
  "JavaScript": "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  "Node.js": "https://nodejs.org/en",
  "React.js": "https://react.dev/",
  "Java": "https://www.java.com/",
  "MySQL": "https://www.mysql.com/",
  "PostgreSQL": "https://www.postgresql.org/",
  "Postman": "https://www.postman.com/",
  "Problem Solving": "https://en.wikipedia.org/wiki/Problem_solving",
  "Remote Collaboration": "https://en.wikipedia.org/wiki/Telecommuting",
  "Critical Thinking": "https://en.wikipedia.org/wiki/Critical_thinking",
};

const skillsData = {
  "Languages & Frameworks": ["JavaScript","Node.js", "React.js"],
  "Databases": ["MySQL", "PostgreSQL"],
  "Soft Skills": ["Problem Solving", "Remote Collaboration", "Critical Thinking"]
};

const Skills = () => {
  return (
    <motion.div
      className="max-w-5xl mx-auto py-12 px-6 text-gray-800"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl font-bold mb-8 text-cyan-600">Skills</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {Object.entries(skillsData).map(([category, skills], idx) => (
          <div key={idx} className="bg-gray-50 p-5 shadow-md rounded-lg border">
            <h3 className="text-xl font-semibold mb-3 text-gray-700">{category}</h3>
            <ul className="list-none text-gray-600">
              {skills.map((skill, index) => (
                <li key={index} className="flex items-center mb-2">
                  {skillLogos[skill] && (
                    <img src={skillLogos[skill]} alt={skill + ' logo'} className="w-6 h-6 mr-2" />
                  )}
                  {skillLinks[skill] ? (
                    <a
                      href={skillLinks[skill]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-cyan-600 underline"
                    >
                      {skill}
                    </a>
                  ) : (
                    <span>{skill}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Skills;
