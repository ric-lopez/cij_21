import React from 'react'
import './descargable.css'
import { Col, Container, Row } from 'react-bootstrap'
import { ArrowDownCircle } from 'react-bootstrap-icons'


const Descargable = () => {
  return (
    <Container className={'section-descargable p-5'}>
      <h1 className='text-title pt-4'>
        Descargables
      </h1>
      <hr />
      <Row>
        <Col className='p-3' xs={6} md={4}>
          <a href='/assets/images/descargables/resultados.pdf' target='_blank' rel='noreferrer'>
            <img
              src={'/assets/images/descargables/resultados.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard'>
              <ArrowDownCircle />
              <div className="px-2">Reporte de resultados relevantes</div>
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={6} md={4}>
          <a href='/assets/images/descargables/reporte-resultados-2021.pdf' target='_blank' rel='noreferrer'>
            <img
              src={'/assets/images/descargables/reporte-resultados-2021.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard'>
              <ArrowDownCircle />
              <div className="px-2">Reporte de resultados</div>
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={6} md={4}>
          <a href='/mapa'>
            <img
              src={'/assets/images/descargables/resultados-estado.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard'>
              <div className="px-2">Resultados relevantes por estado</div>
            </span>
          </a>
        </Col>
        <hr />
        <Col className='p-3' xs={6} md={4}>
          <a href='/assets/images/descargables/boletas/boleta_3-5.pdf' target='_blank' rel='noreferrer'>
            <img
              src={'/assets/images/descargables/boletas/boleta_3-5.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard pt-3'>
              Boleta de 3 a 5 años
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={6} md={4}>
          <a href='/assets/images/descargables/boletas/boleta_6-9.pdf' target='_blank' rel='noreferrer'>
            <img
              src={'/assets/images/descargables/boletas/boleta_6-9.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard pt-3'>
              Boleta de 6 a 9 años
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={6} md={4}>
          <a href='/assets/images/descargables/boletas/boleta_10-13.pdf' target='_blank' rel='noreferrer'>
            <img
              src={'/assets/images/descargables/boletas/boleta_10-13.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard pt-3'>
              Boleta de 10 a 13 años
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={6} md={4}>
          <a href='/assets/images/descargables/boletas/boleta_14-17.pdf' target='_blank' rel='noreferrer'>
            <img
              src={'/assets/images/descargables/boletas/boleta_14-17.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard pt-3'>
              Boleta de 14 a 17 años
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={6} md={4}>
          <a href='https://sticker.ly/s/O5NDMC'>
            <img
              src={'/assets/images/descargables/stickers-cij.png'}
              className='img-descargable'
              loading='lazy'
            />
            <span className='textCard'>
              Stickers
            </span>
          </a>
        </Col>
        <Col className='p-3' xs={12}>
          <div className='py-3'></div>
        </Col>
      </Row>
    </Container>
  )
}

export default Descargable