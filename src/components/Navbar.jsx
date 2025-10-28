
import { Link } from 'react-router-dom';
import { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-cyan-400">Dharmendra Chauhan</Link>
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-4">
          <Link to="/" className="hover:text-cyan-400">Home</Link>
          <Link to="/about" className="hover:text-cyan-400">About</Link>
          <Link to="/skills" className="hover:text-cyan-400">Skills</Link>
          <Link to="/projects" className="hover:text-cyan-400">Projects</Link>
          {/* <Link to="/experience" className="hover:text-cyan-400">Experience</Link> */}
          <Link to="/education" className="hover:text-cyan-400">Education</Link>
          <Link to="/contact" className="hover:text-cyan-400">Contact</Link>
        </div>
        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden flex flex-col space-y-2 px-4 pt-2 pb-4 bg-gray-900">
          <Link to="/" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>About</Link>
          <Link to="/skills" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Skills</Link>
          <Link to="/projects" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Projects</Link>
          <Link to="/experience" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Experience</Link>
          <Link to="/education" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Education</Link>
          <Link to="/contact" className="hover:text-cyan-400" onClick={() => setMenuOpen(false)}>Contact</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
