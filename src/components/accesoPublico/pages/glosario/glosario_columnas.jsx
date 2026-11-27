import React from "react";
import { Card, Col, Row } from "react-bootstrap";

const GlosarioColumnas = ({columnas = 1, concepts, handleCardOpen}) => {
	return (
		<div className={`glosario-${columnas}`}>
			{
				concepts.map((concept, index) => {
					const lastCardClass = index === concepts.length - 1 ? 'last-card' : '';
					if (concept.category === 'Covid-19'){
						return (
							<Card key={index} className={`border-3 pb-5 ${lastCardClass}`}>
								<div>
									<div className="d-flex pb-4">
										<img src={concept.image_category}
											className='img-header-glosario d-inline-block align-top img-fluid shadow-4 pb-5'
											loading='lazy'
										>
										</img>
									</div>
									<Row>
										{
											concept.preguntas.map((pregunta, indice)=> {
												return(
													<Col xs={6} key={indice}>
														<img
															key={indice}
															src={pregunta.image}
															className='img-glosario-covid gallery-pic d-inline-block align-top img-fluid shadow-4 pb-2'
															loading='lazy'
															onClick={(e) => {handleCardOpen(e, pregunta.title, pregunta.description, pregunta.source, concept.image_category)}}
														/>
													</Col>
												);
											})	
										}
									</Row>
								</div>
							</Card>
						)
					}else{
						return (
							<Card key={index} className={`border-3 pb-4 ${lastCardClass}`}>
								<div>
									<div className="d-flex pb-5">
										<img src={concept.image_category}
											className='img-header-glosario d-inline-block align-top img-fluid shadow-4 pb-2'
											loading='lazy'
										>
										</img>
									</div>
									<div>
										<div className="gallery">
										{
											concept.preguntas.map((pregunta, indice)=> {
												return(
													<img
														key={indice}
														src={pregunta.image}
														className='img-glosario gallery-pic d-inline-block align-top img-fluid shadow-4 pb-2'
														loading='lazy'
														onClick={(e) => {handleCardOpen(e, pregunta.title, pregunta.description, pregunta.source, concept.image_category)}}
													/> 	
												);
											})
										}
										</div>
									</div>
								</div>
							</Card>
						);
					}
				})
			}
		</div>
	);
}

export default GlosarioColumnas;