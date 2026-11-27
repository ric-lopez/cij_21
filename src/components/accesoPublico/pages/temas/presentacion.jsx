import React, { useEffect, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import * as temas from './presentaciones';
import { HashLink as MyLink } from 'react-router-hash-link'
import { ArrowUpCircle, Play } from 'react-bootstrap-icons'
import Popup from '../../structure/popup';
import VideoTema from './videotema';

const Presentacion = (props) => {
    const [showVideo, setShowVideo] = useState(false);
    const [currentTema, setCurrentTema] = useState('tema_1');
    const [currentSlide, setCurrentSlide] = useState(0);
    const [loading, setLoading] = useState(false);
    const tema = temas.presentaciones[currentTema];
    const slide = tema.presentation[currentSlide]
    const currentTipText = slide.tipText;
    useEffect(() => {
        if (props.tema !== '' && props.tema !== 'temas') {
            setCurrentTema(props.tema);
            setCurrentSlide(0);
        }
    }, [props.tema]);

    useEffect(() => {
        if (props.tema !== '' && props.tema !== 'temas') {
            setTimeout(() => {
                setShowVideo(true);
            }, 600);
        }
    }, [currentTema]);

    const setAnterior = () => {
        if (currentSlide > 0) {
            if(slide.slideUrl !== tema.presentation[currentSlide - 1].slideUrl){
                setLoading(true);
            }
            setCurrentSlide(currentSlide-1);
        }
    };
    const setSiguiente = () => {
        if (currentSlide + 1 < tema.presentation.length) {
            if(slide.slideUrl !== tema.presentation[currentSlide + 1].slideUrl){
                setLoading(true);
            }
            setCurrentSlide(currentSlide + 1);
        }
    };
    return (
        <div id={currentTema} className={`sectionScroll pt-3 pb-5 section-presentation`}>
            <Container className='mt-5 pt-4'>
                <Row>
                    <Col xs={3}>
                        <MyLink to={'#temas'} className='link-inicio'>
                            <ArrowUpCircle />
                        </MyLink>  
                    </Col>
                    <Col xs={6}><h3>{tema.name}</h3></Col>
                    <Col xs={3}>
                        <button type='button' className='btn btn-success mb-1' onClick={() => setShowVideo(true)}>
                        <Play />
                            Video
                        </button>
                    </Col>
                    <Col xs={12} md={9}>
                        <Row>
                            <Col xs={12}>
                                <img
                                    src={slide.slideUrl}
                                    className='presentation'
                                    loading='lazy'
                                    onLoad={()=>{
                                        setLoading(false);
                                    }}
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
                                        {`${currentSlide+1} de ${tema.presentation.length}`}
                                    </Col>
                                    <Col xs={4} className='d-grid gap-2'>
                                        <button type='button' className='btn btn-purple' onClick={() => setSiguiente()} disabled={loading || tema.presentation.length === currentSlide+1}>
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
                                            className='urnita-temas'
                                            loading='lazy'
                                        />
                                    </Col>
                                </React.Fragment>
                            )
                            : (
                                <Col xs={12}className='p-2 vertical-center'>
                                    <img
                                        src='/assets/images/urnita/urnita-saludo-alfa.png'
                                        className='urnita-temas'
                                        loading='lazy'
                                    />
                                </Col>
                            )
                        }
                        </Row>
                    </Col>
                </Row>
            </Container>
            <Popup
				show={showVideo}
				handleClose={()=> {
					setShowVideo(false);
				}}
				title={tema.name}
                verticalAlign
			>
				<VideoTema tema={currentTema} closeModal={() => {setShowVideo(false)}}/>
			</Popup>
        </div>
    );
};

export default Presentacion;