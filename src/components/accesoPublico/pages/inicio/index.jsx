import React from 'react';
import SectionContainer from '../sectionContainer';
import Principal from './principal';
import ResultTema from './resultTema';
import ResultEdades from './resultEdades';
import ResultEstado from './resultEstado';
import Footer from '../../structure/footer';
import Newsletter from './newsletter';
import './inicio.css';

const Inicio = () => {
    return (
    <SectionContainer>
      <Principal className='sectionScroll' />
      <ResultTema className='sectionScroll' />
      <ResultEstado className='sectionScroll' />
      <ResultEdades className='sectionScroll' />
      <Newsletter className='sectionScroll' />
      <Footer className='sectionScroll' />
    </SectionContainer>
    );
};
export default Inicio;