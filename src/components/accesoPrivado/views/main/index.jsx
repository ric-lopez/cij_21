import React, {useState, useEffect} from 'react'
import ListaSimple from './listaSimple';
import ListaAmplia from './listaAmplia';
import { useDispatch, useSelector } from 'react-redux';
import './principal.css';
import { Alert, Button, Card, Col, Row } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import { PlusCircle } from 'react-bootstrap-icons';
import { cleanAccion } from '../../../../actions/accionActions';


const Main = () => {
  const { userInfo } = useSelector((state) => state.userLogin);
  const [formatoDistrito, setFormatoDistrito] = useState('NO_SELECCIONADO');
  const search = useLocation().search;
  const compromiso = new URLSearchParams(search).get('compromiso');
  const { errorD, successD } = useSelector((state) => {
      return state.accionList;
  });
  const accionCreate = useSelector((state) => state.accionCreate);
  const accionUpdate = useSelector((state) => state.accionUpdate);
  const { errorC, successC } = accionCreate;
  const { errorU, successU } = accionUpdate;
  const dispatch = useDispatch();
  useEffect(()=> {
    if(compromiso){
      console.log(compromiso);
      setFormatoDistrito('CUMPLIMIENTO');
    }
    },[compromiso]);

  useEffect(() => {
    if (errorC || successC) {
      setTimeout(() => {
        dispatch(cleanAccion("create"));
      }, 5100);
    }
  }, [errorC, successC]);
  useEffect(() => {
    if (errorU || successU) {
      setTimeout(() => {
        dispatch(cleanAccion("update"));
      }, 5100);
    }
  }, [errorU, successU]);
  useEffect(() => {
    if (errorD || successD) {
      setTimeout(() => {
        dispatch(cleanAccion("delete"));
      }, 5100);
    }
  }, [errorD, successD]);

  return (
    <React.Fragment>
      <Row>
				<Col xs={6} className='text-start'>
          {
            //userInfo.prioridad !== 'ine' &&
            <React.Fragment>
              <Link to='/admin/creacion'>
                <Button>
                  <PlusCircle />
                </Button>
                Crear nueva acción de socialización
              </Link>
            </React.Fragment>
          }
				</Col>
        <br />
        <Card className="strpied-tabled-with-hover">
						<Card.Header>
							<Card.Title as="h4">Lista de acciones de socialización</Card.Title>
							<p className="card-category">
								Acciones de {userInfo.entidad}
							</p>
						</Card.Header>
        </Card>
				{successC && (
					<Alert variant="success">
						¡Acción creada con éxito!
					</Alert>
				)}
				{ errorC && <Alert variant="danger">{ errorC }</Alert>}
				{successU && (
					<Alert variant="success">
						¡Acción editada con éxito!
					</Alert>
				)}
				{ errorU && <Alert variant="danger">{ errorU }</Alert>}
				{successD && (
					<Alert variant="success">
						¡Acción eliminada con éxito!
					</Alert>
				)}
				{ errorD && <Alert variant="danger">{ errorD }</Alert>}
      </Row>
      {
        userInfo.prioridad === 'distrito' ?
        <React.Fragment>
          {/* {console.log(formatoDistrito)} */}
          <ListaSimple 
              onChange={(event) => setFormatoDistrito(event.target.value)}
              tipoFormato={formatoDistrito}
              paramCompromiso={compromiso}
            /> 
        </React.Fragment>
        : <ListaAmplia paramCompromiso={compromiso} />
      }
    </React.Fragment>
  )
}

export default Main;