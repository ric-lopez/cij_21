import React from 'react'
import './informacion.css'
import { Row, Col } from 'react-bootstrap'

const Section = (props) => {
  return (
    <div id={props.id} className={`sectionScroll pt-5 section ${props.className}`}>
      <div className="container pt-5">
        <Row className='align-items-center' >
          <Col xs={12}>
            <Row className={`section-description ${props.mirrorEffect ? 'reversed' : '' }`}>
              <Col xs={12} md={6} className='pb-4'>
                <Row>
                  <Col xs={12} className='py-2'>
                    <img
                      src={props.logo}
                      className='img-fluid shadow-4 logo-max'
                      loading='lazy'
                    />
                  </Col>
                  <Col xs={12} className='small-text'>
                    Información tomada del Resumen de Resultados Sociodemográficos. Consulta Infantil y Juvenil 2021
                  </Col>
                </Row>
              </Col>
              <Col xs={12} md={6} className='justify-content pb-2 pl-5 pr-5'>
                <div className="space-text-section">
                  <span className='text-section'>
                    {props.description}
                  </span>
                </div>
              </Col>
            </Row>
          </Col>
        </Row>
      </div>
    </div>
  )
}

export default Section;
