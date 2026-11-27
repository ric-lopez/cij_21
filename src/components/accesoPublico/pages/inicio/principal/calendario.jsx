import React, { useState, useEffect } from 'react'
import { Carousel, Row, Col } from 'react-bootstrap';
import Popup from '../../../structure/popup';
import Eventos from './eventos';
import {PlayCircle} from "react-bootstrap-icons";
import TutorialModalContent from './tutorialModal/tutorialModalContent';
const eventos = [
	{
		estado: 'Yucatán',
		imagen: '/assets/images/calendario/evento_yucatan.png',
		fecha: '2022-05-27',
		horario: '11.00 hrs',
		tipo: 'Híbrida',
		liga: ''
	},
	{
		estado: 'Chiapas',
		imagen: '/assets/images/calendario/evento_chiapas.png',
		fecha: '2022-06-08',
		horario: '09:30 hrs',
		tipo: 'Híbrida',
		liga: 'https://www.iepc-chiapas.org.mx/',
		red: 'https://www.facebook.com/INEChiapas'
	},
	{
		estado: 'Nayarit',
		imagen: '/assets/images/calendario/evento_nayarit.png',
		fecha: '2022-06-08',
		horario: '09:00 hrs',
		tipo: 'Presencial',
		liga: 'https://ieenayarit.org/',
		red: 'https://www.facebook.com/INENAYARIT18'
	},
	{
		estado: 'Veracruz',
		imagen: '/assets/images/calendario/evento_veracruz.png',
		fecha: '2022-06-09',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.oplever.org.mx/'
	},
	{
		estado: 'Tlaxcala',
		imagen: '/assets/images/calendario/evento_tlaxcala.png',
		fecha: '2022-06-13',
		horario: '12:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.itetlax.org.mx/ite2020/index.html'
	},
	{
		estado: 'Jalisco',
		imagen: '/assets/images/calendario/evento_jalisco.png',
		fecha: '2022-06-14',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'http://www.iepcjalisco.org.mx/'
	},
	{
		estado: 'Baja California Sur',
		imagen: '/assets/images/calendario/evento_baja_california_sur.png',
		fecha: '2022-06-15',
		horario: '9:30 hrs (hora local)',
		tipo: 'Presencial',
		liga: 'https://www.ieebcs.org.mx/'
	},
	{
		estado: 'Campeche',
		imagen: '/assets/images/calendario/evento_campeche.png',
		fecha: '2022-06-15',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.ieec.org.mx/'
	},
	{
		estado: 'Chihuahua',
		imagen: '/assets/images/calendario/evento_chihuahua.png',
		fecha: '2022-06-15',
		horario: '11:00 hrs (hora local)',
		tipo: 'Presencial',
		liga: 'https://www.ieechihuahua.org.mx/'
	},
	{
		estado: 'Coahuila',
		imagen: '/assets/images/calendario/evento_coahuila.png',
		fecha: '2022-06-15',
		horario: '11:00 hrs.',
		tipo: 'Híbrida',
		liga: 'http://www.iec.org.mx/v1/index.php'
	},
	{
		estado: 'Baja California',
		imagen: '/assets/images/calendario/evento_baja_california.png',
		fecha: '2022-06-16',
		horario: '10:00 hrs (hora local)',
		tipo: 'Presencial',
		liga: 'https://ieebc.mx/'
	},
	{
		estado: 'Zacatecas',
		imagen: '/assets/images/calendario/evento_zacatecas.png',
		fecha: '2022-06-16',
		horario: '10:00  hrs',
		tipo: 'Híbrida',
		liga: 'http://www.ieez.org.mx/'
	},
	{
		estado: 'Sinaloa',
		imagen: '/assets/images/calendario/evento_sinaloa.png',
		fecha: '2022-06-17',
		horario: '9:30 hrs (hora local)',
		tipo: 'Digital',
		liga: 'https://www.ieesinaloa.mx/'
	},
	{
		estado: 'Sonora',
		imagen: '/assets/images/calendario/evento_sonora.png',
		fecha: '2022-06-17',
		horario: '11:00 hrs (hora local)',
		tipo: 'Presencial',
		liga: 'http://www.ieesonora.org.mx/'
	},
	{
		estado: 'Querétaro',
		imagen: '/assets/images/calendario/evento_queretaro.png',
		fecha: '2022-06-20',
		horario: '10:30 hrs',
		tipo: 'Presencial',
		liga: 'https://ieeq.mx/',
		red: 'https://www.facebook.com/INEQRO'
	},
	{
		estado: 'Nuevo León',
		imagen: '/assets/images/calendario/evento_nuevo_leon.png',
		fecha: '2022-06-22',
		horario: '16:30 hrs',
		tipo: 'Presencial',
		liga: 'https://www.ceenl.mx/'
	},
	{
		estado: 'Quintana Roo',
		imagen: '/assets/images/calendario/evento_quintana_roo.png',
		fecha: '2022-06-22',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.ieqroo.org.mx/'
	},
	{
		estado: 'Tabasco',
		imagen: '/assets/images/calendario/evento_tabasco.png',
		fecha: '2022-06-22',
		horario: '11:00 hrs',
		tipo: 'Híbrida',
		liga: 'http://iepct.mx/'
	},
	{
		estado: 'Aguascalientes',
		imagen: '/assets/images/calendario/evento_aguascalientes.png',
		fecha: '2022-06-23',
		horario: '11:00 hrs',
		tipo: 'Híbrida',
		liga: '',
		red: 'https://www.facebook.com/INEAguascalientes'
	},
	{
		estado: 'Durango',
		imagen: '/assets/images/calendario/evento_durango.png',
		fecha: '2022-06-23',
		horario: '10:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.iepcdurango.mx/IEPC_DURANGO/'
	},
	{
		estado: 'Puebla',
		imagen: '/assets/images/calendario/evento_puebla.png',
		fecha: '2022-06-23',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.ieepuebla.org.mx/'
	},
	{
		estado: 'Oaxaca',
		imagen: '/assets/images/calendario/evento_oaxaca.png',
		fecha: '2022-06-24',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'https://www.ieepco.org.mx/'
	},
	{
		estado: 'San Luis Potosí',
		imagen: '/assets/images/calendario/evento_san_luis_potosi.png',
		fecha: '2022-06-24',
		horario: '11:00 hrs',
		tipo: 'Híbrida',
		liga: 'http://www.ceepacslp.org.mx/ceepac/'
	},
	{
		estado: 'Tamaulipas',
		imagen: '/assets/images/calendario/evento_tamaulipas.png',
		fecha: '2022-06-24',
		horario: '11:00 hrs',
		tipo: 'Presencial',
		liga: 'http://www.ceepacslp.org.mx/ceepac/',
		red: 'https://www.facebook.com/ifejle.tamaulipas'
	},
	{
		estado: 'Michoacán',
		imagen: '/assets/images/calendario/evento_michoacan.png',
		fecha: '2022-06-28',
		horario: '11:00hrs',
		tipo: 'Híbrida',
		liga: 'http://www.iem.org.mx/index.php'
	},
	{
		estado: 'Colima',
		imagen: '/assets/images/calendario/evento_colima.png',
		fecha: '2022-06-28',
		horario: '11:00 hrs',
		tipo: 'Híbrida',
		liga: 'https://ieecolima.org.mx/'
	},
	{
		estado: 'Hidalgo',
		imagen: '/assets/images/calendario/evento_hidalgo.png',
		fecha: '2022-06-28',
		horario: '11:00 hrs.',
		tipo: 'Híbrida',
		liga: 'http://www.ieehidalgo.org.mx/'
	},
	{
		estado: 'México',
		imagen: '/assets/images/calendario/evento_mexico.png',
		fecha: '2022-06-28',
		horario: '11:30 hrs',
		tipo: 'Híbrida',
		liga: 'https://www.ieem.org.mx/',
		red: 'https://www.facebook.com/INEedomexico'
	},
	{
		estado: 'Guerrero',
		imagen: '/assets/images/calendario/evento_guerrero.png',
		fecha: '2022-06-29',
		horario: '11:00 hrs',
		tipo: 'Híbrida',
		liga: 'http://www.iepcgro.mx/'
	},
	// { Hasta nuevo aviso *****************************************
	// 	estado: 'Ciudad de México',
	// 	imagen: '/assets/images/calendario/evento_ciudad_de_mexico.png',
	// 	fecha: '2022-05-27',
	// 	horario: '12:00 hrs',
	// 	tipo: 'Presencial',
	// 	liga: ''
	// },
	// {
	// 	estado: 'Guanajuato',
	// 	imagen: '/assets/images/calendario/evento_guanajuato.png',
	// 	fecha: '2022-06-16',
	// 	horario: '11:30 hrs',
	// 	tipo: 'Híbrida',
	// 	liga: 'https://www.ieeg.mx/'
	// },
	// {
	// 	estado: 'Morelos',
	// 	imagen: '/assets/images/calendario/evento_morelos.png',
	// 	fecha: '2022-06-20',
	// 	horario: '10:00 hrs',
	// 	tipo: 'Presencial',
	// 	liga: 'http://impepac.mx/'
	// },
];

const Calendario = () => {
	const [showModal, setShowModal] = useState(false);
	const [eventSelected, setEventSelected] = useState(null);
	const [showTutorialModal, setShowTutorialModal] = useState(false);
	
	useEffect(() => {
		if( !localStorage.getItem('ingreso') ){
			setShowTutorialModal(true);
			localStorage.setItem('ingreso',1);
		} else {
			setShowTutorialModal(false);
		}
	}, []);

	const selectEvent = (event) => {
		setEventSelected(event);
		setShowModal(true);
	};

	const isDateInRange = (dateString) => {
		const date = new Date(dateString);
		const now = new Date();
		const oneWeekLater = new Date(now.getTime());
		oneWeekLater.setDate(oneWeekLater.getDate() + 7);
		return now.getTime() <= date.getTime() && date.getTime() <= oneWeekLater.getTime();
	};
	const currentEvents = () => {
		let currentEvents = [];
		eventos.forEach(event => {
			if (isDateInRange(event.fecha)) {
				currentEvents.push(event);
			}
		});
		return currentEvents;
	};
  return (
		<div className='calendario'>
			{
				currentEvents().length > 0 ?
					<Carousel variant='dark' indicators={false}>
						{
							currentEvents().map((event, index) => {
								return (
									<Carousel.Item key={index}>
										<a href='#' onClick={()=>{selectEvent(event)}}>
											<img
												className='item'
												src={event.imagen}
											/>
										</a>
									</Carousel.Item>
								)
							})
						}
					</Carousel>
				:
					<Row>
						<Col xs={3}>
						<div className='introduccion text-justify description'>
							<button
							type='button'
							className='btn btn-success'
							onClick={() => {setShowTutorialModal(true);}}
							>
							<PlayCircle />
							Ver tutorial
							</button>
						</div>
						</Col>
						<Col xs={6}>
						<span className='consulta-resultados'>
							Consulta tus resultados aquí:
						</span>
						</Col>
					</Row>
			}
			<Popup
				show={showModal}
				handleClose={()=>setShowModal(false)}
				title='Próximos Eventos'
			>
				<Eventos eventSelected={eventSelected} events={currentEvents()} setEventSelected={setEventSelected} />
			</Popup>
			<Popup
				show={showTutorialModal}
				handleClose={()=>setShowTutorialModal(false)}
				title='Tutorial'
				verticalAlign
			>
				<TutorialModalContent />
			</Popup>
    </div>
  );

};

export default Calendario;
