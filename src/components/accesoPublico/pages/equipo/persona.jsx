import React from "react";
import './persona.css'
import { Row, Col } from "react-bootstrap";
import { Twitter } from "react-bootstrap-icons";

const Persona = ({name, position, email, photo = '/assets/woman_user.png', description, twitter, thirdPerson }) => {

    return (
        <Row className="persona">
            <Col xs={12} className='photo-equipo'>
                <img
                    src={photo}
                    className='img-person img-fluid shadow-4'
                    loading='lazy'
                />
            </Col>
            <Col xs={12} className='name-equipo'>
                <b>
                    {name}
                </b>
            </Col>
            <Col xs={12} className='email-equipo correo'>
                {
                    email && (
                    <a href={`mailto:${email}`}>
                        {email}
                    </a>)
                }
                {
                    twitter && (
                    <a href={`https://twitter.com/${twitter}`}>
                        <Twitter style={{fontSize: '25px'}}/> {`@${twitter}`} 
                    </a>)
                }
            </Col>
            <Col xs={12} className='description-equipo'>
                {position}
            </Col>
            <Col xs={12} className='description-equipo text-justify pt-2 pb-4 px-4'>
                {
                    thirdPerson
                    ? <b> {description} </b>
                    : <i>{`${description ? (thirdPerson ? description : `"${description}"`) : ''}`}</i>
                }
            </Col>
        </Row>
    );
};

export default Persona;