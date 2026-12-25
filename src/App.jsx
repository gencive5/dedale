import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Title from './components/Title.jsx';
import Infos from './components/Infos.jsx';
import Rejoindre from './components/Rejoindre.jsx';
import Agenda from './components/Agenda.jsx';
import Galerie from './components/Galerie.jsx';
import Buttons from './components/Buttons.jsx';
import BackgroundLogo from './components/BackgroundLogo.jsx';

function App() {


  return (

  <div className="all">

    <Buttons/>

  <div className= "content">
      <Title/>

      

      <Routes>
        <Route path="/" element={<Navigate to="/agenda" replace />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/infos" element={<Infos />} />
        <Route path="/rejoindre" element={<Rejoindre />} />   
        <Route path="/galerie" element={<Galerie />} /> 
      </Routes>
  </div>

      <BackgroundLogo/>

  </div>

  );
}

export default App;