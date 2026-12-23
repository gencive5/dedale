import { useState } from 'react';
import '../App.css'; 

const Title = () => {
const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
<div>
      <svg>
    <defs>
      <filter id="outline2">
       <feFlood floodColor="#D93A2A" floodOpacity="0.9" result="RED" />
        <feFlood floodColor="#DA9BB6" floodOpacity="0.6" result="GREEN" />
        <feFlood floodColor="#519c7e" floodOpacity="0.6" result="BLUE" />
        <feComposite operator="in" in="RED" in2="SourceAlpha" result="RED_TEXT"/>
        <feComposite operator="in" in="GREEN" in2="SourceAlpha" result="GREEN_TEXT"/>
        <feComposite operator="in" in="BLUE" in2="SourceAlpha" result="BLUE_TEXT"/>
        <feOffset in="RED_TEXT" dx="-15" dy="0" result="RED_TEXT_OFF"/>
        <feOffset in="GREEN_TEXT" dx="15" dy="0"  result="GREEN_TEXT_OFF"/>
        <feOffset in="BLUE_TEXT" dx="0" dy="0"  result="BLUE_TEXT_OFF"/>
        <feMerge>
                <feMergeNode in="RED_TEXT_OFF" />
                <feMergeNode in="GREEN_TEXT_OFF"/>
                <feMergeNode in="BLUE_TEXT_OFF"/>
        </feMerge> 

        {/* <feConvolveMatrix kernelMatrix="1 -4 1 1 0 -8 1 0 -4" /> */}

        {/* <feComponentTransfer>
          <feFuncR type="discrete" tableValues="0 0.5 0 1" />
          <feFuncG type="discrete" tableValues="0 0.5 0 1" />
          <feFuncB type="discrete" tableValues="0 0.5 0 1" />
          <feFuncA type="discrete" tableValues="0 0.5 0 1" />           
        </feComponentTransfer> */}

        <feTurbulence in="SourceGraphic"baseFrequency="0.02 0.02" numOctaves="9" result="NOISE"/>
        <feDisplacementMap in="SourceGraphic" in2="NOISE" scale="80" />
        
      </filter>

    </defs>
</svg>
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="title-container"
    >
    <p
    className= 'title-text'
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    style={{ filter: isHovered ? 'url(#outline2)' : 'none' }}
    >dedale</p>
 
    </div>
    </div>
  );
};


export default Title;