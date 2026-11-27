import React, { useState } from "react";
import './glosario.css'
import { Container, Row, Col } from "react-bootstrap";

const Glosario = () => {
  const [concepts, setConcepts]= useState ([
		{
			title: '¿Qué es el INE?',
			description: 'El Instituto Nacional Electoral o mejor conocido como “INE”, es la máxima autoridad electoral de México. Además de llevar a cabo las elecciones federales y emitir la credencial para votar (o de elector), realiza actividades para que las y los mexicanos se involucren en la vida democrática de su país.',
			image: '/assets/images/logos/logoINE.png',
			source: (<div>
				
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es la democracia?',
			description: 'La democracia es una manera de gobernar, permite que los ciudadanos y las ciudadanas expresen su opinión y sean escuchadas y escuchados. En una democracia todas las personas tienen libertad de participar y deben ser respetadas.',
			image: '',
			source: (<div>
				
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es la educación cívica?',
			description: '“La educación cívica, prepara a las personas para ser ciudadanos [y ciudadanas] informados, activos, responsables, capaces, autosuficientes y preparados para tener una participación activa, inclusiva y de convivencia en un gobierno democrático”.',
			image: '',
			source: (<div className="align-text-left">
				Fuente: <i>IEPCGRO, Fortalecimiento de la Educación,</i> [en línea] &nbsp;
				<a href="https://iepcgro.mx/principal/sitio/educacion_civica" target="_blank" rel="noopener noreferrer">
				https://iepcgro.mx/principal/sitio/educacion_civica
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿En qué momento hay discriminación?',
			description: 'La discriminación existe cuando una persona no puede disfrutar de sus derechos humanos, o de otros derechos, debido a que se le da un trato diferente e injustificado por motivos de sexo, género, ideas políticas, religión, etc.',
			image: '',
			source: (<div>
				Fuente: <i>Amnistía Internacional, Discriminación,</i> [en línea] &nbsp;
				<a href="https://www.amnesty.org/es/what-we-do/discrimination/" target="_blank" rel="noopener noreferrer">
					https://www.amnesty.org/es/what-we-do/discrimination/
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Cuáles son las principales causas de discriminación en México?',
			description: 'Se estima que en México las principales razones de discriminación son por apariencia fisica, tono de piel, clase social, lugar de vivienda, sexo, creencias religiosas, forma de hablar u orientación sexual, por mencionar algunas.',
			image: '',
			source: (<div>
				Fuente: <i>Universidad Veracruzana, Discriminación en México, presente en todos los ámbitos: académicos,</i> [en línea] &nbsp;
				<a href="https://www.uv.mx/prensa/banner/discriminacion-en-mexico-presente-en-todos-los-ambitos-academico/#:~:text=Los%20princip ales%20motivos%20de%20discriminaci%C3%B3n,vive%2C%20sexo%20y%20orientaci%C3%B3n%20sexual.
" target="_blank" rel="noopener noreferrer">
					https://www.uv.mx/prensa/banner/discriminacion-en-mexico-presente-en-todos-los-ambitos-academico/#:~:text=Los%20princip ales%20motivos%20de%20discriminaci%C3%B3n,vive%2C%20sexo%20y%20orientaci%C3%B3n%20sexual.
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es la salud emocional?',
			description: 'La salud emocional es el estado de bienestar donde nos sentimos bien con nosotros mismos y con los demás; por lo tanto somos capaces de reconocer nuestras emociones y nos permite enfrentarnos a las adversidades de la vida.',
			image: '',
			source: (<div>
				Fuente: <i>Organización Mundial de la Salud, Salud Mental del adolescente.</i> [en línea] &nbsp;
				<a href="" target="_blank" rel="noopener noreferrer">
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es el derecho a la educación?',
			description: '“El derecho a la educación es un derecho fundamental de todos los seres humanos que les permite adquirir conocimientos y alcanzar así una vida social plena”. En México, este derecho está reconocido en el artículo 3° de la Constitución Política de los Estados Unidos Mexicanos.',
			image: '',
			source: (<div>
				Fuente: <i>Humanium, Derecho a la Educación,</i> [en línea] &nbsp;
				<a href="https://www.humanium.org/es/derecho-educacion/" target="_blank" rel="noopener noreferrer">
					https://www.humanium.org/es/derecho-educacion/
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué son los roles y estereotipos de género?',
			description: 'Los roles y estereotipos de género son las funciones, etiquetas o responsabilidades que las mujeres y hombres tienen porque la sociedad lo dice. Por ejemplo, las mujeres cuidan a las y los hijos o hacen el quehacer del hogar; mientras que los hombres salen a trabajar o reparan el automóvil.',
			image: '',
			source: (<div className="text-align-left">
				Fuente: <i>INE, ¿Qué se entiende por género?</i> [en línea] &nbsp;
				<a href="" target="_blank" rel="noopener noreferrer">
					https://igualdad.ine.mx/wp-content/uploads/2020/07/Guia_Prevencion_Violencia_Politica_Texto_3.pdf
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué son los derechos humanos?',
			description: 'Son una serie de poderes que tienen las personas y que sirven para dos cosas: primero, que se cubran todas sus necesidades para vivir bien, en paz y ser felices y, segundo, protegerlas de situaciones que pudieran ponerlas en riesgo o causarles daño. Se llaman “derechos humanos” porque los tienen todas las personas del planeta sin importar su edad, su aspecto o el lugar en donde viven.',
			image: '',
			source: (<div>
				Fuente: <i>CNDH, Niñas y niños promueven sus derechos,</i> [en línea] &nbsp;
				<a href="https://www.cndh.org.mx/sites/default/files/doc/Programas/Ninez_familia/Material/lib-4-6-primaria.pdf" target="_blank" rel="noopener noreferrer">
					https://www.cndh.org.mx/sites/default/files/doc/Programas/Ninez_familia/Material/lib-4-6-primaria.pdf
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es el bienestar?',
			description: 'El bienestar es el derecho que tenemos a vivir en un entorno en donde nos sentimos personas felices, satisfechas, plenas y tranquilas.',
			image: '',
			source: (<div>
				Fuente: <i>INE, Memorama,</i> [en línea] &nbsp;
				<a href="https://juegos.ine.mx/memorama" target="_blank" rel="noopener noreferrer">
					https://juegos.ine.mx/memorama
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es el cuidado?',
			description: 'El cuidado es la acción de guardar o conservar. El cuidado implica ayudarse a uno mismo o a otro ser vivo, tratar de sumar a su bienestar y evitar que sufra algún daño. También es posible cuidar objetos, por ejemplo, una casa. Todo esto para impedir que ocurran incidentes tales como daños y robos.',
			image: '',
			source: (<div>
				Fuente: <i>El significado de cuidado,</i> [en línea] &nbsp;
				<a href="https://www.sanidad.gob.es/" target="_blank" rel="noopener noreferrer">
					https://www.sanidad.gob.es/
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es el cuidado del planeta?',
			description: 'El cuidado del planeta es la manera en que somos responsables de nuestras actividades con el medio ambiente, siempre protegiendo la naturaleza para tener mejores oportunidades y calidad de vida.',
			image: '',
			source: (<div>
				Fuente: <i>ONU-Programa para el Medio Ambiente, Medio ambiente bajo revisión,</i> [en línea] &nbsp;
				<a href="https://www.unep.org/explore-topics/environment-under-review/why-does-environment-under-review-matter" target="_blank" rel="noopener noreferrer">
					https://www.unep.org/explore-topics/environment-under-review/why-does-environment-under-review-matter
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es el calentamiento global?',
			description: 'El calentamiento global es el aumento de la temperatura de la Tierra por el uso descontrolado de sustancias que producen gases que se quedan acumulados en la superficie del planeta. Esto genera consecuencias directas en nuestros océanos, bosques y montañas, lo que provoca el cambio climático y con ello cambios en nuestro entorno.',
			image: '',
			source: (<div>
				Fuente: <i>National Geographic, ¿Qué es el calentamiento global?</i> [en línea] &nbsp;
				<a href="https://www.nationalgeographic.es/medio-ambiente/que-es-el-calentamiento-global" target="_blank" rel="noopener noreferrer">
					https://www.nationalgeographic.es/medio-ambiente/que-es-el-calentamiento-global
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es la extinción de las especies?',
			description: 'Se reconoce como extinción a la desaparición de una especie (plantas o animales) en el planeta. Y en muchas ocasiones se debe al impacto directo o indirecto de las actividades humanas.',
			image: '/assets/images/urnita/transformaciones/mundo.png',
			source: (<div>
				Fuente: <i>Biodiversidad mexicana, Extinción,</i> [en línea] &nbsp;
				<a href="https://www.biodiversidad.gob.mx/especies/extincion" target="_blank" rel="noopener noreferrer">
					https://www.biodiversidad.gob.mx/especies/extincion
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es la contaminación ambiental?',
			description: 'Es el uso sin control de productos o servicios que dañan los recursos naturales de nuestro planeta, una de sus principales consecuencias es un ambiente inseguro tanto para seres humanos como para seres vivos.',
			image: '',
			source: (<div>
				Fuente: <i>Fundación AQUAE, ¿Qué es la contaminación ambiental?,</i> [en línea] &nbsp;
				<a href="https://www.fundacionaquae.org/wiki/causas-contaminacion-ambiental/" target="_blank" rel="noopener noreferrer">
					https://www.fundacionaquae.org/wiki/causas-contaminacion-ambiental/
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
		{
			title: '¿Qué es el COVID-19?',
			description: '“Los coronavirus son una familia de virus que causan enfermedades (desde el resfriado común hasta enfermedades respiratorias más graves) y circulan entre humanos y animales. En este caso, se trata del SARS-COV2; apareció en China en diciembre de 2019 y provoca una enfermedad llamada COVID-19, que se extendió por el mundo y fue declarada pandemia global por la Organización Mundial de la Salud.”',
			image: '/assets/images/urnita/transformaciones/cubrebocas.png',
			source: (<div>
				Fuente: <i>Gobierno de México, ¿Qué es el coronavirus?,</i> [en línea] &nbsp;
				<a href="https://coronavirus.gob.mx/covid-19/" target="_blank" rel="noopener noreferrer">
					https://coronavirus.gob.mx/covid-19/
				</a>
			</div>),
			doYouKnow: null,
			open: false,
		},
  ]);

	const Concept = ({concept, index, toggleConcept}) => {
		const number = index+1;
		return (
			<div 
				className={"faq " + (concept.open ? 'open' : '')}
				key = {index}
				onClick={() => toggleConcept(index)}
			>
				<div className="text-align- faq-question" id={number}>
					{`${number}. ${concept.title}`}
				</div>
				<div className="faq-answer">
					<Row className="flex-column-reverse flex-md-row">
						<Col xs={12} md={(concept.image=='' ? 12 : 8)}>
							
								{`${concept.description}`} <br/><br/>
								{concept.source}
						</Col>
						<Col xs={12} md={(concept.image=='' ? 0 : 4)}>
							<img
								src={concept.image}
								className='img-glosario d-inline-block align-top img-fluid shadow-4 pb-2'
								loading='lazy'
							/> 
						</Col>
					</Row>
				</div>
			</div>
		);
	}

	const toggleConcept = index => {
    setConcepts(concepts.map((concept, i) => {
      if (i === index) {
        concept.open = !concept.open
      } else {
        concept.open = false;
      }
      return concept;
    }))
  }

  return(
    <div className='faq-background'>
			<Container className='container-glosario mt-5 pt-4 pb-5' >
			<div className="text-title">
				<h2>
					Glosario
				</h2>
			</div>
			<hr />
			<div className="faqs">
			{
				concepts.map((concept, index) => {
					return (
						<div key={index} >
							<Concept concept={concept} index={index} toggleConcept={toggleConcept}/>
							<hr className="hr-line" />
						</div>
					);
				})
			}
			</div>
			</Container>
		</div>
  );
}

export default Glosario;
