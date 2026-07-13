import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Counter from "./components/Counter";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <main className="container">
        <Counter />
      <RegistrationForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;