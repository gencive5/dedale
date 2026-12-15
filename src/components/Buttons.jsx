import { Link } from 'react-router-dom';
import BevelButton from '../assets/button.svg?react';


const rejoindre = { label: 'rejoindre', path:'/rejoindre'};
const infos = { label: 'infos', path:'/infos'};
const agenda = { label: 'agenda', path:'/agenda'};
const galerie = { label: 'galerie', path:'/galerie'};



function Buttons() {



  return (
    <div>
      <div className="buttons-wrapper">
        <div className="button-wrapper"><BevelButton className="button bagenda"/><Link to={agenda.path} className="menu-link" data-label={agenda.label}>{agenda.label}</Link></div>
        <div className="button-wrapper"><BevelButton className="button bejoindre"/><Link to={rejoindre.path} className="menu-link" data-label={rejoindre.label}>{rejoindre.label}</Link></div>
        <div className="button-wrapper"><BevelButton className="button binfos"/><Link to={infos.path} className="menu-link" data-label={infos.label}>{infos.label}</Link></div>
        <div className="button-wrapper"><BevelButton className="button balerie"/><Link to={galerie.path} className="menu-link" data-label={galerie.label}>{galerie.label}</Link></div>
      </div>
              
    </div>
  );
}

export default Buttons;