import React from 'react'
import { useState, useEffect } from 'react';
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Form, 
  FormGroup, 
  FormLabel, 
  FormControl, 
  Button, 
} from 'react-bootstrap';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginAction } from "../../../../actions/userActions";
import ErrorMessage from "./error";
import './login_main.css';

const Login = () => {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch(); 
  const userLogin = useSelector((state) => state.userLogin);
  const { error, userInfo } = userLogin;

  useEffect(() => {
    if (userInfo){
      console.log(userInfo)
      navigate("/admin");
    }
  }, [userInfo]);

  const submitHandler = async (e) => {
    e.preventDefault();
    dispatch(loginAction(username, password)); 
  };
  
  return (
    <Container>
      <Row className="justify-content-center">
        <div className="col-xl-10 py-4">
          <Card className="border-1">
            <Row className="no-gutters">
              <Col xs={12} lg={6} className="col-lg-6">
                <div className="p-5">
                  <div className="mb-5">
                    <h3 className="h4 font-weight-bold text-theme">Inicio de sesión</h3>
                  </div>
                  <h6 className="h5 mb-0">¡Bienvenida y Bienvenido!</h6>
                  <p className="text-muted mt-2 mb-5">Ingresa tu nombre de usuario y contraseña para acceder.</p>
                  {error && <ErrorMessage variant="danger">{error}</ErrorMessage>}
                  <Form onSubmit={submitHandler}>
                    <FormGroup>
                      <FormLabel>Nombre de usuario</FormLabel>
                      <FormControl 
                        id='email' 
                        type="user"
                        value={username}
                        placeholder="Ingresa tu nombre de usuario"
                        onChange={(e) => setUserName(e.target.value)}
                        className="form-control"
                      />
                    </FormGroup>
                    <div className='py-2'></div>
                    <FormGroup className="form-group mb-5">
                      <FormLabel>Contraseña</FormLabel>
                      <FormControl
                        id='pass' 
                        type="password"
                        value={password} 
                        placeholder="Ingresa tu constraseña"
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-control"
                      />
                    </FormGroup>
                    <Button type="submit" variant="primary" className="btn">Entrar</Button>    
                  </Form>
                </div>
              </Col>
              <Col lg={6} className="col-lg-6 d-none d-lg-inline-block">        
                <div className="account-block rounded-right"></div>
              </Col>
            </Row>
          </Card>
        </div>
      </Row>
    </Container> 
  )
};

export default Login;
