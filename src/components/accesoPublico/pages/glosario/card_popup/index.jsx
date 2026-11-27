import React from "react";
import { Button, Modal } from "react-bootstrap";
import './card_popup.css';

const CardPopup = (props) => {
	return (
		<Modal show={props.show} onHide={props.handleClose} centered dialogClassName="modal-dialog-glosario">
			<Modal.Header closeButton className="modal-header-glosario">
				<img src={props.img_category} className="img-glosario"></img>
			</Modal.Header>
			<Modal.Body className="modal-body-glosario">
					<div className="col-12 px-5 pb-5 mb-4">
						<div className="concept-title">
							{props.title} <br/>
						</div>
						<div className="concept-answer">
							<br />
							{props.answer} <br/> <br/>
						</div>
						<div className="concept-source">
							{props.source.fuente} <br/>
							<a href={props.source.link} target="_blank" rel="noopener noreferrer">
								{props.source.link}
							</a>
						</div>
					</div>
			</Modal.Body>
			{
				props.withFooter
					? <Modal.Footer>
							<Button variant="secondary" onClick={props.handleClose}>
								Close
							</Button>
							<Button variant="primary" onClick={props.handleClose}>
								Save Changes
							</Button>
						</Modal.Footer>
					: null
			}
		</Modal>
	);
};

export default CardPopup;