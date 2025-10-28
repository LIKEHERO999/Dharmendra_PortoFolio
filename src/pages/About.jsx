import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.div
      className="max-w-4xl mx-auto py-12 px-6 text-gray-800"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-4xl font-bold mb-4 text-cyan-600">About Me</h2>
      <p className="text-lg leading-8 text-gray-700">
        I’m Dharmendra Chauhan, a results-driven Frontend Developer with expertise in CSS, JavaScript, React.js and modern web technologies. I'm passionate about building scalable solutions, improving Frontend infrastructure, and driving innovation in website development. 
        <br /><br />
        Developed an interactive Tic Tac Toe game using HTML, CSS and javaScript, featuring real-time state updates and responsive UI. I enjoy collaborating with cross-functional teams, exploring new tech stacks, and turning ideas into powerful Frontend solutions.
      </p>
    </motion.div>
  );
};

export default About;
