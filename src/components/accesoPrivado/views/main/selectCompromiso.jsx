import React, {useEffect} from 'react'
import { Form } from 'react-bootstrap';
import { useDispatch,useSelector } from 'react-redux';
import { getCumplimientoByCompromiso } from '../../../../actions/accionActions';

const SelectCompromiso = ({onChange, compromiso}) => {
    const { userInfo } = useSelector((state) => state.userLogin);
    const dispatch = useDispatch();

    useEffect(()=> {
      if (userInfo) {
        dispatch(getCumplimientoByCompromiso());
      }
    },[]);
    const { compromisos } = useSelector((state) => state.accionListCompromisos);
    
    return (
      <Form.Select
          aria-label='Seleccina un compromiso'
          onChange={onChange}
          value={compromiso}
        >
          <option value={"NO_SELECCIONADO"}>
            Selecciona un compromiso
          </option>
          {
            compromisos?.map((key, index) => {
                const compromiso = compromisos[index];
                return (<option key={index} value={compromiso.id_compromiso}>
                  {compromiso.nombre_accion}
                </option>)
              })
          }
        </Form.Select>
    )
}

export default SelectCompromiso
