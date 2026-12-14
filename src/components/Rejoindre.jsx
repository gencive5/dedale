import { useLocation } from 'react-router-dom';


function Rejoindre () {

const location = useLocation();
const isHomePage = location.pathname === '/';


  return (
    <>
     <p className="slide-commercial">coucou</p>
    </>
  );
}

export default Rejoindre;

