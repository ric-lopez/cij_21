import React from 'react'
import { Row, Col } from 'react-bootstrap'

const VideoTema = (props) => {
  const videos = 
  {
    tema_1: {
      name: 'Conoce la consulta',
      img: 'altavoz.png',
      link: `https://www.youtube.com/embed/7gt4QZEPRzI?autoplay=1&rel=0&showinfo=0&autohide=1&enablejsapi=1`,
      description: 'Consulta Infantil y Juvenil 2021'
      },
    tema_2: {
      name: 'Acerca de ti',
      img: 'corazon.png',
      link: `https://www.youtube.com/embed/1RMD8-b4Qt8?autoplay=1&rel=0&showinfo=0&autohide=1&enablejsapi=1`,
      description: '¿Por qué la Consulta Infantil y Juvenil fue tan importante?',
    },
    tema_3: {
      name: 'Cuidado del planeta',
      img: 'mundo.png',
      link: `https://www.youtube.com/embed/NDD927QmRzU?autoplay=1&rel=0&showinfo=0&autohide=1&enablejsapi=1`,
      description: 'Consulta Infantil y Juvenil - Planeta',
    },
    tema_4: {
      name: 'Cuidado y bienestar',
      img: 'casita.png',
      link: `https://www.youtube.com/embed/QzHEHilA4Wo?autoplay=1&rel=0&showinfo=0&autohide=1&enablejsapi=1`,
      description: 'Consulta Infantil y Juvenil - Cuidado y bienestar',
    },
    tema_5: {
      name: 'Derechos humanos',
      img: 'libro.png',
      link: `https://www.youtube.com/embed/-aYEXRw2CLE?autoplay=1&rel=0&showinfo=0&autohide=1&enablejsapi=1`,
      description: 'Consulta Infantil y Juvenil - Derechos humanos',
    },
    tema_6: {
      name: 'Covid-19',
      img: 'cubrebocas.png',
      link: `https://www.youtube.com/embed/Wfcm4DsmVMc?autoplay=1&rel=0&showinfo=0&autohide=1&enablejsapi=1`,
      description: 'Consulta Infantil y Juvenil - COVID - 19',
    }
  };

  const pauseVideo = () => {
    const videoYT = document.getElementById('vid_frame');
    videoYT.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*');
    props.closeModal();
  }

  return (
    <div id={props.tema} className={`pt-3 pb-5 section-presentation align-items-center`}>
      <Row className='px-4'>
        <Col xs={12}>
          <h5>
            {videos[props.tema].description}
          </h5>
        </Col>
        <Col xs={12}>
          <div className='vid-container'>
            <iframe
            id="vid_frame"
            src={videos[props.tema].link}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen>
            </iframe>
          </div>
        </Col>
        <Col xs={12} className='d-grid gap-2 py-3'>
          <button className='btn btn-purple' type='button' onClick={() => {pauseVideo()}}>
            Saltar video y ver presentación
          </button>
        </Col>
      </Row>
    </div>
  )
}

export default VideoTema;
