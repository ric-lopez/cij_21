import React from "react";
import { Row, Col } from "react-bootstrap";
import { ArrowLeftCircle } from 'react-bootstrap-icons'
import { HashLink as MyLink } from 'react-router-hash-link';

const Introduccion = (props) => {
	const getSelectedClass = (edad) => {
		if (edad === props.edad)
			return 'selected';
		return '';
	}
	return (
		<div id='edades' className={`sectionScroll pt-5 pb-5 section-introduccion`}>
			<div className='py-3'></div>
			<div className='div-link-inicio'>
				<Row className='px-4'>
					<Col xs={1}>
						<a href='/' className='link-inicio'>
							<ArrowLeftCircle />
						</a>
					</Col>
					<Col xs={10}>
						<h1 className='text-title '>
							Resultados por edad
						</h1>
					</Col>
				</Row>
			</div>
			<Row className='px-3 vertical-children edades'>
				<Col className='py-2' xs={6} md={3}>
					<MyLink to={'/edades#3-a-5'} onClick={()=> {props.setEdad('3-a-5')}}>
						<img
						src={'/assets/images/edades/botones/3-a-5.png'}
						className={`img-edades d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('3-a-5')}`}
						loading='lazy'
						/>
					</MyLink>
				</Col>
				<Col className='py-2' xs={6} md={3}>
					<MyLink to={'/edades#6-a-9'} onClick={()=> {props.setEdad('6-a-9')}}>
						<img
						src={'/assets/images/edades/botones/6-a-9.png'}
						className={`img-edades d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('6-a-9')}`}
						loading='lazy'
						/>
					</MyLink>
				</Col>
				<Col className='py-2' xs={6} md={3}>
					<MyLink to={'/edades#10-a-13'} onClick={()=> {props.setEdad('10-a-13')}}>
						<img
						src={'/assets/images/edades/botones/10-a-13.png'}
						className={`img-edades d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('10-a-13')}`}
						loading='lazy'
						/>
					</MyLink>
				</Col>
				<Col className='py-2' xs={6} md={3}>
					<MyLink to={'/edades#14-a-17'} onClick={()=> {props.setEdad('14-a-17')}}>
						<img
						src={'/assets/images/edades/botones/14-a-17.png'}
						className={`img-edades d-inline-block align-top img-fluid shadow-4 ${getSelectedClass('14-a-17')}`}
						loading='lazy'
						/>
					</MyLink>
				</Col>
			</Row>
		</div>
	);
};

export default Introduccion;