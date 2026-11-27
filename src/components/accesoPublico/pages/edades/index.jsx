import React, { useState } from 'react'
import SectionContainer from '../sectionContainer';
import Introduccion from './introduccion';
import Presentacion from './presentacion';
import Footer from '../../structure/footer'
import "./edades.css";

const Edades = () => {
  const [edad, setEdad] = useState(window.location.hash.substring(1));
  return (
    <SectionContainer className='effectSectionScroll'>
      <Introduccion setEdad={setEdad} edad={edad}/>
      {
        edad !== ''
        ? <Presentacion edad={edad}/>
        : null
      }
      <Footer />
    </SectionContainer>
  )
}

export default Edades;