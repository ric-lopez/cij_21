import React from 'react';
import { Col, Row } from 'react-bootstrap';
import './eventos.css';

const Eventos = (props) => {
  const translateDate = (date) => {
    const dataDate = date.split('-');
    const months = [
      'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
    ]
    const intMonth = parseInt(dataDate[1]);

    return `${dataDate[2]} de ${months[intMonth-1]} del ${dataDate[0]}`
  }
  const handleOnload = (event, estado) => {
    if (estado === props.eventSelected.estado) {
      event.target.scrollIntoView();
    }
  }
  return (
    <div>
      {
        props.events.map((event, index) => {
          const col = event.red ? 3 : 4;
          return (
            <div key={index} className={`event ${event.estado === props.eventSelected.estado ? 'event-selected' : ''}`} onClick={() => {props.setEventSelected(event)}} onLoad={(e) => handleOnload(e, event.estado)}>
              <img
                src={event.imagen}
                alt={event.estado}
                className='event-img'
              />
              <Row className='py-2'>
                <Col xs={12} md={col}>
                  <Col xs={12}>
                    Fecha y hora programadas
                  </Col>
                  <Col>
                    <b>
                      {`${translateDate(event.fecha)}, ${event.horario}`}
                    </b>
                  </Col>
                </Col>
                <Col xs={12} md={col}>
                  <Col xs={12}>
                    Se realizará de manera
                  </Col>
                  <Col>
                    <b>
                      {event.tipo}
                    </b>
                  </Col>
                </Col>
                <Col xs={12} md={col}>
                  <Col xs={12}>
                    Sitio oficial
                  </Col>
                  <Col>
                    <div className='d-grid gap-1'>
                      <a href={event.liga} className='btn btn-purple' target='_blank' rel='noreferrer'>
                        Ir al sitio
                      </a>
                    </div>
                  </Col>
                </Col>
                {
                  event.red &&
                  <Col xs={12} md={3}>
                    <Col xs={12}>
                      Red Social
                    </Col>
                    <Col>
                      <div className='d-grid gap-1'>
                        <a href={event.red} className='btn btn-purple' target='_blank' rel='noreferrer'>
                          Ir al perfil
                        </a>
                      </div>
                    </Col>
                  </Col>
                }
              </Row>
            </div>
          )
        })
      }
    </div>
  );
};

export default Eventos;