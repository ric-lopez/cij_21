import React from 'react'
import './principal.css'
import { Row, Col } from 'react-bootstrap'
import Carrusel from './carrusel';
import Calendario from './calendario';

const Principal = () => {
  
  return (
    <div id='principal' className='section-principal sectionScroll pt-2 pb-5 mt-5' >
      <div>
        <Row className='align-items-center px-2'>
          <Col xs={12} md={12} lg={12} xl={12} xxl={12} className='float-center'>
            <Carrusel />
          </Col>
          <Col xs={12} className='pt-4 pb-2' >
            <Calendario />
          </Col>
          <Col xs={12}>
            <Row>
              <Col className='py-3' xs={6} md={3}>
                <a href='#resultados_por_tema' className='btn btnPrincipal' >
                  <img
                    src={'/assets/images/urnita/transformaciones/pergamino.png'}
                    className='img-transform d-inline-block img-fluid shadow-4'
                  />
                  <p>
                  Consulta los resultados por <b className='tipoResultados'>tema</b>
                  </p>
                </a>
              </Col>
              <Col className='py-3' xs={6} md={3}>
                <a href='#resultados_por_estado' className='btn btnPrincipal clear' >
                  <img
                    src={'/assets/images/urnita/transformaciones/puntero.png'}
                    className='img-transform d-inline-block img-fluid shadow-4'
                  />
                  <p>
                  Consulta los resultados por <b className='tipoResultados'>estado</b>
                  </p>
                </a>
              </Col>
              <Col className='py-3' xs={6} md={3}>
                <a href='#resultados_por_edad' className='btn btnPrincipal' >
                  <img
                    src={'/assets/images/urnita/urnita-frente.png'}
                    className='img-transform d-inline-block img-fluid shadow-4'
                  />
                  <p>
                  Consulta los resultados por <b className='tipoResultados'>edad</b>
                  </p>
                </a>
              </Col>
              <Col className='py-3' xs={6} md={3}>
                <a href='#newsletter' className='btn btnPrincipal clear' >
                  <img
                    src={'/assets/images/urnita/transformaciones/altavoz.png'}
                    className='img-transform d-inline-block img-fluid shadow-4'
                  />
                  <p>
                  Suscribete al <b className='tipoResultados'>newsletter</b>
                  </p>
                </a>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>
  )
};

export default Principal;
