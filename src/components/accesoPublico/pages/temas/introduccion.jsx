import React from "react";
import { Row, Col } from "react-bootstrap";
import { ArrowLeftCircle } from 'react-bootstrap-icons'
import { HashLink as MyLink } from 'react-router-hash-link';

const Introduccion = (props) => {
	const getSelectedClass = (tema) => {
		if (tema === props.tema)
			return 'selected';
		return '';
	}
	return (
		<div id='temas' className={`sectionScroll pt-5 pb-5 section-introduccion`}>
			<div className='div-link-inicio'>
			<div className='py-3'></div>
				<Row className='px-4'>
					<Col xs={1}>
						<a href='/' className='link-inicio'>
							<ArrowLeftCircle />
						</a>
					</Col>
					<Col xs={10}>
						<h1 className='text-title '>
							Resultados por tema
						</h1>
					</Col>
				</Row>
			</div>
			<Row className='vertical-children temas'>
				<Col className='py-4' xs={4}>
				<MyLink to={'/temas#tema_1'} onClick={()=> {props.setTema('tema_1')}}>
					<img
					src={'/assets/images/temas/botones/botones-1.png'}
					className={`img-temas d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('tema_1')}`}
					loading='lazy'
					/>
				</MyLink>
				</Col>
				<Col className='py-4' xs={4} md={4}>
				<MyLink to={'/temas#tema_2'} onClick={()=> {props.setTema('tema_2')}}>
					<img
					src={'/assets/images/temas/botones/botones-2.png'}
					className={`img-temas d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('tema_2')}`}
					loading='lazy'
					/>
				</MyLink>
				</Col>
				<Col className='py-4' xs={4} md={4}>
				<MyLink to={'/temas#tema_3'} onClick={()=> {props.setTema('tema_3')}}>
					<img
					src={'/assets/images/temas/botones/botones-3.png'}
					className={`img-temas d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('tema_3')}`}
					loading='lazy'
					/>
				</MyLink>
				</Col>
				<Col className='py-4' xs={4} md={4}>
				<MyLink to={'/temas#tema_4'} onClick={()=> {props.setTema('tema_4')}}>
					<img
					src={'/assets/images/temas/botones/botones-4.png'}
					className={`img-temas d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('tema_4')}`}
					loading='lazy'
					/>
				</MyLink>
				</Col>
				<Col className='py-4' xs={4} md={4}>
				<MyLink to={'/temas#tema_5'} onClick={()=> {props.setTema('tema_5')}}>
					<img
					src={'/assets/images/temas/botones/botones-5.png'}
					className={`img-temas d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('tema_5')}`}
					loading='lazy'
					/>
				</MyLink>
				</Col>
				<Col className='py-4' xs={4} md={4}>
				<MyLink to={'/temas#tema_6'} onClick={()=> {props.setTema('tema_6')}}>
					<img
					src={'/assets/images/temas/botones/botones-6.png'}
					className={`img-temas d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('tema_6')}`}
					loading='lazy'
					/>
				</MyLink>
				</Col>
			</Row>
		</div>
	);
};

export default Introduccion;