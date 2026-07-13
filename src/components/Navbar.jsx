function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="navbar">
      <h2>React Counter & Form APP</h2>

      <button
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>
    </nav>
  );
}

export default Navbar;