import { useLocation } from 'react-router-dom';


function Galerie () {

const location = useLocation();
const isHomePage = location.pathname === '/';


  return (
    <>
     <p className= "infos-text">img</p>
    </>
  );
}

export default Galerie;

