import React from 'react'
import './tutorialModal.css'
import { Container, Row, Col } from 'react-bootstrap'
const TutorialModalContent = () => {
    return (
        <div id='tutorial' className='sectionScroll section-tutorial'>
          <Container className='container-subscribe'>
            <Row className='align-items-center tutorial'>
              <Col xs={12} className='vertical-center py-5 px-2'>
                <div className='vid-container'>
                  <iframe
                    src="https://www.youtube.com/embed/n0radacUof0?autoplay=1&rel=0&showinfo=0&autohide=1"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      );
};

export default TutorialModalContent;