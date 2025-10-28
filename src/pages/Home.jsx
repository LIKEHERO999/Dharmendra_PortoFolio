import { motion } from 'framer-motion';

const Home = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-[60vh] md:min-h-[80vh] text-center p-4 md:p-6 bg-gray-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h1 className="text-3xl md:text-5xl font-bold text-gray-800 mb-3 md:mb-4">Hi, I'm Dharmendra Chauhan</h1>
      <p className="text-base md:text-xl text-gray-600 mb-2">Frontend Developer | HTML, CSS, JAVASCRIPTT | REACT.JS</p>
      <p className="text-sm md:text-md text-gray-500 max-w-xs md:max-w-xl">
        Passionate about building scalable web applications, simplifying operations, and enhancing user experiences.
      </p>
    </motion.div>

  );
};

export default Home;
