import React from 'react'
import { Form } from 'react-bootstrap';
import { formatos } from '../creacionAccion/formatos';
import { useSelector } from 'react-redux';

const SelectModulo = ({onChange, tipoFormato}) => {
  const formatosKeys = Object.keys(formatos);
  const { userInfo } = useSelector((state) => state.userLogin);

  return (
    <Form.Select
        aria-label='Seleccina un módulo'
        onChange={onChange}
        value={tipoFormato}
      >
        <option value={"NO_SELECCIONADO"}>
          Selecciona un módulo
        </option>
        {
          formatosKeys.map((key, index) => {
            const modulo = formatos[key];
            if(userInfo.prioridad === 'distrito' && modulo.id === 'identificacion'){
              null;
            }else{
              return (<option key={index} value={key}>
                {modulo.nombre}
              </option>)
            }
          })
        }
      </Form.Select>
  )
}

export default SelectModulo
