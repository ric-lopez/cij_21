import React, { useState } from 'react'
import './newsletter.css'
import { Container, Row, Col, Form, Button } from 'react-bootstrap'
/* import { ArrowUpCircle } from 'react-bootstrap-icons' */
import { useDispatch, useSelector } from "react-redux";
import ErrorMessage from "../../error";
import { register } from "../../../../../actions/newsletterAction.js";
import { ArrowUpCircle } from 'react-bootstrap-icons';

const newsletter = () => {

  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const emailRegister = useSelector((state) => state.emailRegister);
  const { error, succes } = emailRegister;
  console.log(error);

  const submitHandler = async (e) => {
    e.preventDefault();
    dispatch(register(email)); 
  };

  return (
    <div id='newsletter' className='sectionScroll section-News pt-5 pb-5'>
      <div className='py-3'></div>
      <div className='div-link-inicio'>
        <Row className='px-2'>
          <Col xs={1} className='container-link-inicio'>
            <a href='#principal' className='link-inicio'>
              <ArrowUpCircle />
            </a>
          </Col>
          <Col xs={10}>
            <h1 className='text-title'>
            Suscríbete al newsletter
            </h1>
          </Col>
        </Row>
      </div>
      <div className='py-2'></div>
      <Container className='container-subscribe'>
        <Row className='align-items-center newsletter'>
          <Col xs={12} lg={6} className='vertical-center'>
            <img
              src={'/assets/images/urnita/urnita-frente.png'}
              className='col-lg-6 col-md-3 col-sm-4 col-3 py-4 d-inline-block align-center img-fluid shadow-4'
              loading='lazy'
            />
          </Col>
          <Col xs={12} lg={5} className='vertical-center'>
            <Row className='row-suscribe'>
              <Col xs={4} className='vertical-center'>
                <img
                  src='/assets/images/urnita/transformaciones/altavoz.png'
                  className='img-altavoz col-5 col-sm-5 col-md-5 '
                  loading='lazy'
                />
              </Col>
              <Col xs={7} className='text-left vertical-center'>
                No te pierdas toda la información, suscríbete a nuestro newsletter y recibe todas las actualizaciones
              </Col>
            </Row>

            <Form onSubmit={submitHandler}>
              <Form.Group  className="mb-3">
                <Form.Label></Form.Label>
                <Form.Control
                  id='email' 
                  value={email}
                  type='email' 
                  placeholder='Ingresa tu correo: ejemplo@ejemplo.com'
                  onChange={(e) => setEmail(e.target.value)}
                   />
              </Form.Group>
              <div className='d-grid gap-1 py-4'>
                <Button className='btn btn-lg btn-purple' variant="ligth" type="submit">
                  Suscríbete
                </Button>
              </div>
              {succes && (
                <ErrorMessage variant="success">
                  ¡Correo registrado con exito!
                </ErrorMessage>
              )}
              {error && (
                <ErrorMessage variant="danger">
                  {error}
                </ErrorMessage>
              )}
            </Form>
          </Col>
          <Col xs={1}></Col>
        </Row>
      </Container>
    </div>
  )
}

export default newsletter
