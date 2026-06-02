import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Drivers from "./pages/Drivers.jsx";
import Calendar from "./pages/Calendar.jsx";
import Car from "./pages/Car.jsx";
import Contact from "./pages/Contact.jsx";
import Admin from "./pages/Admin.jsx";
import { useDrivers } from "./hooks/useDrivers.js";

export default function App() {
  const drivers = useDrivers();

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home drivers={drivers.items} />} />
          <Route path="/about" element={<About />} />
          <Route path="/drivers" element={<Drivers drivers={drivers.items} />} />
          <Route path="/calendar" element={<Calendar />} />
          <Route path="/car" element={<Car />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<Admin driversStore={drivers} />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
