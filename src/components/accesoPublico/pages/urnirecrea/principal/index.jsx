import React from "react";
import { Col } from "react-bootstrap";
import { sections } from "..";

const Principal = ({setSection}) => {
    return (
        <React.Fragment>
            <Col className='p-3' xs={12}>
                <a href='https://juegos.ine.mx' target='_blank' rel='noreferrer'>
                    <img
                    src={'/assets/images/urnirecrea/juegos_web.png'}
                    className='img-urnirecrea juegos'
                    loading='lazy'
                    />
                    <img
                    src={'/assets/images/urnirecrea/juegos_mobil.png'}
                    className='img-urnirecrea juegos-small'
                    loading='lazy'
                    />
                </a>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <button className='button-section' onClick={() => {setSection(sections.libros)}}>
                    <img
                        src={'/assets/images/urnirecrea/libros.png'}
                        className='img-urnirecrea'
                        loading='lazy'
                    />
                </button>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <button className='button-section' onClick={() => {setSection(sections.videos)}}>
                    <img
                        src={'/assets/images/urnirecrea/videos_entrevistas.png'}
                        className='img-urnirecrea'
                        loading='lazy'
                    />
                </button>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <button className='button-section' onClick={() => {setSection(sections.palabras)}}>
                    <img
                    src={'/assets/images/urnirecrea/mapas_palabras.png'}
                    className='img-urnirecrea'
                    loading='lazy'
                    />
                </button>
            </Col>
            <Col className='p-3' xs={12} md={6}>
                <button className='button-section' onClick={() => {setSection(sections.descargable)}}>
                    <img
                        src={'/assets/images/urnirecrea/material_descargable.png'}
                        className='img-urnirecrea'
                        loading='lazy'
                    />
                </button>
            </Col>
        </React.Fragment>
    );
}

export default Principal;