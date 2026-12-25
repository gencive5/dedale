import AltLogo1 from '../assets/alt-logo1.svg?react';
import AltLogo2 from '../assets/alt-logo2.svg?react';
import AltLogo3 from '../assets/alt-logo3.svg?react';
import AltLogo4 from '../assets/alt-logo4.svg?react';
import AltLogo5 from '../assets/alt-logo5.svg?react';
import AltLogo6 from '../assets/alt-logo6.svg?react';

function BackgroundLogo() {

    return (
        <div className="background">
            <div className="background-column">
                <AltLogo1 className="bg-logo"/>
                <AltLogo2 className="bg-logo"/>
                <AltLogo3 className="bg-logo"/>
                <AltLogo4 className="bg-logo"/>
                <AltLogo5 className="bg-logo"/>
                <AltLogo6 className="bg-logo"/>
            </div>
        </div>
    );
}

export default BackgroundLogo;


