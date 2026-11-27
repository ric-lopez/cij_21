import React, { useEffect, useRef, useState } from 'react'
import {
  Card,
  Table,
  Container,
  Row,
  Col,
  OverlayTrigger,
  Popover,
  Button,
  Accordion,
} from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { getAccions, deleteAccion, getMesasDeliberacion, getCumplimientoByCompromiso } from "../../../../actions/accionActions";
import { Pencil, Trash } from 'react-bootstrap-icons'
import { Link } from "react-router-dom";
import { logoutAction } from '../../../../actions/userActions';
import Popup from '../../../accesoPublico/structure/popup';
import Accion from './accion';
import SelectModulo from './selectModulo';
import SelectCompromiso from './selectCompromiso';
import { formatos, formatosDeForms } from '../creacionAccion/formatos';

const ListaSimple = ( {tipoFormato, onChange, paramCompromiso } ) => {
	const [ currentAccion, setCurrentAccion ] = useState(null);
	const [ showModal, setShowModal ] = useState(null);
	const [idCompromiso, setIDCompromiso ] = useState(null);
  const { userInfo } = useSelector((state) => state.userLogin);
  const { accions, error } = useSelector((state) => {
    return state.accionList;
  });
  
  const { compromisos } = useSelector((state) => state.accionListCompromisos);
  const refContainer = useRef(null);

  const dispatch = useDispatch();
  useEffect(()=> {
    if (userInfo) {
      refContainer.current.parentElement.parentElement.scrollTop = 0;
      dispatch(getAccions());
    } else {
      redirectToMainPage();
    }
  },[]);

  useEffect(()=> {
    if (userInfo) {
      dispatch(getMesasDeliberacion());
    }
  },[]);
  useEffect(()=> {
    if (userInfo) {
      dispatch(getCumplimientoByCompromiso());
    }
  },[]);
  useEffect(()=> {
	if(typeof paramCompromiso === 'string' || typeof paramCompromiso === 'number' ){
		const comp = parseInt(paramCompromiso)
		setIDCompromiso(comp);
	}else{
		if (paramCompromiso?.paramCompromiso) {
			setIDCompromiso(paramCompromiso.paramCompromiso);
		}else{
			setIDCompromiso(null);
		}
	}
  },[paramCompromiso]);

  useEffect(() => {
    if (error) {
      dispatch(logoutAction());
      redirectToMainPage();
    }
  },[error]);

  const redirectToMainPage = () => window.location.href = '/';

  if (!userInfo) {
    redirectToMainPage();
  }

  const deleteAccionHandler = (accion) => {
    document.body.click();
    dispatch(deleteAccion(accion));
  }

	const showAccion = (accion) => {
		setCurrentAccion(accion);
		setShowModal(true);
	}

	const getMesasCompromiso = (value) => {
		if(value === 'NO_SELECCIONADO'){
			
			setIDCompromiso(null);
			return accions;
		}else{
			const compromiso = compromisos?.find( compromiso => parseInt(compromiso.id_compromiso) === parseInt(value) );
			if(compromiso.mesas){
				return {id_compromiso: compromiso.id_compromiso, formato: 'CUMPLIMIENTO', acciones: compromiso?.mesas, nombre_accion: compromiso.nombre_accion};
			}else{
				return null;
			}
		}
	}
	const getNombreAccion = (formato) => {
		if(formato !== undefined){
			if(formato === 'DEVOLUCION' || formato === 'TALLERES'){
				return formatosDeForms[formato].nombre_lista;
			}else{
				return formatos[formato].nombre_lista;
			}
		}else{
			return null;
		}
	}

	const Cumplimientos = ({compromiso, accion, indexValue}) =>{
		if(accion === undefined){
			return null;
		}else{
			const cumplimientos = compromiso === null && accion !== null ? accion : getMesasCompromiso(compromiso);
			const placement = 'top';

			return(
			cumplimientos.acciones.length > 0 ?
			<Accordion>
				<Accordion.Item eventKey={indexValue}>
					<Accordion.Header> {getNombreAccion(cumplimientos.formato)} {cumplimientos.nombre_accion ? cumplimientos.nombre_accion : cumplimientos.acciones[0].compromiso.nombre_accion} {cumplimientos.acciones[0].fecha_reunion}
					</Accordion.Header>
					<Accordion.Body>
					<Table className="table-hover table-striped">
						<tbody >
				{ cumplimientos.acciones.map((cumplimiento, index) => {
					return(
						<tr className="tr-cumplimientos" key={index}>
							<td className="col-md-1 td-cumplimientos" >
								<OverlayTrigger
									trigger="click"
									placement={placement}
									rootClose
									overlay={
										<Popover id={`popover-positioned-${placement}`}>
											<Popover.Header as="h3">¡Advertencia!</Popover.Header>
											<Popover.Body>
												<strong>¿Confirma que desea borrar esta accion?</strong>
												<br />
												El cambio será irreversible.
												<br /><br />
												<Row>
													<Col xs={6} className='d-grid gap-2'>
														<Button type='button' variant='outline-primary' onClick={()=>{document.body.click()}}>Cancelar</Button>
													</Col>
													<Col xs={6} className='d-grid gap-2'>
														<Button type='button' variant='danger' onClick={() => deleteAccionHandler(cumplimiento)}>Borrar</Button>
													</Col>
												</Row>
											</Popover.Body>
										</Popover>
									}
								>
									<Button variant='ligth'>
										<Trash color='#0c63e4' />
									</Button>
								</OverlayTrigger>
							</td>
							<td className="col-md-1 td-cumplimientos">
								<Link to={`/admin/creacion?accion=${cumplimiento.id}`}>
									<Pencil />
								</Link>
							</td>
							<td className="col-md-8 td-cumplimientos" onClick={() => {showAccion(cumplimiento)}}>{getNombreAccion(cumplimiento.formato)}</td>
							<td className="col-md-2 td-cumplimientos" onClick={() => {showAccion(cumplimiento)}}>{cumplimiento.fecha_reunion}</td>
							<td className="col-md-1 td-cumplimientos" onClick={() => {showAccion(cumplimiento)}}>{cumplimiento.nombre_mspen}</td>
						</tr>
					)
				})
				}
				</tbody>
				</Table>
				</Accordion.Body>
				</Accordion.Item>
			</Accordion>
			: null
			)
		}
	}

  return (
    <Container fluid ref={refContainer}>
			<Row>
				<Col md="12">
					<Card className="strpied-tabled-with-hover">
						<Card.Body className="table-full-width table-responsive px-0">
							<SelectModulo onChange={onChange} tipoFormato={tipoFormato} />
							<br/>
							{ tipoFormato === 'CUMPLIMIENTO' ?
								<div>
								<SelectCompromiso onChange={(event) => setIDCompromiso(event.target.value)} compromiso={idCompromiso} />
								</div>
							:
								null
							}
							<Table className="table-hover table-striped">
								<thead>
									<tr>
										<th className="border-0"><Trash /></th>
										<th className="border-0">Editar</th>
										<th className="border-0">Tipo</th>
										<th className="border-0">Fecha</th>
										<th className="border-0">Convocante</th>
									</tr>
								</thead>
								<tbody>
									
									{	idCompromiso && idCompromiso !== 'NO_SELECCIONADO' && tipoFormato === 'CUMPLIMIENTO'  ?
											<tr>
											<td colSpan="5">
												<Cumplimientos compromiso={idCompromiso} accion={null} indexValue={0}/>
											</td>
											</tr>	
										:
										accions?.map((accion, index) => {
										if(accion !== undefined){
											if (tipoFormato === 'NO_SELECCIONADO' || accion.formato === tipoFormato){
											const placement = 'top';
											return (
												accion.formato === 'CUMPLIMIENTO' ?
												<tr>
													<td colSpan="5">
														<Cumplimientos compromiso={null} accion={accion} indexValue={index} />
													</td>
												</tr>
												:
												<tr key={index}>
													<td>
														<OverlayTrigger
															trigger="click"
															placement={placement}
															rootClose
															overlay={
																<Popover id={`popover-positioned-${placement}`}>
																	<Popover.Header as="h3">¡Advertencia!</Popover.Header>
																	<Popover.Body>
																		<strong>¿Confirma que desea borrar esta accion?</strong>
																		<br />
																		El cambio será irreversible.
																		<br /><br />
																		<Row>
																			<Col xs={6} className='d-grid gap-2'>
																				<Button type='button' variant='outline-primary' onClick={()=>{document.body.click()}}>Cancelar</Button>
																			</Col>
																			<Col xs={6} className='d-grid gap-2'>
																				<Button type='button' variant='danger' onClick={() => deleteAccionHandler(accion)}>Borrar</Button>
																			</Col>
																		</Row>
																	</Popover.Body>
																</Popover>
															}
														>
															<Link to='#'>
																<Trash />
															</Link>
														</OverlayTrigger>
													</td>
													<td>
														{/* { accion.formato === 'REGISTRO_ACTOS' ? null : */}
														<Link to={`/admin/creacion?accion=${accion.id}`}>
															<Pencil />
														</Link>
														{/* } */}
													</td>
													<td onClick={() => {showAccion(accion)}}>{getNombreAccion(accion.formato)}</td>
													<td onClick={() => {showAccion(accion)}}>{accion.fecha_reunion}</td>
													<td onClick={() => {showAccion(accion)}}>{accion.nombre_mspen}</td>
												</tr>
											)
											}
										}
										})
									}
								</tbody>
							</Table>
						</Card.Body>
					</Card>
				</Col>
			</Row>
			<Popup
				show={showModal}
				handleClose={()=> {
					setShowModal(false);
				}}
				title='Acción'
			>
				<Accion accion={currentAccion} setShowModal={setShowModal} />
			</Popup>
		</Container>
  )
}

export default ListaSimple;