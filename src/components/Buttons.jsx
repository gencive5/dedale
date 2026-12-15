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
      <div className="wrapper">
        <div className="button-wrapper"><HalfBevelButton className="button binfos"/><Link to={infos.path} className="menu-link" data-label={infos.label}>{infos.label}</Link></div>
        <div className="button-wrapper"><HalfBevelButton className="button bagenda flip"/><Link to={agenda.path} className="menu-link" data-label={agenda.label}>{agenda.label}</Link></div>
        <div className="button-wrapper"><HalfBevelButton className="button bejoindre"/><Link to={rejoindre.path} className="menu-link" data-label={rejoindre.label}>{rejoindre.label}</Link></div>
        <div className="button-wrapper"><HalfBevelButton className="button balerie flip"/><Link to={galerie.path} className="menu-link" data-label={galerie.label}>{galerie.label}</Link></div>
      </div> 
      : 
      <div className="buttons-wrapper">
        <div className="button-wrapper"><BevelButton className="button bagenda"/><Link to={agenda.path} className="menu-link" data-label={agenda.label}>{agenda.label}</Link></div>
        <div className="button-wrapper"><BevelButton className="button bejoindre"/><Link to={rejoindre.path} className="menu-link" data-label={rejoindre.label}>{rejoindre.label}</Link></div>
        <div className="button-wrapper"><BevelButton className="button binfos"/><Link to={infos.path} className="menu-link" data-label={infos.label}>{infos.label}</Link></div>
        <div className="button-wrapper"><BevelButton className="button balerie"/><Link to={galerie.path} className="menu-link" data-label={galerie.label}>{galerie.label}</Link></div>
      </div>
      }        
    </div>
  );
}

export default Buttons;