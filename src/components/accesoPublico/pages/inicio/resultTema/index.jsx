import React from 'react'
import './resultTema.css'
import {Row, Col } from 'react-bootstrap'
import { ArrowUpCircle } from 'react-bootstrap-icons'
import { HashLink as MyLink } from 'react-router-hash-link';

const resultTema = () => {
  return (
    <div id='resultados_por_tema' className='sectionScroll section-tema pt-5 pb-5' >
      <div className='py-3'></div>
      <div className='div-link-inicio'>
        <Row className='px-2'>
          <Col xs={1} className='container-link-inicio'>
            <a href='#principal' className='link-inicio'>
              <ArrowUpCircle />
            </a>
          </Col>
          <Col xs={10}>
            <h1 className='text-title'>
              Resultados por tema
            </h1>
          </Col>
        </Row>
      </div>
      <Row className='px-2 vertical-children temas'>
        <Col className='py-2' xs={6} sm={6} md={3}>
          <MyLink to={'/temas#tema_1'}>
            <img
              src={'/assets/images/temas/botones/botones-1.png'}
              className='img-temas d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} sm={6} md={3}>
          <MyLink to={'/temas#tema_2'}>
            <img
              src={'/assets/images/temas/botones/botones-2.png'}
              className='img-temas d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} sm={6} md={3}>
          <MyLink to={'/temas#tema_3'}>
            <img
              src={'/assets/images/temas/botones/botones-3.png'}
              className='img-temas d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} sm={6} md={3}>
          <MyLink to={'/temas#tema_4'}>
            <img
              src={'/assets/images/temas/botones/botones-4.png'}
              className='img-temas d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} sm={6} md={3}>
          <MyLink to={'/temas#tema_5'}>
            <img
              src={'/assets/images/temas/botones/botones-5.png'}
              className='img-temas d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} sm={6} md={3}>
          <MyLink to={'/temas#tema_6'}>
            <img
              src={'/assets/images/temas/botones/botones-6.png'}
              className='img-temas d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
      </Row>
        {/* <div className='temas'>
          <div className='top'>
          <MyLink to={'/temas#tema_1'}>
            <img
              src={'/assets/images/temas/botones/botones-1.png'}
              className='img-temas d-inline-block align-top shadow-4 py-2 px-2'
              loading='lazy'
            />
          </MyLink>
          <MyLink to={'/temas#tema_2'}>
            <img
              src={'/assets/images/temas/botones/botones-2.png'}
              className='img-temas d-inline-block align-top shadow-4 py-2 px-2'
              loading='lazy'
            />
          </MyLink>
          <MyLink to={'/temas#tema_3'}>
            <img
              src={'/assets/images/temas/botones/botones-3.png'}
              className='img-temas d-inline-block align-top shadow-4 py-2 px-2'
              loading='lazy'
            />
          </MyLink>
          </div>
          <div className='base'>
          <MyLink to={'/temas#tema_4'}>
            <img
              src={'/assets/images/temas/botones/botones-4.png'}
              className='img-temas d-inline-block align-top shadow-4 py-2 px-2'
              loading='lazy'
            />
          </MyLink>
          <MyLink to={'/temas#tema_5'}>
            <img
              src={'/assets/images/temas/botones/botones-5.png'}
              className='img-temas d-inline-block align-top shadow-4 py-2 px-2'
              loading='lazy'
            />
          </MyLink>
          <MyLink to={'/temas#tema_6'}>
            <img
              src={'/assets/images/temas/botones/botones-6.png'}
              className='img-temas d-inline-block align-top shadow-4 py-2 px-2'
              loading='lazy'
            />
          </MyLink>
          </div>
        </div> */}
    </div>
  )
}

export default resultTema
