import React from 'react'
import './resultEdades.css'
import {Row, Col } from 'react-bootstrap'
import { ArrowUpCircle } from 'react-bootstrap-icons'
import { HashLink as MyLink } from 'react-router-hash-link';

const resultTema = () => {
  return (
    <div id='resultados_por_edad' className='sectionScroll section-edad pt-5 pb-5' >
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
              Resultados por edad
            </h1>
          </Col>
        </Row>
      </div>
      <Row className='px-2 vertical-children edades'>
        <Col className='py-2' xs={6} md={3}>
          <MyLink to={'/edades#3-a-5'}>
            <img
              src={'/assets/images/edades/botones/3-a-5.png'}
              className='img-edades d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} md={3}>
          <MyLink to={'/edades#6-a-9'}>
            <img
              src={'/assets/images/edades/botones/6-a-9.png'}
              className='img-edades d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} md={3}>
          <MyLink to={'/edades#10-a-13'}>
            <img
              src={'/assets/images/edades/botones/10-a-13.png'}
              className='img-edades d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
        <Col className='py-2' xs={6} md={3}>
          <MyLink to={'/edades#14-a-17'}>
            <img
              src={'/assets/images/edades/botones/14-a-17.png'}
              className='img-edades d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </MyLink>
        </Col>
      </Row>
    </div>
  )
}

export default resultTema
