import React from 'react'
import './analisisModal.css'
import { Container, Row, Col } from 'react-bootstrap'
import { Link } from 'react-router-dom';
const AnalisisModalContent = ({setShowAnalisisModal}) => {
    return (
        <div id='analisis' className='sectionScroll section-analisis pt-5 pb-5'>
          <Container className='container-subscribe'>
            <Row className='align-items-center analisis'>
              <Col xs={12} className='vertical-center py-5 px-2'>
                <img
                  src={'/assets/images/analisis/analisis_modal.png'}
                  className='img-modal'
                  loading='lazy'
                />
              </Col>
              <Col xs={12} className='vertical-center'>
                <Row className='row-suscribe'>
                  <Link to={'/analisis'} className='btn btn-purple' onClick={() => { setShowAnalisisModal(false) }}>
                    Haz tu análisis
                  </Link>
                </Row>
              </Col>
            </Row>
          </Container>
        </div>
      );
};

export default AnalisisModalContent;