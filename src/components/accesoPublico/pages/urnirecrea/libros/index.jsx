import React from 'react'
import { Col, Row } from 'react-bootstrap';
import { ArrowLeftCircle } from 'react-bootstrap-icons';
import './libros.css'

const librosPorPoblacion = [
    {
        poblacion: 'Libros para niños de 3 a 6 años',
        libros: [
            {
                image:'/assets/images/descargables/libros/poblacion_de_3_a_9/Cuatro_amigos.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_3_a_9/Cuatro_amigos.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_3_a_9/Un_rio_para_todos.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_3_a_9/Un_rio_para_todos.pdf',
            },
        ]
    },
    {
        poblacion: 'Libros para niños de 6 a 9 años',
        libros: [
            {
                image:'/assets/images/descargables/libros/poblacion_de_6_a_9/El_Universo_robado.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_6_a_9/El_Universo_robado.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_6_a_9/Fabulas_magicas.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_6_a_9/Fabulas_magicas.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_6_a_9/columpio_con_alas.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_6_a_9/columpio_con_alas.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_6_a_9/mision-ombligo.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_6_a_9/mision-ombligo.pdf',
            },
        ]
    },
    {
        poblacion: 'Libros para niños de 9 a 12 años',
        libros: [
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/DECEyEC-759Elfos.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/DECEyEC-759Elfos.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/Deceyec-el_tejido_de_nuestras_voces.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/Deceyec-el_tejido_de_nuestras_voces.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/Deceyec-la_hamaca_roja.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/Deceyec-la_hamaca_roja.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/LaProhibicionDeLasLombrices.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/LaProhibicionDeLasLombrices.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/Otro_-traje_nuevo_emperador.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/Otro_-traje_nuevo_emperador.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/cuando_las_mujeres_votamos_por_primera_vez.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/cuando_las_mujeres_votamos_por_primera_vez.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/iguales_en_dignidad.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/iguales_en_dignidad.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/la_constitucion_protege.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/la_constitucion_protege.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/una-misma-familia.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/una-misma-familia.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_9_a_12/yo_tambien_voto.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_9_a_12/yo_tambien_voto.pdf',
            },
        ]
    },
    {
        poblacion: 'Libros para niños de 12 a 15 años',
        libros: [
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/Coleccion_Arbol-Caminando.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/Coleccion_Arbol-Caminando.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/Coleccion_Arbol-HistoriasRevueltas.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/Coleccion_Arbol-HistoriasRevueltas.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/DECEyEC-CarovaaSaltar.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/DECEyEC-CarovaaSaltar.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/Deceyec-dos_veranos.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/Deceyec-dos_veranos.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/Deceyec-me_gusta.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/Deceyec-me_gusta.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/ElFalsoMapa.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/ElFalsoMapa.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/TetricoSA.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/TetricoSA.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/constitucion_y_vida_democratica.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/constitucion_y_vida_democratica.pdf',
            },
            {
                image:'/assets/images/descargables/libros/poblacion_de_12_a_15/el_voto_herramienta.jpg',
                file:'/assets/images/descargables/libros/poblacion_de_12_a_15/el_voto_herramienta.pdf',
            },
        ]
    },
];

const Libros = ({goBack}) => {
    return (
        <React.Fragment>
            <Col className='p-3' xs={12}>
                <button className='link-back button-section' onClick={() => goBack()}>
                    <img
                        src={'/assets/images/urnirecrea/libros.png'}
                        className='img-urnirecrea'
                        loading='lazy'
                    />
                    <ArrowLeftCircle/> Volver
                </button>
            </Col>
            <Row className='libros'>
            {
                librosPorPoblacion.map((poblacion, index) => (
                    <Col key={index} className='p-3 text-justify' xs={12} md={6}>
                        <h3>{poblacion.poblacion}</h3>
                        {
                            poblacion.libros.map((libro, indexLibro) => (
                                <a key={indexLibro} className='link-section button-section' href={libro.file} download>
                                    <img
                                        src={libro.image}
                                        className='img-libro'
                                        loading='lazy'
                                    />
                                </a>
                            ))
                        }
                    </Col>
                ))
            }
            </Row>
        </React.Fragment>
    );
}

export default Libros;