import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar';
import SimpleNavbar from './components/SimpleNavbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Stats from './components/Stats';
import AboutUs from './components/AboutUs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import PricingPage from './components/PricingPage';
import MobileApp from './components/MobileApp';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Signup from './components/Signup';
import Login from './components/Login';
import Contact from './components/Contact';
import DemoRequest from './components/DemoRequest';
import FAQ from './components/FAQ';
import Support from './components/Support';
import Tutorials from './components/Tutorials';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={
            <>
              <Navbar />
              <Hero />
              <Features />
              <Stats />
              <AboutUs />
              <Testimonials />
              <Pricing />
              <MobileApp />
              <CTA />
              <Footer />
            </>
          } />
          <Route path="/pricing" element={
            <>
              <SimpleNavbar />
              <PricingPage />
            </>
          } />
          <Route path="/tutorials" element={
            <>
              <SimpleNavbar />
              <Tutorials />
            </>
          } />
          <Route path="/about" element={
            <>
              <SimpleNavbar />
              <About />
            </>
          } />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={
            <>
              <SimpleNavbar />
              <Contact />
            </>
          } />
          <Route path="/demo" element={
            <>
              <SimpleNavbar />
              <DemoRequest />
            </>
          } />
          <Route path="/faq" element={
            <>
              <SimpleNavbar />
              <FAQ />
            </>
          } />
          <Route path="/support" element={
            <>
              <SimpleNavbar />
              <Support />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
