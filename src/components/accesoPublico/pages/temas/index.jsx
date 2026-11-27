import React, { useState } from 'react'
import Introduccion from './introduccion';
import Presentacion from './presentacion';
import "./temas.css";

const Temas = () => {
  //console.log(window.location.hash.substring(1).split('#')[0]);
  const [tema, setTema] = useState(window.location.hash.substring(1).split('#')[0]);
  return (
    <div className='effectSectionScroll'>
      <Introduccion setTema={setTema} tema={tema}/>
      {
        tema !== ''
        ?
          <Presentacion tema={tema}/>
        : null
      }
    </div>
  )
}

export default Temas