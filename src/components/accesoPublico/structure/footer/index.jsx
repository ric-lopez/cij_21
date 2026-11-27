import React from 'react'
import './footer.css'
import { Col, Container, Row, ButtonGroup } from "react-bootstrap"

const Footer = () => {
  return (
    <footer className='footer-container pt-2'>
      <Container>
        <Row className="align-items-center">
          <Col sm={12} lg={5} className='footer-section px-3 my-2'>
            <Row className="align-items-center">
              <Col xs={6} className='text-start'>
                <a href='https://www.ine.mx/resultados-de-la-consulta-infantil-y-juvenil-2021/' target='_blank' rel='noopener noreferrer'>
                  <img
                    src={'/assets/images/logos/logo_ine_blanco.png'}
                    className='ine-footer d-inline-block align-top'
                    loading='lazy'
                  />
                </a>
              </Col>
              <Col xs={3} className='text-start'>
                <a href='https://www.unam.mx/' target='_blank' rel='noopener noreferrer'>
                  <img
                    src={'/assets/images/logos/logo_unam_blanco.png'}
                    className='unam-logo d-inline-block align-top'
                    loading='lazy'
                  />
                </a>
              </Col>
              <Col xs={3} className='text-start'>
                <a href='https://www.politicas.unam.mx/' target='_blank' rel='noopener noreferrer'>
                  <img
                    src={'/assets/images/logos/logo_politicas_blanco.png'}
                    className='unam-logo d-inline-block align-top'
                    loading='lazy'
                  />
                </a>
              </Col>
            </Row>
          </Col>            
          <Col sm={12} lg={4} className='footer-section border-line px-3 my-2'>
            <p className='text-contact'>
              <b>
                Contacto:<br/>
                Circuito Mario de la Cueva S/N, Ciudad Universitaria, Delegación Coyoacán, México D.F., C.P. 04510.<br/>
                vinculacion.voto@politicas.unam.mx<br/>
                Tel. 55 3005 0333                
              </b>
            </p>
          </Col>
          <Col sm={12} lg={3} className='text-contact footer-section px-3 my-2' >
            <ButtonGroup >
              <a href='https://www.facebook.com/INEMexico' className="me-3" target='_blank' rel="noopener noreferrer">
                <img
                  src={'/assets/images/logos/icono_fb.png'}
                  className='social-logo d-inline-block align-top'
                  loading='lazy'
                />
              </a>
              <a href='https://twitter.com/INEMexico' className="me-3" target='_blank' rel="noopener noreferrer">
                <img
                  src={'/assets/images/logos/icono_tw.png'}
                  className='social-logo d-inline-block align-top'
                  loading='lazy'
                />
              </a>
              <a href='https://www.youtube.com/user/IFETV' className="me-3" target='_blank' rel="noopener noreferrer">
                <img
                  src={'/assets/images/logos/icono_yt.png'}
                  className='social-logo d-inline-block align-top'
                  loading='lazy'
                />
              </a>
            </ButtonGroup>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}

export default Footer;
