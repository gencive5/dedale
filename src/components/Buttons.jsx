import { Link } from 'react-router-dom';
import BevelButton from '../assets/button.svg?react';
import HalfBevelButton from '../assets/button-mb.svg?react';
import { useIsMobile } from '../IsMobile.jsx'


const rejoindre = { label: 'rejoindre', path:'/rejoindre'};
const infos = { label: 'infos', path:'/infos'};
const agenda = { label: 'agenda', path:'/agenda'};
const galerie = { label: 'galerie', path:'/galerie'};


function Buttons() {

// mobile detection
const isMobile = useIsMobile()

  return (
    
    <div>
      {isMobile ? 
      <div className="mobile-wrapper">
        <Link to={infos.path} className="menu-link left" data-label={infos.label}><HalfBevelButton className="binfos flop"/><span className="menu-label">{infos.label}</span></Link>
        <Link to={agenda.path} className="menu-link right" data-label={agenda.label}><HalfBevelButton className="bagenda flip"/><span className="menu-label">{agenda.label}</span></Link>
        <Link to={rejoindre.path} className="menu-link left" data-label={rejoindre.label}><HalfBevelButton className="bejoindre flop"/><span className="menu-label">{rejoindre.label}</span></Link>
        <Link to={galerie.path} className="menu-link right" data-label={galerie.label}><HalfBevelButton className="balerie flip"/><span className="menu-label">{galerie.label}</span></Link>
      </div> 
      : 
      <div className="desktop-wrapper">
        <Link to={agenda.path} className="menu-link" data-label={agenda.label}><BevelButton className="bagenda"/><span className="menu-label">{agenda.label}</span></Link>
        <Link to={rejoindre.path} className="menu-link" data-label={rejoindre.label}><BevelButton className="bejoindre"/><span className="menu-label">{rejoindre.label}</span></Link>
        <Link to={infos.path} className="menu-link" data-label={infos.label}><BevelButton className="binfos"/><span className="menu-label">{infos.label}</span></Link>
        <Link to={galerie.path} className="menu-link" data-label={galerie.label}><BevelButton className="balerie"/><span className="menu-label">{galerie.label}</span></Link>
      </div>
      }        
    </div>
  );
}

export default Buttons;