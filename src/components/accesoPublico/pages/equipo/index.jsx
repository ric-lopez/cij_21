import React, { Fragment } from "react";
import './equipo.css'
import { Container, Row, Col } from "react-bootstrap";
import Persona from "./persona";

const Equipo = () => {
  const equipo = [
    {
      name: 'Fernando Castañeda',
      position: 'Coordinador General',
      photo: '/assets/images/equipo/foto_fernando.png',
      description: 'Doctor en Ciencias Sociales con especialidad en Sociología y estudios de maestría por el Colegio de México. Cuenta con estudios de doctorado en Pensamiento Político y Social en la Universidad de Sussex, Inglaterra. Es licenciado en Sociología por la Facultad de Ciencias Políticas y Sociales de la UNAM. Fue Coordinador del Consejo Académico del Área de Ciencias Sociales y actualmente es Director General de Asuntos del Personal Académico  de la UNAM.',
      twitter: 'CastanedaSabido'
    },
    {
      name: 'Adriana Escamilla',
      position: 'Coordinadora Operativa',
      photo: '/assets/images/equipo/foto_adriana.png',
      description: 'Cuando era peque quería ser médico porque quería ayudar a las personas, por eso ahora soy politóloga.',
      email: 'adrianaescamilla@politicas.unam.mx'
    },
    {
      name: 'Monica Zamora',
      position: 'Analista y Creadora de contenido',
      photo: '/assets/images/equipo/foto_monica.jpg',
      description: 'Desde pequeña he sido muy curiosa y quería ser científica para proteger el planeta. Al estudiar Ciencias Ambientales comprendí que analizar la parte social es fundamental para lograr soluciones a problemáticas complejas.',
      email: 'monica.zamora@comunidad.unam.mx'
    },
    {
      name: 'Alejandra Tecorralco',
      position: 'Administración y Recursos Humanos',
      photo: '/assets/images/equipo/foto_ale.png',
      description: 'Cuando era chiquita quería conocer amigas de todo el mundo y guardar algo de cada país en mi mochila rosa, por eso estudié Relaciones Internacionales.',
      email: 'alejandra_ht@politicas.unam.mx'
    },
    {
      name: 'Ana Flores',
      position: 'Analista y Creadora de contenido',
      photo: '/assets/images/equipo/foto_ana.png',
      description: 'Cuando era chiquita quería ser todo, maestra Pokémon, médica, bombera, veterinaria, cuidar plantas, por eso estudié Administración Pública.',
      email: 'alflores@politicas.unam.mx'
    },
    {
      name: 'Emerid Cabello',
      position: 'Analista de datos',
      photo: '/assets/images/equipo/foto_emerid.png',
      description: 'De pequeño quería ser arquitecto, también me gustaba encontrar patrones en las cosas y los números, creo que por eso termine analizando datos como actuario.',
      email: 'emeridoscar@gmail.com'
    },
    {
      name: 'Itxchel Ayala',
      position: 'Creadora de contenido digital',
      photo: '/assets/images/equipo/foto_ixtchel.png',
      description: 'Cuando era chiquita quería ser actriz, por eso estudié comunicación para tomar fotos, conducir programas de TV y ser la protagonista de mi vida.',
      email: 'itxchel95@gmail.com'
    },
    {
      name: 'Ivana Ledesma ',
      position: 'Analista y Creadora de contenido',
      photo: '/assets/images/equipo/foto_ivana.png',
      description: 'Cuando era pequeña quería ser astronauta y  también me gustaba mucho la historia del mundo y de las personas que habitan en él. Ahora soy politóloga.',
      email: 'copcaivana@politicas.unam.mx '
    },
    {
      name: 'Karla Vega',
      position: 'Diseñadora gráfica',
      photo: '/assets/images/equipo/foto_karla.png',
      description: 'De niña quería ser una pintora famosa y tocar el piano, lo más cerca que pude estar de eso es siendo diseñadora y comunicadora visual, aún aprendiendo a tocar la melódica.',
      email: 'karla.vega.uribe@gmail.com'
    },
    {
      name: 'Cesar Vega',
      position: 'Creador de contenido digital',
      photo: '/assets/images/equipo/foto_cesar.png',
      description: 'De niño nunca me sentí realmente seguro de que quería ser, hoy en día continuó con esa duda, por eso ahora soy una mezcla de oficios que sé que harían feliz a mi niño interior.',
      email: '13.cesarvega@gmail.com'
    },
    {
      name: 'Isael Durán',
      position: 'Desarrollador',
      photo: '/assets/images/equipo/foto_isa.png',
      description: 'En mi etapa de niñez siempre imaginé ser un súper héroe para ayudar a los demás. Hoy me uno a un equipo con el objetivo de mejorar la vida de las personas en mi país.',
      email: 'isael191@gmail.com'
    },
    {
      name: 'Ricardo López',
      position: 'Desarrollador',
      photo: '/assets/images/equipo/foto_ric.png',
      description: 'De niño me llamaban la atención los aparatos tecnológicos que tenía a mi alcance. Ahora soy programador y me siguen interesando las innovaciones tecnológicas.',
      email: 'riclopez@ciencias.unam.mx'
    },
  ];
  return(
      <Container className='container-equipo pb-5' >
        <Row className="align-items-center" >
          <Col xs={12} className='pt-5'>
            <img
              src={'/assets/images/logos/consulta-infantil-juvenil-2021-logo.png'}
              className='d-inline-block align-top img-fluid shadow-4'
              loading='lazy'
            />
          </Col>
          <Col xs={1}></Col>
          <Col xs={10}>
              <p className='text-introduccion text-justify'>
                <p>La Consulta Infantil y Juvenil (CIJ) se realizó durante todo el mes de noviembre de 2021, convocando a participar a todas las personas en México entre 3 y 17 años de edad, mediante cuatro versiones de boletas, diseñadas de acuerdo con las características específicas de desarrollo cognitivo y socioemocional de los siguientes grupos etarios: 3 a 5, 6 a 9, 10 a 13 y 14 a 17 años. </p>
                <p>Entre sus objetivos específicos se detalló la importancia de lograr un alcance nacional relevante e incluyente, atendiendo a diferentes grupos de población infantil y juvenil. Igualmente, se señaló que los resultados de la Consulta habrán de contribuir a la reflexión colectiva en materia de derechos de niñas, niños y adolescentes, con el fin ulterior de mejorar las condiciones para su ejercicio pleno.</p>
                <p>Las boletas se presentaron en modalidad mixta; es decir, con acceso a través de una dirección electrónica, las 24 horas del día, mediante cualquier dispositivo: computadora, tableta o teléfono inteligente con conexión a internet; o bien en alguna de las 39,288 casillas (virtuales y físicas) en espacios escolares, itinerantes y en sedes de órganos electorales (tanto del INE como de los Organismos Públicos Locales) instaladas en todo el país. Además, 457,787 personas emitieron su opinión en casillas físicas, a través de boletas impresas en papel.</p>
                <p>Este ejercicio se realizó en concordancia y con pleno respeto al marco constitucional mexicano, así como a los acuerdos internacionales firmados por el Estado mexicano, además de las leyes relacionadas con la materia de participación política y los derechos de niñas, niños y adolescentes. Representa un esfuerzo del Instituto Nacional Electoral para incidir de manera positiva en la formación ciudadana de niñas, niños y adolescentes.</p>
                <p>Las actividades relativas a la CIJ 2021 se rigieron por el Plan operativo, estructurado en siete fases:</p>
                <ol>
                  <li>Definición de la temática y elaboración de contenidos de las boletas con la participación del Comité Técnico de Acompañamiento.</li>
                  <li>Elaboración de documentos operativos para la implementación de la Consulta.</li>
                  <li>Elaboración y puesta en marcha de la estrategia de difusión.</li>
                  <li>Desarrollo de la plataforma informática.</li>
                  <li>Tareas de preparación en órganos desconcentrados del INE.</li>
                  <li>Implementación de la CIJ 2021.</li>
                  <li>Sistematización, socialización y articulación de agendas derivadas de los resultados.</li>
                </ol>
                <p>Se cumplieron con éxito las primeras seis fases; la séptima aún se encuentra en proceso y concluirá en el primer semestre de 2023. Este sitio web forma parte del proceso de sistematización y socialización de la información que se obtuvo, y es posible gracias a la generosidad y capacidad técnica del equipo de la UNAM, particularmente de la FCPyS, que mediante un Convenio de colaboración con el INE se encargó del desarrollo del sitio:</p>

                <br/>
                <h1 className='title-equipo text-center'>¿Quiénes somos?</h1>
                <br/>
                <p>Somos un equipo interdisciplinario de la Universidad Nacional Autónoma de México, integrado por jóvenes universitarios y universitarias interesados e interesadas en la promoción de la educación cívica en México.</p>
                <p>Este proyecto se ha llevado a cabo con muchos desvelos, mucha dedicación y con la esperanza de que las voces de niñas, niños y adolescentes se escuchen y retomen en políticas públicas en favor de ellas, ellos y todo el país.</p>
              </p>
          </Col>
          <Col xs={1}></Col>
          <Col xs={1}></Col>
          <Col xs={10}>
            <Row className="equipo">
              {equipo.map((member, index) => {
                if (index === 0) {
                  return (
                    <Fragment>
                      <Col xs={0} md={2} lg={3}></Col>
                      <Col
                        xs={12} md={8} lg={6}
                        key={`member_${index}`}
                      >
                        <Persona
                          name={member.name}
                          position={member.position}
                          photo={member.photo}
                          description={member.description}
                          twitter={member.twitter}
                          thirdPerson
                        />
                      </Col>
                      <Col xs={0} md={2} lg={3}></Col>
                    </Fragment>
                  );
                } else {
                  return (
                    <Col
                      xs={6}
                      md={4}
                      key={`member_${index}`}
                    >
                      <Persona
                        name={member.name}
                        position={member.position}
                        photo={member.photo}
                        description={member.description}
                        email={member.email}
                      />
                    </Col>
                  );
                }
              })}
            </Row>
          </Col>
        </Row>
      </Container>
  );
}

export default Equipo;
