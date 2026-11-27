import React from "react";
import './glosario.css'
import { Container } from "react-bootstrap";
import { useState } from 'react';
import CardPopup from "./card_popup";
import GlosarioColumnas from "./glosario_columnas";

const Glosario = () => {
  const [showModal, setShowModal] = useState(false);
  const [titleModal, setTitleModal] = useState('');
  const [answerModal, setAnswerModal] = useState('');
  const [sourceModal, setSourceModal] = useState('');
  const [imgCategoryModal, setImgCategoryModal] = useState('');
 
  const concepts =[
		{
			category: 'Democracia',
			image_category: '/assets/images/glosario/democracia.png',
			preguntas: [
				{
					title: '¿Qué es el INE?',
					description: 'El Instituto Nacional Electoral o mejor conocido como “INE”, es la máxima autoridad electoral de México. Además de llevar a cabo las elecciones federales y emitir la credencial para votar (o de elector), realiza actividades para que las y los mexicanos se involucren en la vida democrática de su país.',
					image: '/assets/images/glosario/Glosario_1.png',
					source: {
						fuente: 'Fuente: Elaboración propia',
						link: null,
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la educación cívica?',
					description: 'La educación cívica, prepara a las personas para ser ciudadanos [y ciudadanas] informados, activos, responsables, capaces, autosuficientes y preparados para tener una participación activa, inclusiva y de convivencia en un gobierno democrático.',
					image: '/assets/images/glosario/Glosario_3.png',
					source: {
						fuente: 'Fuente: IEPCGRO, Fortalecimiento de la Educación, [en línea]',
						link: 'https://iepcgro.mx/principal/sitio/educacion_civica',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la democracia?',
					description: 'La democracia es una manera de gobernar, permite que los ciudadanos y las ciudadanas expresen su opinión y sean escuchadas y escuchados. En una democracia todas las personas tienen libertad de participar y deben ser respetadas.',
					image: '/assets/images/glosario/Glosario_2.png',
					source: {
						fuente: 'Fuente: Elaboración propia',
						link: null,
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la Constitución?',
					description: 'Es la ley más importante de nuestro país, nos dice cómo se conforma el gobierno de México y los derechos que tenemos como mexicanos y mexicanas.',
					image: '/assets/images/glosario/Glosario_4.png',
					source: {
						fuente: 'Fuente: La Constitución Política de los Estados Unidos Mexicanos para niñas y niños, [en línea]',
						link: 'http://biblioteca.diputados.gob.mx/janium/bv/ce/lxiv/infantil/CPEUM-para-ninos-y-ninas.pdf ',
					},
					doYouKnow: null,
				},
			]
		},
		{
			category: "Derechos",
			image_category: '/assets/images/glosario/derechos.png',
			preguntas: [
				{
					title: '¿Qué son los Derechos Humanos?',
					description: 'Son una serie de poderes que tienen las personas y que sirven para dos cosas: primero, que se cubran todas sus necesidades para vivir bien, en paz y ser felices y, segundo, protegerlas de situaciones que pudieran ponerlas en riesgo o causarles daño. Se llaman “Derechos Humanos” porque los tienen todas las personas del planeta sin importar su edad, su aspecto o el lugar en donde viven.',
					image: '/assets/images/glosario/Glosario_5.png',
					source: {
						fuente: 'Fuente: CNDH, Niñas y niños promueven sus derechos, [en línea]',
						link: 'https://www.cndh.org.mx/sites/default/files/doc/Programas/Ninez_familia/Material/lib-4-6-primaria.pdf',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es el cuidado?',
					description: 'El cuidado es la acción de guardar o conservar. El cuidado implica ayudarse a uno mismo o a otro ser vivo, tratar de sumar a su bienestar y evitar que sufra algún daño. También es posible cuidar objetos, por ejemplo, una casa. Todo esto para impedir que ocurran incidentes tales como daños y robos.',
					image: '/assets/images/glosario/Glosario_7.png',
					source: {
						fuente: 'Fuente: Ministerio de Sanidad, El significado de cuidado, [en línea]',
						link: 'https://www.sanidad.gob.es/',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la salud emocional?',
					description: 'La salud emocional es el estado de bienestar donde nos sentimos bien con nosotras y nosotros mismos y con las demás personas; por lo tanto somos capaces de reconocer nuestras emociones y nos permite enfrentarnos a las adversidades de la vida.',
					image: '/assets/images/glosario/Glosario_9.png',
					source: {
						fuente: 'Fuente: Osakidetza, Salud emocional, [en línea]',
						link: 'https://www.osakidetza.euskadi.eus/cuida-salud/-/salud-emocional/',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es el bienestar?',
					description: 'El bienestar es el derecho que tenemos a vivir en un entorno en donde nos sentimos personas felices, satisfechas, plenas y tranquilas.',
					image: '/assets/images/glosario/Glosario_6.png',
					source: {
						fuente: 'Fuente: INE, Memorama, [en línea]',
						link: 'https://juegos.ine.mx/memorama',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es el derecho a la educación?',
					description: 'Es un derecho fundamental de todos los seres humanos que les permite adquirir conocimientos y alcanzar así una vida social plena. En México, este derecho está reconocido en el artículo 3° de la Constitución Política de los Estados Unidos Mexicanos.',
					image: '/assets/images/glosario/Glosario_8.png',
					source: {
						fuente: 'Fuente: Humanium, Derecho a la Educación, [en línea]',
						link: 'https://www.humanium.org/es/derecho-educacion/',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la salud mental?',
					description: 'La salud mental es parte de nosotras y nosotros, su importancia recae en sumar tranquilidad, paz y motivación a nuestra vida para cumplir con nuestros objetivos personales y sociales.',
					image: '/assets/images/glosario/Glosario_10.png',
					source: {
						fuente: 'Fuente: Organización Mundial de la Salud, Salud Mental del adolescente. [en línea]',
						link: 'https://www.who.int/es/news-room/fact-sheets/detail/adolescent-mental-health',
					},
					doYouKnow: null,
				},
			]
		},
		{
			category: 'Género y discriminación',
			image_category: '/assets/images/glosario/generoDiscriminacion.png',
			preguntas: [
				{
					title: '¿En qué momento hay discriminación?',
					description: 'La discriminación existe cuando una persona no puede disfrutar de sus derechos humanos, o de otros derechos, debido a que se le da un trato diferente e injustificado por motivos de sexo, género, ideas políticas, religión, etc.',
					image: '/assets/images/glosario/Glosario_11.png',
					source: {
						fuente: 'Fuente: Amnistía Internacional, Discriminación, [en línea]',
						link: 'https://www.amnesty.org/es/what-we-do/discrimination/',
					},
					doYouKnow: null,
				},
				{
					title: '¿Cuáles son las principales causas de discriminación en México?',
					description: 'Se estima que en México las principales razones de discriminación son por apariencia física, tono de piel, clase social, lugar de vivienda, sexo, creencias religiosas, forma de hablar u orientación sexual, por mencionar algunas.',
					image: '/assets/images/glosario/Glosario_12.png',
					source: {
						fuente: 'Fuente: Universidad Veracruzana, Discriminación en México, presente en todos los ámbitos: académicos, [en línea]',
						link: 'https://www.uv.mx/prensa/banner/discriminacion-en-mexico-presente-en-todos-los-ambitos-academico/#:~:text=Los%20principales%20motivos%20de%20discriminaci%C3%B3n,vive%2C%20sexo%20y%20orientaci%C3%B3n%20sexual.',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la igualdad de género?',
					description: 'La igualdad de género significa que “mujeres, hombres, niñas y niños deban gozar, por igual, de los mismos derechos, recursos, oportunidades y protecciones”.',
					image: '/assets/images/glosario/Glosario_13.png',
					source: {
						fuente: 'Fuente: UNICEF, Igualdad de género, [en línea]',
						link: 'https://www.unicef.org/lac/igualdad-de-genero#:~:text=La%20igualdad%20de%20g%C3%A9nero%2C%20para,%2C%20recursos%2C%20oportunidades%20y%20protecciones',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué son los roles y estereotipos de género?',
					description: 'Los roles y estereotipos de género son las funciones, etiquetas o responsabilidades que las mujeres y hombres tienen porque la sociedad lo dice. Por ejemplo, las mujeres cuidan a las y los hijos o hacen el quehacer del hogar; mientras que los hombres salen a trabajar o reparan el automóvil.',
					image: '/assets/images/glosario/Glosario_14.png',
					source: {
						fuente: 'Fuente: INE, ¿Qué se entiende por género? [en línea]',
						link: 'https://igualdad.ine.mx/wp-content/uploads/2020/07/Guia_Prevencion_Violencia_Politica_Texto_3.pdf',
					},
					doYouKnow: null,
				},
			]
		},
		{
			category: 'Medio ambiente',
			image_category: '/assets/images/glosario/medioAmbiente.png',
			preguntas: [
				{
					title: '¿Qué es el cuidado del planeta?',
					description: 'El cuidado del planeta es la manera en que somos responsables de nuestras acciones con el medio ambiente, siempre protegiendo la naturaleza para tener mejores oportunidades y calidad de vida.',
					image: '/assets/images/glosario/Glosario_15.png',
					source: {
						fuente: 'Fuente: ONU-Programa para el Medio Ambiente, Medio ambiente bajo revisión, [en línea]',
						link: 'https://www.unep.org/explore-topics/environment-under-review/why-does-environment-under-review-matter',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es el calentamiento global?',
					description: 'El calentamiento global es el aumento de la temperatura de la Tierra por el uso descontrolado de sustancias que producen gases que se quedan acumulados en la superficie del planeta. Esto genera consecuencias directas en nuestros océanos, bosques y montañas, lo que provoca el cambio climático y con ello cambios negativos en nuestro entorno.',
					image: '/assets/images/glosario/Glosario_17.png',
					source: {
						fuente: 'Fuente: National Geographic, ¿Qué es el calentamiento global? [en línea]',
						link: 'https://www.nationalgeographic.es/medio-ambiente/que-es-el-calentamiento-global',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la contaminación ambiental?',
					description: 'Es el uso sin control de productos o servicios que dañan los recursos naturales de nuestro planeta, una de sus principales consecuencias es un ambiente inseguro para todos los seres vivos.',
					image: '/assets/images/glosario/Glosario_19.png',
					source: {
						fuente: 'Fuente: Fundación AQUAE, ¿Qué es la contaminación ambiental? [en línea]',
						link: 'https://www.fundacionaquae.org/wiki/causas-contaminacion-ambiental/',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la biodiversidad?',
					description: 'Se entiende por biodiversidad a la variedad de los organismos vivos, es decir, a todas las especies de plantas, animales, hongos, microorganismos y ecosistemas.',
					image: '/assets/images/glosario/Glosario_16.png',
					source: {
						fuente: 'Fuente: Biodiversidad mexicana, ¿Qué es la biodiversidad?, [en línea]',
						link: 'https://www.biodiversidad.gob.mx/biodiversidad/que_es',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es la extinción de las especies?',
					description: 'Es la desaparición de una especie (plantas o animales) en el planeta; en muchas ocasiones se debe al impacto directo o indirecto de las actividades humanas.',
					image: '/assets/images/glosario/Glosario_18.png',
					source: {
						fuente: 'Fuente: Biodiversidad mexicana, Extinción, [en línea]',
						link: 'https://www.biodiversidad.gob.mx/especies/extincion',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué se entiende por reciclaje?',
					description: 'Es el uso, transformación o manejo especial de un residuo (comúnmente denominado “basura”) para darle más de un uso antes de desecharlo, esto con la finalidad de utilizar menos productos contaminantes y dar más vida a los recursos que ya existen.',
					image: '/assets/images/glosario/Glosario_20.png',
					source: {
						fuente: 'Fuente: Greenpeace, El estado del reciclaje en México, [en línea]',
						link: ' https://cdn2.hubspot.net/hubfs/2617486/Greenpeace/templates/pages/alianza/estado-del-reciclaje-reporte-completo.pdf',
					},
					doYouKnow: null,
				},
			]
		},
		{
			category: 'Covid-19',
			image_category: '/assets/images/glosario/covid.png',
			preguntas: [
				{
					title: '¿Qué es una pandemia?',
					description: 'Consiste en una enfermedad con propagación rápida por todo el mundo, afectando a miles de personas.',
					image: '/assets/images/glosario/Glosario_21.png',
					source: {
						fuente: 'Fuente: National Geographic, La diferencia entre pandemia y epidemia, [en línea]',
						link: 'https://www.nationalgeographic.com.es/ciencia/diferencia-entre-epidemia-y-pandemia_15297',
					},
					doYouKnow: null,
				},
				{
					title: '¿Qué es el COVID-19?',
					description: '“Los coronavirus son una familia de virus que causan enfermedades (desde el resfriado común hasta enfermedades respiratorias más graves) y circulan entre humanos y animales. En este caso, se trata del SARS-COV2; apareció en China en diciembre de 2019 y provoca una enfermedad llamada COVID-19, que se extendió por el mundo y fue declarada pandemia global por la Organización Mundial de la Salud.”',
					image: '/assets/images/glosario/Glosario_22.png',
					source: {
						fuente: 'Fuente: Gobierno de México, ¿Qué es el coronavirus? [en línea]',
						link: 'https://coronavirus.gob.mx/covid-19/',
					},
					doYouKnow: null,
				},
			]
		},
	];

	const conceptsTwoLines = [concepts[0],concepts[2],concepts[4],concepts[1],concepts[3]];
	const conceptsThreeLines = [concepts[0],concepts[3],concepts[1],concepts[4],concepts[2]];

	const handleCardOpen = (event, title, answer, source, img_category) => {
		event.preventDefault();
		setTitleModal(title);
		setAnswerModal(answer);
		setSourceModal(source);
		setImgCategoryModal(img_category);
		setShowModal(true);
	} 
  return(
    <div className='faq-background'>
			<Container className='container-glosario p-5' >
				<div className="text-title pt-4">
					<h1>
						Glosario
					</h1>
				</div>
				<hr />
				<br/><br/>
				<div className="category-gallery">
					{/* Dependiendo de la cantidad de columnas, es el orden de los conceptos */}
					<GlosarioColumnas
						concepts={concepts}
						handleCardOpen={handleCardOpen}
						columnas={1}
					/>
					<GlosarioColumnas
						concepts={conceptsTwoLines}
						handleCardOpen={handleCardOpen}
						columnas={2}
					/>
					<GlosarioColumnas
						concepts={conceptsThreeLines}
						handleCardOpen={handleCardOpen}
						columnas={3}
					/>
				</div>
			</Container>
			<div className="position-relative align-items-center">
				<CardPopup
					show={showModal}
					handleClose={()=>setShowModal(false)}
					title={titleModal}
					answer={answerModal}
					source={sourceModal}
					img_category={imgCategoryModal}
				>
				</CardPopup>
			</div>
		</div>
  );
}

export default Glosario;
