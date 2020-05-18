import React from 'react';
import './App.css';
import Navbar from '../../features/nav/navbar/Navbar';
import Home from '../../features/home/Home';
import About from '../../features/about/About';
import Contact from '../../features/contact/Contact';

function App() {
  return (
    <div className="App">
      <Navbar/>

      <Home/>
      
      <About/>
      
      <Contact/>
    </div>
  );
}

export default App;
