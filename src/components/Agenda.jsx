function Agenda() {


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


  <div className="agenda">
    <div className="agenda-row">
      <p className="numbers red">41</p>
      <p className="agenda-text red">13.11.2026<br/>Athenee libertaire<br/><br/>We use cookies <span className="txt-highlight">(electronic, glitch)</span>, Minos Putreri <span className="txt-highlight">(post IDM)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">40</p>
      <p className= "agenda-text">25.09.2026<br/>novo local<br/><br/>Erica Mara <span className="txt-highlight">(electronica)</span>, Pontevia & Capazza <span className="txt-highlight">(free impro)</span>, Le trou noir <span className="txt-highlight">(free rock)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">39</p>
      <p className= "agenda-text">08.09.2026<br/>L'arrache monde<br/><br/>Nina Garcia & Camille Emaille <span className="txt-highlight">(guitare/percussions)</span>, Didier Lasserre & Jean Rougier <span className="txt-highlight">(batterie/contrebasse)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">38</p>
      <p className= "agenda-text">23.06.2026<br/>polacabana<br/><br/>Baton XXL <span className="txt-highlight">(tribal indus)</span>; Julien Claire <span className="txt-highlight">(free electronic)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">37</p>
      <p className= "agenda-text">12.06.2026<br/>L'arrache monde<br/><br/>Otomo <span className="txt-highlight">(free impro)</span>, Yoshihide <span className="txt-highlight">(noise)</span>, Cycle court <span className="txt-highlight">(free rock)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">36</p>
      <p className= "agenda-text">23.05.2026<br/>cumulus<br/><br/>Acetylene <span className="txt-highlight">(lo fi post trad)</span>, Julia Hanadi Al Abed <span className="txt-highlight">(electro/organique)</span>, Francois Dumeaux <span className="txt-highlight">(synthe serge)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">35</p>
      <p className= "agenda-text">02.06.2026<br/>Les avant-postes<br/><br/>Sara Lehad <span className="txt-highlight">(electroacoustic/noise)</span>, Katya Shirshkova <span className="txt-highlight">(vocal/minimalist)</span>, Lou & Galen <span className="txt-highlight">(danse & sons)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">34</p>
      <p className= "agenda-text">15/03/26<br/>Novo Local<br/><br/>ErikM & Isabelle Duthoit <span className="txt-highlight">(voix & electronique)</span>, !oa <span className="txt-highlight">(acousmetique)</span>, Lacustre <span className="txt-highlight">(ambient, drone)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">33</p>
      <p className= "agenda-text">07/03/26<br/>L'arrache monde<br/><br/>Sir Richard Bishop from Sun City Girls <span className="txt-highlight">(avant-folk)</span>, veille des betes <span className="txt-highlight">(ambient pastorale)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">32</p>
      <p className= "agenda-text">07/02/26<br/>Athenee libertaire<br/><br/>Vomir <span className="txt-highlight">(harsh noise)</span>, Learn <span className="txt-highlight">(Rythmic noise)</span>, N.T.K. <span className="txt-highlight">(power electronics)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">31</p>
      <p className= "agenda-text">29/11/25<br/>Novo Local<br/><br/>Loup Uberto & Soledad Zarka <span className="txt-highlight">(chants, gestes et masques)</span>, GianFranco Piombo <span className="txt-highlight">(drone rurale)</span>, Matuvu <span className="txt-highlight">(danse illuminee)</span></p>
    </div>
    <div className="agenda-row">
      <p className= "numbers">30</p>
      <p className= "agenda-text">24/10/25<br/>Fabrique pola<br/><br/>Anne foucher <span className="txt-highlight">(violon, electroacoustic)</span>, Jany Faucon <span className="txt-highlight">(vocal experimental)</span>, Delphine Dora & Ayami Suzuki <span className="txt-highlight">(ethereal folk)</span></p>
    </div>
  </div>

</div>
    
    
  );
}

export default Agenda;




    // OG FILTER normal glitch
    //       <filter id="outline2">
    //         <feFlood floodColor="#D93A2A" floodOpacity="0.9" result="RED" />
    //         <feFlood floodColor="#DA9BB6" floodOpacity="0.6" result="GREEN" />
    //         <feFlood floodColor="#519c7e" floodOpacity="0.6" result="BLUE" />
    //         <feComposite operator="in" in="RED" in2="SourceAlpha" result="RED_TEXT"/>
    //         <feComposite operator="in" in="GREEN" in2="SourceAlpha" result="GREEN_TEXT"/>
    //         <feComposite operator="in" in="BLUE" in2="SourceAlpha" result="BLUE_TEXT"/>
    //         <feOffset in="RED_TEXT" dx="-15" dy="0" result="RED_TEXT_OFF"/>
    //         <feOffset in="GREEN_TEXT" dx="15" dy="0"  result="GREEN_TEXT_OFF"/>
    //         <feOffset in="BLUE_TEXT" dx="0" dy="0"  result="BLUE_TEXT_OFF"/>
    //         <feMerge>
    //                 <feMergeNode in="RED_TEXT_OFF" />
    //                 <feMergeNode in="GREEN_TEXT_OFF"/>
    //                 <feMergeNode in="BLUE_TEXT_OFF"/>
    //         </feMerge>
    //       </filter>

//  ------

    // CAPTCHA

    // <feTurbulence in="SourceGraphic"baseFrequency="0.01 0.02" numOctaves="2" result="NOISE"/> 
    // <feDisplacementMap in="SourceGraphic" in2="NOISE" scale="50" />

//  ------

    // CRUNCHY NOISE 
    //  <feDisplacementMap in="SourceGraphic" in2="NOISE" scale="50" />

//  ------

    // iNSECT HANDWRITING

    // <feTurbulence in="SourceGraphic"baseFrequency="0.02 0.02" numOctaves="9" result="NOISE"/>
    // <feDisplacementMap in="SourceGraphic" in2="NOISE" scale="80" />

  
//  1st one

      {/* <svg>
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
        <feTurbulence in="SourceGraphic"baseFrequency="0.01 0.02"numOctaves="1" result="NOISE"></feTurbulence>
        
      </filter>
    </defs>
  </svg> */}
