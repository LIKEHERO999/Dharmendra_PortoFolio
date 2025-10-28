import { motion } from 'framer-motion';

const education = [
  {
    degree: "Full-stack developer Course",
    institute: "Udemy Angela Yu Course ",
    duration: "NOV 2024 – AUG 2025",
    result: "Certification For Completion"
  },
  {
    degree: "Bachelor Of science in Chemistry (BSC-Chemistry)",
    institute: "Thakur college of science and commerce, Mumbai",
    duration: "2019 – 2022",
    result: "CGPA: 7.90"
  }
];

const Education = () => {
  return (
    <motion.div
      className="max-w-5xl mx-auto py-12 px-6 text-gray-800"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <h2 className="text-4xl font-bold mb-8 text-cyan-600">Education</h2>
      <div className="space-y-8">
        {education.map((edu, idx) => (
          <div key={idx} className="bg-white shadow-md border rounded-lg p-6">
            <h3 className="text-xl font-semibold text-gray-800">{edu.degree}</h3>
            <p className="text-sm text-gray-500 italic">{edu.institute}</p>
            <p className="text-sm text-gray-600">{edu.duration}</p>
            <p className="text-sm text-gray-700 mt-1">{edu.result}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Education;
