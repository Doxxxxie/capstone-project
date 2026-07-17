import Header from './components/Header';
import Hero from './components/Hero';
import Videosection from './components/Videosection';
import PlanetsSection from './components/PlanetSection';
import PlanetsTable from './components/PlanetsTable';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import './App.css'


function App() {
  return (
    <>
      <Header />
      <Hero />
      <Videosection />
      <PlanetsSection/>
      <PlanetsTable />
      <ContactForm />
      <Footer/>
    </>
  );
}

export default App;