import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Title from './components/Title.jsx';
import About from './components/About.jsx';
import Rejoindre from './components/Rejoindre.jsx';
import Agenda from './components/Agenda.jsx';
import Galerie from './components/Galerie.jsx';
import Buttons from './components/Buttons.jsx'

function App() {


  return (

  <div>
      <Title/>

      <Buttons/>

      <Routes>
        <Route path="/" element={<Navigate to="/agenda" replace />} />
        <Route path="/about" element={<About />} />
        <Route path="/rejoindre" element={<Rejoindre />} />   
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/galerie" element={<Galerie />} /> 
      </Routes>

  </div>

  );
}

export default App;