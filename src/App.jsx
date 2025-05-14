import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import Services from './components/Services';
import Courses from './components/Courses';
import Web from './components/Web';
import Data from './components/Data';
import DigitalMarketing from './components/DigitalMarketing'; // Ensure this is imported

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Services />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/web" element={<Web />} />
        <Route path="/Data" element={<Data />} />
        <Route path="/DigitalMarketing" element={<DigitalMarketing />} /> {/* Make sure this route is added */}
      </Routes>
      <Footer />
    </>
  );
}

export default App;
