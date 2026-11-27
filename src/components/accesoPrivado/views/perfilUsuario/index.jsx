import React, { useState, useEffect } from 'react'
import {
  Button,
  Card,
  Form,
  Container,
  Row,
  Col,
} from "react-bootstrap";
import { updateAction, cleanUser } from "../../../../actions/userActions";
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Alert from "../alert";
import ActualizacionImagen from '../actualizacionImagen';
import Popup from '../../../accesoPublico/structure/popup';
import { getApiUrl } from '../../../../actions/helper';

const userProfile = () => {
  
  const userLogin = useSelector((state) => state.userLogin);
  const [userInfo, setUserInfo]  = useState(userLogin.userInfo);
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (!userInfo || userInfo === null){
      navigate("/login");
      setUserInfo({});
    }else{
      navigate("/admin/user");
    }
  }, [userInfo]);

  const [entidad, setEntidad] = useState("");
  const [ip, setIP] = useState("");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [primerApellido, setPrimerApellido] = useState("");
  const [segundoApellido, setSegundoApellido] = useState("");
  const [grado, setGrado] = useState("");
  const [telefono_lada, setLada] = useState("");
  const [telefono_num, setNumero] = useState("");
  const [telefono_ext, setExtension] = useState("");
  const [imagenHash, setImagenHash] = useState(Date.now());
  const id = userInfo.id;

  const dispatch = useDispatch();
  const userUpdate = useSelector((state) => state.userUpdate);
  const { error, success } = userUpdate;
  useEffect(() => {
    if (error || success) {
      setTimeout(() => {
        dispatch(cleanUser());
      }, 5100);
      setUserInfo(userUpdate.userInfo);
    }
  }, [error, success]);

  const submitHandler = async (e) => {
    e.preventDefault();
    dispatch(updateAction({id, entidad, ip, email, grado, nombre, primerApellido, segundoApellido, telefono_lada, telefono_num, telefono_ext}));
  };
  return (
    <Container fluid>
        <Row>
          <Col md="8">
            <Card>
              <Card.Header>
                <Card.Title as="h4">Editar Perfil</Card.Title>
              </Card.Header>
              <Card.Body>
                <Form onSubmit={submitHandler}>
              {success && (
                <Alert variant="success">
                  ¡Perfil actualizado con exito!
                </Alert>
              )}
              {error && <Alert variant="danger">{error}</Alert>}
                  <Row>
                    <Col className="pr-1" md="5">
                      <Form.Group>
                        <label>Entidad-Distrito</label>
                        <Form.Control
                          defaultValue={userInfo.entidad+'-'+userInfo.distrito}
                          type="text"
                          disabled
                          onChange={(e) => setEntidad(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className="px-1" md="3">
                      <Form.Group>
                        <label>IP</label>
                        <Form.Control
                          defaultValue={userInfo.ip}
                          placeholder="IP"
                          type="text"
                          //disabled
                          onChange={(e) => setIP(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="4">
                      <Form.Group>
                        <label htmlFor="exampleInputEmail1">
                          Correo Electronico
                        </label>
                        <Form.Control
                          defaultValue={userInfo.email}
                          placeholder="Email"
                          type="email"
                          //disabled
                          onChange={(e) => setEmail(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>
                  <div className='py-3'></div>
                  <Row>
                  <Col className="pr-1" md="4">
                      <Form.Group>
                        <label>Grado</label>
                        <Form.Control
                          defaultValue={userInfo.grado}
                          placeholder="Grado"
                          type="text"
                          onChange={(e) => setGrado(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className="pr-1" md="8">
                      <Form.Group>
                        <label>Nombre</label>
                        <Form.Control
                          defaultValue={userInfo.nombre}
                          placeholder="Nombre"
                          type="text"
                          onChange={(e) => setNombre(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="6">
                      <Form.Group>
                        <label>Primer Apellido</label>
                        <Form.Control
                          defaultValue={userInfo.primerApellido}
                          placeholder="Primer Apellido"
                          type="text"
                          onChange={(e) => setPrimerApellido(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className="pl-1" md="6">
                      <Form.Group>
                        <label>Segundo Apellido</label>
                        <Form.Control
                          defaultValue={userInfo.segundoApellido}
                          placeholder="Segundo Apellido"
                          type="text"
                          onChange={(e) => setSegundoApellido(e.target.value)}
                        ></Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>
                  <hr/>
                  <Card.Title as="h5">Teléfono</Card.Title>
                  <Row>
                    <Col className='pr-1' md="3">
                      <Form.Group>
                        <label>Lada</label>
                        <Form.Control
                          defaultValue={userInfo.telefono_lada}
                          placeholder="Lada"
                          type='text'
                          onChange={(e) => setLada(e.target.value)}
                        >
                        </Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className='pr-1' md="6">
                      <Form.Group>
                        <label>Número</label>
                        <Form.Control
                          defaultValue={userInfo.telefono_num}
                          placeholder="Número"
                          type='text'
                          onChange={(e) => setNumero(e.target.value)}
                        >
                        </Form.Control>
                      </Form.Group>
                    </Col>
                    <Col className='pr-1' md="3">
                      <Form.Group>
                        <label>Extensión</label>
                        <Form.Control
                          defaultValue={userInfo.telefono_ext}
                          placeholder="Extensión"
                          type='text'
                          onChange={(e) => setExtension(e.target.value)}
                        >
                        </Form.Control>
                      </Form.Group>
                    </Col>
                  </Row>
                  <div className='py-3'></div>
                  <Button
                    className="btn-fill pull-right"
                    type="submit"
                    variant="info"
                  >
                    Actualizar Perfil
                  </Button>
                  <div className="clearfix"></div>
                </Form>
              </Card.Body>
            </Card>
          </Col>
          <Col md="4">
            <Card className="card-user">
              <div className="card-image">
              </div>
              <Card.Body>
                <div className="author">
                  <a href="#" onClick={(e) => e.preventDefault()}>
                    <img
                      alt="..."
                      className="avatar border-gray"
                      src={(`${location.protocol}//${getApiUrl()}/img/user/${userInfo.id}?${imagenHash}` || '/assets/images/urnita/urnita-frente.png')}
                    ></img>
                    <h5 className="title">{userInfo.grado+ ' ' + userInfo.nombre + ' ' + userInfo.primerApellido + ' ' + userInfo.segundoApellido}</h5>
                  </a>
                  <p className="description">{userInfo.email}</p>
                </div>
                <p className="description text-center">
                  {userInfo.entidad+'-'+userInfo.distrito}
                </p>
              </Card.Body>
              <hr></hr>
              <div className="button-container mr-auto ml-auto">
                <Button className='btn-simple btn-icon' variant='link' onClick={()=>{setShowModal(true)}} >
                  Cambiar Imagen
                </Button>
                <Popup
                  show={showModal}
                  handleClose={()=> {
                    setShowModal(false);
                    setImagenHash(Date.now());
                  }}
                  title=''
                >
                  <ActualizacionImagen id={id} />
                </Popup>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
  )
  
}

export default userProfile