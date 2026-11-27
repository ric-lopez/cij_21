import React from 'react';
import { Card, Row, Col, Container, Form } from 'react-bootstrap';
import { getApiUrl } from '../../../../actions/helper';
import { formatos } from '../creacionAccion/formatos';
import { tipos } from '../creacionAccion';
import { Link } from 'react-router-dom';
import { FileCode, FileRuled } from 'react-bootstrap-icons';
import { useDispatch } from 'react-redux';
import {ACCION_SET_COMPROMISO_SUCCESS } from "../../../../reducers/constants/accionConstants";

const Accion = ({accion, setShowModal}) => {
	const dispatch = useDispatch();
	
	const getOpcion = (nombre_lista) => {
		if(nombre_lista === 'mesas'){
			return accion.mesa_deliberacion;	
		}
		if(nombre_lista === 'compromisos'){
			return accion.compromiso.nombre_accion;
		}else{
			return [];
		}
	}

	const getDinamicos = (campo) => {
		//console.log(accion, campo);
		const dinamicos = Object.fromEntries(Object.entries(accion).filter(([llave]) => llave.includes(campo.id)));
		console.log(dinamicos);
		// return (
		// 	Object.keys(dinamicos).forEach(key => {
		// 		<Form.Control
		// 		value={dinamicos[key]}
		// 			disabled
		// 		id={key}
		// 		type='textarea'
		// 		/>
		// 	})
		// )
		return dinamicos;
	}

	const getComponent = (campo) => {
    let element = null;
    switch (campo.tipo) {
      case tipos.SELECT:
			case tipos.ONE_CHECK:
        element = (
          <Form.Control
            value={(campo.dinamico ? getOpcion(campo.opciones) : campo.opciones[Number.parseInt(accion[campo.id])])}
			disabled
            id={campo.id}
            type='textarea'
          />
        );
        break;
			case tipos.ONE_CHECK_LAST_OPEN: {
					const value = ((campo.opciones.length - 1) === Number.parseInt(accion[campo.id])) ? accion[`${campo.id}_otro`] : campo.opciones[Number.parseInt(accion[campo.id])];
					element = (
						<Form.Control
							value={value}
							disabled
							id={campo.id}
							type='textarea'
						/>
					);
					break;
				}
      case tipos.FILE:
				element = (
					<React.Fragment>
						{	
							campo.id === 'evidencia_respuesta' ?
								accion.evidenciasRespuestas?.length > 0 ?
								accion.evidenciasRespuestas?.map((evidencia, index) => {
									return (
										<React.Fragment key={`evidencia-${index}`}>
											<Row>
												<Col md="12">
													<a href={location.protocol+"//"+getApiUrl()+"/accion/evidencia/?id_accion="+accion.id+"&name="+evidencia.ruta.split("/")[5]}>
														{evidencia.ruta.split("/")[5]}
													</a>
												</Col>
											</Row>
										</React.Fragment>
									)
								})
								: null
							:
								accion.evidencias?.length > 0 ?
								accion.evidencias?.map((evidencia, index) => {
									return (
										<React.Fragment key={`evidencia-${index}`}>
											<Row>
												<Col md="12">
													<a href={location.protocol+"//"+getApiUrl()+"/accion/evidencia/?id_accion="+accion.id+"&name="+evidencia.ruta.split("/")[5]}>
														{evidencia.ruta.split("/")[5]}
													</a>
												</Col>
											</Row>
										</React.Fragment>
									)
								})
								: null
						}
					</React.Fragment>
				);
				break;
      case tipos.DATE:
      case tipos.OPEN:
			default:
        element = (
		<React.Fragment>
			{ campo.agregable ?
				<div>
				{
				Object.keys(getDinamicos(campo)).map((keyDin, index) =>{
					// console.log(keyDin, accion[keyDin])
					return(
					<Form.Control
						value={accion[keyDin]}
									disabled
						id={keyDin}
						type='textarea'
						key={index}
					/>
					)
				})
				} 
				</div>
		:
			<Form.Control
			value={accion[campo.id]}
						disabled
			id={campo.id}
			type='textarea'
			/>
		}
		</React.Fragment>
        );
        break;
    }

    return (
      <React.Fragment>
        <Form.Group>
          <Form.Label>{campo.nombre}</Form.Label>
        </Form.Group>
        {element}
      </React.Fragment>
    );
  }

	const getMultipleChoiceValues = (campo, element) => {
		let value = '';
		if (campo.multiple) {
			const arrayValues = element[campo.id].split(';');
			arrayValues.forEach(oneValue => {
				const currentValue = ((campo.opciones.length - 1) === Number.parseInt(oneValue)) ? element[`${campo.id}_otro`] : campo.opciones[Number.parseInt(oneValue)];
				value = `${value}, ${currentValue}`;
			});
			value = value.slice(2);
		} else {
			value = (campo.tipo === tipos.ONE_CHECK_LAST_OPEN && Number.parseInt(element[campo.id]) === campo.opciones.length - 1)
			? element[`${campo.id}_otro`]
			: campo.opciones[Number.parseInt(element[campo.id])]
		}

		return (
			<React.Fragment>
				{ value }
			</React.Fragment>
		);
	}

	const linkToCumplimientos = () =>{
		//console.log(seccion, index, element);
		setShowModal(false);
	}
	const linkToFormCumplimiento = ( element) =>{
		//console.log(seccion, index, element);
		setShowModal(false);
		dispatch({ type: ACCION_SET_COMPROMISO_SUCCESS, payload: element.id_compromiso });
	}

	const getSeccion = (seccion) => {
		let element = null;
		if (seccion.multiple) {
			const values = accion[seccion.id];
			element = (
				<React.Fragment>
					{
						values?.map((element, index) => {
							return (
								<React.Fragment key={index}>
									<hr />
									<Row>
										<Col xs='10' className='text-left'>
											<b>{seccion.singular} {index + 1}:</b>
											{
												seccion.campos.map((campo, index) => {
													return (
														<div className='px-2' key={index}>
															<b>{campo.nombre}:</b>&nbsp;
															{
																campo.tipo === tipos.OPEN
																? element[campo.id]
																: getMultipleChoiceValues(campo, element)
															}
														</div>
													)
												})
											}
										</Col>
										<Col xs='2'>
											{
												seccion.id === 'compromisos' && 
												<React.Fragment>
												<Col xs={12}>
													<Link onClick={() =>{linkToCumplimientos()}} to={`?compromiso=${element.id_compromiso}`}>
														<FileCode/>
													</Link>
												</Col>
												<Link onClick={() =>{linkToFormCumplimiento(element)}} to={`/admin/creacion`}>
													<FileRuled/>
												</Link>
												</React.Fragment>
											}
										</Col>
									</Row>
								</React.Fragment>
							)
						})
					}
				</React.Fragment>
			);
		} else {
			element = (
				<React.Fragment>
					{
						seccion.campos.map((campo, index) => {
							return (
								<div key={index}>{getComponent(campo)}</div>
							)
						})
					}
				</React.Fragment>
			);
		}
		return element;
	}
	return (
		<Container fluid>
      <Row>
        <Col md="12">
          <Card>
            <Card.Header>
              <Card.Title as="h4">
								{
									formatos[accion.formato].nombre
								}
							</Card.Title>
            </Card.Header>
            <Card.Body>
							<React.Fragment>
								<Row>
									{
										formatos[accion.formato].secciones.map((seccion, index) => {
											return (
												<React.Fragment key={index}>
													<h5>{seccion.nombre}</h5>
													{getSeccion(seccion)}
												</React.Fragment>
											)
										})
									}
								</Row>
								<div className="clearfix"></div>
							</React.Fragment>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
	);
}

export default Accion;