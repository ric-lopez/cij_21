import React from 'react'
import { Col } from 'react-bootstrap';
import { ArrowLeftCircle } from 'react-bootstrap-icons';
import './palabras.css'

const Palabras = ({goBack}) => {
    return (
        <React.Fragment>
            <Col className='p-3' xs={12}>
                <button className='link-back button-section' onClick={() => goBack()}>
                    <img
                        src={'/assets/images/urnirecrea/mapas_palabras.png'}
                        className='img-urnirecrea'
                        loading='lazy'
                    />
                    <ArrowLeftCircle/> Volver
                </button>
            </Col>
            {
                [1,2,3,4,5,6,7,8,9,10].map(( element, index) => 
                    <Col key={index} className='p-3' xs={12} md={6}>
                        <img
                            src={`/assets/images/descargables/palabras/mapas_portal_${element}.jpg`}
                            className='img-urnirecrea'
                            loading='lazy'
                        />
                    </Col>
                )
            }
            
        </React.Fragment>
    );
}

export default Palabras;