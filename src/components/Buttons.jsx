import { Link } from 'react-router-dom';


const rejoindre = { label: 'rejoindre', path:'/rejoindre'};
const about = { label: 'about', path:'/about'};
const agenda = { label: 'agenda', path:'/agenda'};
const galerie = { label: 'galerie', path:'/galerie'};



function Buttons() {



  return (
    <div>
        <Link to={rejoindre.path}
        className="menu-link"
        data-label={rejoindre.label}>
        {rejoindre.label}
        </Link>
        <Link to={about.path}
        className="menu-link"
        data-label={about.label}>
        {about.label}
        </Link>
        <Link to={agenda.path}
        className="menu-link"
        data-label={agenda.label}>
        {agenda.label}
        </Link>
        <Link to={galerie.path}
        className="menu-link"
        data-label={galerie.label}>
        {galerie.label}
        </Link>
    </div>
  );
}

export default Buttons;