import React, { useEffect, useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import * as edades from "./presentaciones";

const Presentacion = (props) => {
    const [currentEdad, setCurrentEdad] = useState('3-a-5');
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loading, setLoading] = useState(false);
    const edad = edades.presentaciones[currentEdad];
    const slide = edad.presentation[currentSlide]
    const currentTipText = slide.tipText;
    useEffect(() => {
        if (props.edad !== '' && props.edad !== 'edades') {
            setCurrentEdad(props.edad);
            setCurrentSlide(0);
        }
    }, [props.edad]);

    const setAnterior = () => {
        if (currentSlide > 0) {
            if(slide.slideUrl !== edad.presentation[currentSlide - 1].slideUrl){
                setLoading(true);
            }
            setCurrentSlide(currentSlide-1);
        }
    };
    const setSiguiente = () => {
        if (currentSlide + 1 < edad.presentation.length) {
            if(slide.slideUrl !== edad.presentation[currentSlide + 1].slideUrl){
                setLoading(true);
            }
            setCurrentSlide(currentSlide + 1);
        }
    };
    return (
        <div id={currentEdad} className={`sectionScroll pt-3 pb-5 section-presentation`}>
            <Container className='mt-5 pt-4'>
                <Row>
                    <Col xs={12} md={9}>
                        <Row>
                            <Col xs={12}>
                                <img
                                    src={slide.slideUrl}
                                    className='presentation'
                                    loading='lazy'
                                    onLoad={()=>{setLoading(false)}}
                                />
                            </Col>
                            <Col xs={12}>
                                <Row>
                                    <Col xs={4} className='d-grid gap-2'>
                                        <button type='button' className='btn btn-purple' onClick={() => setAnterior()} disabled={loading || currentSlide === 0}>
                                            {loading ? 'Cargando' : '< Anterior'}
                                        </button>
                                    </Col>
                                    <Col xs={4}>
                                        {`${currentSlide+1} de ${edad.presentation.length}`}
                                    </Col>
                                    <Col xs={4} className='d-grid gap-2'>
                                        <button type='button' className='btn btn-purple' onClick={() => setSiguiente()} disabled={loading || edad.presentation.length === currentSlide+1}>
                                            {loading ? 'Cargando' : 'Siguiente >'}
                                        </button>
                                    </Col>
                                </Row>
                            </Col>
                        </Row>
                    </Col>
                    <Col xs={12} md={3} className='vertical-center'>
                        <Row className="p-2">
                        {
                            currentTipText ?
                            (
                                <React.Fragment>
                                    <Col xs={6} md={12} className='p-2 tip-text text-left'>
                                        { currentTipText }
                                    </Col>
                                    <Col xs={6} md={12} className='p-2 vertical-center'>
                                        <img
                                            src='/assets/images/urnita/urnita-saludo-alfa.gif'
                                            className='urnita-edades'
                                            loading='lazy'
                                        />
                                    </Col>
                                </React.Fragment>
                            )
                            : (
                                <Col xs={12}className='p-2 vertical-center'>
                                    <img
                                        src='/assets/images/urnita/urnita-saludo-alfa.png'
                                        className='urnita-edades'
                                        loading='lazy'
                                    />
                                </Col>
                            )
                        }
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Presentacion;