import React from 'react'
import {  Row, Container, Card, Button } from 'react-bootstrap';
import { useSelector, useDispatch } from 'react-redux';
import Alert from '../alert';
import Spinner from 'react-bootstrap/Spinner';

import { getDocumentacion } from '../../../../actions/documentacionAction';


const Documentacion = () => {
    const { userInfo } = useSelector((state) => state.userLogin);
    const docDescargada = useSelector((state) => state.downloadDocumentation);
    const { error, success, loading } = docDescargada;

    const dispatch = useDispatch();

    const handleDocumentation = (e) =>{
        e.preventDefault();
        console.log("descarga documentacion");
        dispatch( getDocumentacion() );
    }

    
    const LoadingFile = () => {
        return (
          <div className='loader-container'>
            <Spinner animation="border" role="status" variant='info' size='lg'>
              <span className="visually-hidden">Cargando...</span>
            </Spinner>
          </div>
        );
      }

    return (
        <Row>
        <Container fluid>
            <Card className='strpied-tabled-with-hover'>
                <Card.Header>
                    <Card.Title as='h4'>Descarga de documentación para migración</Card.Title>
                    <p className='card-category'>
                        {userInfo.entidad}
                    </p>
                </Card.Header>
                
                <br/>
                {success && (
                <Alert variant="success">
                  ¡Documentación descargada con exito!
                </Alert>
                )}
                { error && <Alert variant='danger'>{error}</Alert> }
                {( loading ? 
                    <LoadingFile/> :
                    <div className='justify-content-center py-5'>
                        <Button
                            onClick={(e) => handleDocumentation(e)}
                            color='primary'
                            className='w-30'
                        >
                            Descarga documentación
                        </Button>
                    </div>    
                )}
            </Card>
    </Container> 
    </Row>
  )
}

export default Documentacion;