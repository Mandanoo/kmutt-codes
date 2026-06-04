import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Pets from './pages/Pets';
import Contact from './pages/Contact';

function App() {
  return (
    <div>
      <Navbar />
      <Home />
      <About />
      <Pets />
      <Contact />
    </div>
  );
}

export default App;
