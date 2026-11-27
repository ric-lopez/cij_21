import React from 'react'
import { Col } from 'react-bootstrap';
import { ArrowLeftCircle } from 'react-bootstrap-icons';
import './descargables.css'

const Descargables = ({goBack}) => {
    return (
        <React.Fragment>
            <Col className='p-3' xs={12}>
                <button className='link-back button-section' onClick={() => goBack()}>
                    <img
                        src={'/assets/images/urnirecrea/material_descargable.png'}
                        className='img-urnirecrea'
                        loading='lazy'
                    />
                    <ArrowLeftCircle/> Volver
                </button>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <a className='link-section button-section' href='/assets/images/descargables/memoramas/JuegoDeMemoriaAdol.jpeg' download>
                <img
                    src={'/assets/images/descargables/memoramas/JuegoDeMemoriaAdol.jpeg'}
                    className='img-urnirecrea'
                    loading='lazy'
                />
                    Juego de memoria para adolescentes
                </a>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <a className='link-section button-section' href='/assets/images/descargables/memoramas/JuegoDeMemoriaNN.jpeg' download>
                <img
                    src={'/assets/images/descargables/memoramas/JuegoDeMemoriaNN.jpeg'}
                    className='img-urnirecrea'
                    loading='lazy'
                />
                    Juego de memoria para niños
                </a>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <a className='link-section button-section' href='https://sticker.ly/s/O5NDMC'>
                <img
                    src={'/assets/images/descargables/stickers-cij.png'}
                    className='img-urnirecrea'
                    loading='lazy'
                />
                    Stickers
                </a>
            </Col>
        </React.Fragment>
    );
}

export default Descargables;