import React, { useEffect, useRef, useState } from 'react'
import './urnirecrea.css'
import { Col, Container, Row } from 'react-bootstrap'
import Principal from './principal';
import Palabras from './palabras';
import Libros from './libros';
import Videos from './videos';
import Descargables from './descargables';


export const sections = {
  principal: 'Principal',
  libros: 'Libros',
  videos: 'Videos',
  palabras: 'Palabras',
  descargable: 'Descargable',
};

const Descargable = () => {
  const [section, setSection] = useState(sections.principal);
  const [currentComponent, setCurrentComponent] = useState(null);
  const containerRef = useRef();

  useEffect(() => {
    let component = null;
    switch (section) {
      case sections.principal:
        component = <Principal setSection={setSection}/>
        break;
      case sections.libros:
        component = <Libros goBack={() => setSection(sections.principal)}/>
        break;
      case sections.videos:
        component = <Videos goBack={() => setSection(sections.principal)}/>
        break;
      case sections.palabras:
        component = <Palabras goBack={() => setSection(sections.principal)}/>
        break;
      case sections.descargable:
        component = <Descargables goBack={() => setSection(sections.principal)}/>
        break;
      default:
        break;
    }
    setCurrentComponent(component);
  }, [section]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentComponent]);
  return (
    <Container ref={containerRef} className={'section-recargable p-5'}>
      <Row>
        <Col className='p-3' xs={12}>
          <img
            src={'/assets/images/urnirecrea/urnirecrea.png'}
            className='img-urnirecrea'
            loading='lazy'
          />
        </Col>
        {currentComponent}
      </Row>
    </Container>
  )
}

export default Descargable