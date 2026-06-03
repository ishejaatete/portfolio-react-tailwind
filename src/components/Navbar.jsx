function Navbar() {
  return (
    <nav className="bg-[#1f1f1f] text-white py-5 sticky top-0 z-50 shadow">
      <div className="max-w-7xl mx-auto flex justify-center gap-16 text-xl font-semibold">
        <a href="#about" className="hover:text-gray-300">About</a>
        <a href="#projects" className="hover:text-gray-300">Projects</a>
        <a href="#contact" className="hover:text-gray-300">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
