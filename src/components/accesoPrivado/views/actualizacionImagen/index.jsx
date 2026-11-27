import React from 'react'
import { useState, useEffect } from "react"
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { Form, Button } from 'react-bootstrap';
import { cleanUpload, uploadAction } from '../../../../actions/uploadAction';
import Alert from '../alert';

const ActualizacionImagen = (props) => {
  const uploadImage = useSelector((state) => state.uploadImage);
  const { error, success } = uploadImage;
  const [file, setFile] = useState(null);
  const dispatch = useDispatch();

  useEffect(() => {
    if (error || success) {
      setTimeout(() => {
        dispatch(cleanUpload());
      }, 5100);
      //setUserInfo(.userInfo);
    }
  }, [error, success]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(uploadAction(file, props.id));
  }

  const handleChange = (e) => {
      setFile(e.target.files[0]);
  }

  return (
    <div>
    {success && (
        <Alert variant="success">
            ¡Imagen actualizada con exito!
        </Alert>
    )}
    {error && <Alert variant="danger">{error}</Alert>}
    <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
            <Form.Label>Cambiar imagen de perfil</Form.Label>
            <Form.Control type="file" name="imagen" onChange={handleChange} />
        </Form.Group>
        <Button
            type="submit"
            >
            Subir Imagen
        </Button>
    </Form>
    </div>
  )
}

export default ActualizacionImagen;
