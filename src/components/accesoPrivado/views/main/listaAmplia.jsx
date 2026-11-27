import React, { useEffect, useRef, useState } from 'react';
import {
  Card,
  Table,
  Container,
  Row,
  Col,
  Form,
  Accordion,
} from "react-bootstrap";
import { useDispatch, useSelector } from 'react-redux';
import { getAllAccions } from "../../../../actions/accionActions";
// import { logoutAction } from '../../../../actions/userActions';
import Popup from '../../../accesoPublico/structure/popup';
import Accion from './accion';
import ListaSimple from './listaSimple';
import { formatos, formatosDeForms } from '../creacionAccion/formatos';


const DEFAULT = 'Selecciona un nivel';
const PROPIAS = 'Propias';
const LOCALES = 'Locales';
const DISTRITALES = 'Distritales';

const tipoAccion = {
  ine: {
    opciones: [
      DEFAULT,
      PROPIAS,
      LOCALES,
      DISTRITALES
    ]
  },
  local: {
    opciones: [
      DEFAULT,
      PROPIAS,
      DISTRITALES
    ]
  },
  admin: {
    opciones: [
      DEFAULT,
      PROPIAS,
      LOCALES,
      DISTRITALES
    ]
  },
}

const estados = [
  'Selecciona un estado',
  'Aguascalientes',
  'Baja California',
  'Baja California Sur',
  'Campeche',
  'Coahuila',
  'Colima',
  'Chiapas',
  'Chihuahua',
  'Ciudad de México',
  'Durango',
  'Guanajuato',
  'Guerrero',
  'Hidalgo',
  'Jalisco',
  'Estado de México',
  'Michoacán',
  'Morelos',
  'Nayarit',
  'Nuevo León',
  'Oaxaca',
  'Puebla',
  'Querétaro',
  'Quintana Roo',
  'San Luis Potosí',
  'Sinaloa',
  'Sonora',
  'Tabasco',
  'Tamaulipas',
  'Tlaxcala',
  'Veracruz',
  'Yucatán',
  'Zacatecas'
];

const ListaAmplia = (paramCompromiso) => {
	const [ currentAccion, setCurrentAccion ] = useState(null);
	const [ showModal, setShowModal ] = useState(null);
  const [ secciones, setSecciones ] = useState([]);
  const [ nivel, setNivel ] = useState(DEFAULT);
  const [ estado, setEstado ] = useState(null);
  
  const [formatoModulo, setFormatoModulo] = useState('NO_SELECCIONADO');
  const [formatoEstado, setFormatoEstado] = useState('NO_SELECCIONADO');
  const formatosKeys = Object.keys(formatos);

  const { userInfo } = useSelector((state) => state.userLogin);
  const { accions, error } = useSelector((state) => {
      return state.accionList;
  });
   
  const refContainer = useRef(null);

  const dispatch = useDispatch();
  useEffect(()=> {
    if (nivel === LOCALES || nivel === DISTRITALES) {
      if (userInfo) {
        refContainer.current.parentElement.parentElement.scrollTop = 0;
        let currentEstado = estado;
        let tipoListado = 'local';
        if (nivel === DISTRITALES) {
          tipoListado = 'distrito';
        }
        if (userInfo.prioridad === 'local') {
          currentEstado = userInfo.clave_entidad;
        }
        if (currentEstado) {
          dispatch(getAllAccions(tipoListado, currentEstado));
        }
      } else {
        redirectToMainPage();
      }
    } 
  },[nivel, estado]);

  useEffect(() => {
    console.log(accions);
    console.log(error);
    const newActions = accions ? [...accions] : [];
    //console.log(newActions);
    if (newActions.length === 1) {
      newActions[0].open = true;
    }
    setSecciones(newActions);
  }, [accions]);

  useEffect(()=>{
    if (nivel === PROPIAS && estado !== null) {
      setEstado(null);
    }
  }, [nivel]);

  useEffect(() =>{
    if(paramCompromiso.paramCompromiso && nivel === DEFAULT ){
      setNivel(PROPIAS);
      setFormatoModulo('CUMPLIMIENTO');
    }else{
      if(paramCompromiso.paramCompromiso && nivel === PROPIAS){
        setFormatoModulo('CUMPLIMIENTO');
      }
    }
  }, [paramCompromiso])


  const redirectToMainPage = () => window.location.href = '/';

  if (!userInfo) {
    redirectToMainPage();
  }
  const toggleSeccion = index => {
    setSecciones(secciones.map((seccion, i) => {
      if (i === index) {
        seccion.open = !seccion.open
      } else {
        seccion.open = false;
      }
      return seccion;
    }))
  }
  /* verifica que se contengan acciones del tipo dado */
  const isTypeAccion = (acciones, tipo) => {
    //console.log(acciones, tipo);
    if(acciones && tipo){
      if(tipo === 'NO_SELECCIONADO'){
        return true
      }
      for(let mi_accion of acciones){
        if(mi_accion !== undefined){
          if(mi_accion.formato === tipo){
            return true
          }
        }
      }
      return false
    }else{
      return false
    }

  }
	const showAccion = (accion) => {
    setCurrentAccion(accion);
		setShowModal(true);
	}
  const getNombreAccion = (formato) => {
    if(formato === 'DEVOLUCION' || formato === 'TALLERES'){
			return formatosDeForms[formato].nombre_lista;
		}else{
			return formatos[formato].nombre_lista;
		}
	}
  const Seccion = ({seccion, index, toggleSeccion, formatoSelect}) => {
		const number = index+1;
		return (
      <div
        className={"faq " + (seccion.open ? 'open' : '')}
        key = {index}
      >
        <div className="faq-question" id={number} onClick={() => toggleSeccion(index)}>
          <h5>
            Acciones de {seccion.seccion}
          </h5>
        </div>
        <div className="faq-answer">
          <Table className="table-hover table-striped">
            <thead>
              <tr>
                <th className="border-0">Tipo</th>
                <th className="border-0">Fecha</th>
                <th className="border-0">Convocante</th>
              </tr>
            </thead>
            <tbody>
              {
                seccion.accions?.map((accion, index) => {
                  if (formatoSelect === 'NO_SELECCIONADO' || accion.formato === formatoSelect){
                    return ( 
                      accion.formato === 'CUMPLIMIENTO' ?
												<tr>
													<td colSpan="5">
													<Accordion >
														<Accordion.Item eventKey={index} key={index}>
															<Accordion.Header> {getNombreAccion(accion.formato)} {accion.nombre_accion} {accion.acciones[0].fecha_reunion} </Accordion.Header>
															<Accordion.Body>
															<table>
																<tbody >
                                  {accion.acciones?.map((cumplimiento, index) => {
                                    return(
                                      <tr key={index} className="tr-cumplimientos">
                                        <td className="col-md-8 td-cumplimientos" onClick={() => {showAccion(cumplimiento)}}>{getNombreAccion(cumplimiento.formato)}</td>
                                        <td className="col-md-2 td-cumplimientos" onClick={() => {showAccion(cumplimiento)}}>{cumplimiento.fecha_reunion}</td>
                                        <td className="col-md-1 td-cumplimientos" onClick={() => {showAccion(cumplimiento)}}>{cumplimiento.nombre_mspen}</td>
                                      </tr>
                                    )
                                  })
                                  }
                                </tbody>
                              </table>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                          </td>
                        </tr>
                      :
                      <tr key={index} onClick={() => {showAccion(accion)}}>
                        <td>{getNombreAccion(accion.formato)}</td>
                        <td>{accion.fecha_reunion}</td>
                        <td>{accion.nombre_mspen}</td>
                      </tr>
                    )
                  }
                })
              }
            </tbody>
          </Table>
        </div>
      </div>
		);
	}

  const ListaSeccionada = () => {
    
    return (
      <Row>
				<Col md="12">
					<Card className="strpied-tabled-with-hover">
						<Card.Body className="table-full-width table-responsive px-0">
              <div className="faqs accions">
                <Form.Select
                  aria-label='Seleccina un módulo'
                  onChange={(event) => setFormatoEstado(event.target.value)}
                  value={ formatoEstado }
                  //disabled={nivel === 'Propias' ? true : undefined}
                >
                  <option value={"NO_SELECCIONADO"}>
                    Selecciona un módulo
                  </option>
                  {
                    formatosKeys.map((key, index) => {
                      const modulo = formatos[key];
                      return (<option key={index} value={key}>
                        {modulo.nombre}
                      </option>)
                    })
                  }
                </Form.Select>
                {

                  secciones?.map((seccion, index) => {
                    if(seccion !== undefined){
                      return (
                        (isTypeAccion(seccion.accions, formatoEstado) 
                        ? 
                        <div key={index} >
                          <Seccion seccion={seccion} index={index} toggleSeccion={toggleSeccion} formatoSelect={formatoEstado} />
                          <hr className="hr-line" />
                        </div>
                        : null
                        )
                      );
                    }
                  })
                }
              </div>
						</Card.Body>
					</Card>
				</Col>
			</Row>
    );
  }

  return (
    <Container fluid ref={refContainer}>
      <Form.Select
        aria-label='Selecciona el nivel'
        onChange={(event) => setNivel(event.target.value)}
        value={paramCompromiso.paramCompromiso && nivel === DEFAULT ? PROPIAS : nivel }
      >
        {
          tipoAccion[userInfo.prioridad]?.opciones.map((opcion, index) => {
            return (<option key={index} value={opcion}>
              {opcion}
            </option>)
          })
        }
      </Form.Select>
      <br />
      {
        nivel === PROPIAS
        ?
          <React.Fragment>
            <div className='select-tipos' />
            <ListaSimple onChange={(event) => setFormatoModulo(event.target.value)} tipoFormato={formatoModulo} paramCompromiso={paramCompromiso}/>
          </React.Fragment>
        : <React.Fragment>
          {
            userInfo.prioridad === 'local'
            ? <ListaSeccionada />
            : <React.Fragment>
              {
                nivel !== DEFAULT &&
                <Form.Select
                  aria-label='Selecciona el estado'
                  onChange={(event) => setEstado(event.target.value)}
                >
                  {
                    estados.map((opcion, index) => {
                      return (<option key={index} value={index}>
                        {opcion}
                      </option>)
                    })
                  }
                </Form.Select>
              }
              
              <br/>
            </React.Fragment>
          }
        </React.Fragment>
      }
      {
        nivel !== PROPIAS && userInfo.prioridad !== 'local' && estado && (
          <ListaSeccionada />
        )
      }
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

export default ListaAmplia;