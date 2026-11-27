import React, { useEffect, useState } from 'react'
import { Container, Form, Button, Row, Col } from 'react-bootstrap'
import Pais from './pais'
import './mapa.css';
import { estados } from './pais/estados';
import Popup from '../../structure/popup';
import { Document, Page } from 'react-pdf';
import { ArrowDownCircle, ArrowLeft } from 'react-bootstrap-icons';

const Mapa = () => {
  const [estadoIndex, setEstadoIndex] = useState("0");
  const [enabled, setEnabled] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);

  useEffect(() => {
    if (estadoIndex !== "0") {
      setEnabled(true);
    } else {
      setEnabled(false);
    }
  }, [estadoIndex]);

  const selectEstado = (event) => {
    const value = event.target.value;
    setEstadoIndex(value);
  };

  const selectAndShowEstado = (value) => {
    setEstadoIndex(value);
    setShowModal(true);
  }

  const deletePdfTextContent = () => {
    setTimeout(() => {
      const element = document.querySelector('.react-pdf__Page__textContent');
      element.parentNode.removeChild(element);
    }, 100);
  }
  
  return (
    <div className='section-mapa'>
      <Container className='mt-5 pt-4'>
        <div className="text-title">
          <h2>
            Mapa de resultados por estado
          </h2>
        </div>
        <hr />
        <div className="content row">
          <div className="left-top-side col-12 col-md-4 col-lg-3">
            <h4>Selecciona un estado del país</h4>
            <div className="description row">
              <div className="urnita col-6 col-md-12">
                <img
                  src={'/assets/images/urnita/transformaciones/puntero.png'}
                  className='d-inline-block align-top imgUrnita'
                  loading='lazy'
                />
              </div>
              <p className='text-justify col-6 col-md-12 py-4 resultados-relevantes'>
                Selecciona un estado en el mapa o selecciónalo desde la siguiente lista de estados para ver la infografía y descargar los <b>Resultados Relevantes</b>:
              </p>
            </div>
            <div className="form">
              <Form.Select
                aria-label="Selecciona un estado"
                onChange={selectEstado}
                value={estadoIndex}
              >
                {
                  estados.map((estado, index) => (
                    <option key={index} value={index}>
                      {estado.name}
                    </option>
                  ))
                }
              </Form.Select>
              <div className="download col-md-12 d-grid gap-1 py-3">
                <Button
                  variant="outline-light"
                  onClick={handleShowModal}
                  className={`btn btn-purple${!enabled ? ' disabled' : ''}`}
                >
                  Visualizar información
                </Button>
                <Popup
                  show={showModal}
                  handleClose={handleCloseModal}
                  title={estados[estadoIndex].name}
                >
                  <Row className='py-4 resultados-relevantes'>
                    <Col xs={0} lg={2} />
                    <Col xs={5} lg={3} className='py-2'>
                      <div className='d-grid gap-1'>
                          <a href={estados[estadoIndex].monografia} className='btn btn-purple' target='_blank' rel='noreferrer'>
                              <ArrowDownCircle />
                              &nbsp;
                              Resultados
                          </a>
                      </div>
                    </Col>
                    <Col xs={7} lg={5} className='py-2'>
                      <ArrowLeft />
                      &nbsp;
                      Consulta aquí los <b>RESULTADOS RELEVANTES</b>
                    </Col>
                    <Col xs={0} lg={2} />
                    <Col xs={0} lg={2} />
                    <Col xs={5} lg={3} className='py-2'>
                      <div className='d-grid gap-1'>
                          <a href={estados[estadoIndex].excel} className='btn btn-purple' download>
                              <ArrowDownCircle />
                              &nbsp;
                              Boletas
                          </a>
                      </div>
                    </Col>
                    <Col xs={7} lg={5} className='py-2'>
                      <ArrowLeft />
                      &nbsp;
                      Consulta aquí los <b>RESULTADOS POR BOLETAS</b>
                    </Col>
                    <Col xs={0} lg={2} />
                  </Row>
                  <Document
                    file={estados[estadoIndex].infografia}
                    onLoadSuccess={() => {
                      deletePdfTextContent();
                    }}
                    width='200%'
                  >
                    <Page pageNumber={1} scale={3} />
                  </Document>
                  {/* <iframe
                    src={`${location.protocol}//docs.google.com/gview?url=https://consultainfantilyjuvenil.mx/${estados[estadoIndex].infografia}&embedded=true`}
                    allowFullScreen
                  /> */}
                </Popup>
              </div>
            </div>
          </div>
          <div className="right-bottom-side col-12  col-md-8 col-lg-9">
            <div className="show-map">
              <Pais
                currentEstadoIndex={estadoIndex}
                updateEstadoIndex={selectAndShowEstado}
              />
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Mapa
