import { useLocation } from 'react-router-dom';
import CarTest from '../assets/cartest.jpg';



function Galerie () {

const location = useLocation();
const isHomePage = location.pathname === '/';


  return (
    <>
     <p className= "infos-text">img</p>
     <img className="galerie-img" src={CarTest} alt="test"/>

    </>
  );
}

export default Galerie;

