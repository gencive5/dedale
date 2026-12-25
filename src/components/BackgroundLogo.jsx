import AltLogo1 from '../assets/alt-logo1.svg?react';
import AltLogo2 from '../assets/alt-logo2.svg?react';
import AltLogo3 from '../assets/alt-logo3.svg?react';
import CarTest from '../assets/DSCN3243.jpg';

function BackgroundLogo() {

    return (
        <div className="background">
            <div className="background-column">
                <AltLogo1/>
                <AltLogo2/>
                <AltLogo3/>
                <img src={CarTest} alt="test"/>
            </div>
        </div>
    );
}

export default BackgroundLogo;


