import React, { useEffect, useState } from 'react';
import {
  Button,
  Card,
  Container,
  Row,
  Col,
  Form,
  Accordion,
  useAccordionButton,
  Alert,
} from 'react-bootstrap';
import {
  useDispatch,
  useSelector
} from 'react-redux';
import './creacionAccion.css';
import { Trash, PlusCircle, Pencil, FileCode, FileRuled } from 'react-bootstrap-icons'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { createAccion, editAccion, getMesasDeliberacion } from '../../../../actions/accionActions';
import { getApiUrl } from '../../../../actions/helper';
import { formatos } from './formatos';
import {ACCION_SET_COMPROMISO_SUCCESS } from "../../../../reducers/constants/accionConstants";

const NO_SELECCIONADO = 'NO_SELECCIONADO';
const CUMPLIMIENTO = 'CUMPLIMIENTO';

export const tipos = {
  ONE_CHECK: 'ONE_CHECK',
  ONE_CHECK_LAST_OPEN: 'ONE_CHECK_LAST_OPEN',
  OPEN: 'OPEN',
  OPEN_DINAMICO: 'OPEN_DINAMICO',
  FILE: 'FILE',
  SELECT: 'SELECT',
  DATE: 'DATE',
};
const CreacionAccion = () => {
  const formatosKeys = Object.keys(formatos);
  const { compromiso } = useSelector((state) => state.accionSetCompromiso);
  const [moduloKey, setModuloKey] = useState(NO_SELECCIONADO);
  const [updatedModulo, setUpdatedModulo] = useState((compromiso ? CUMPLIMIENTO : NO_SELECCIONADO));
  const [values, setValues] = useState({});
  const [evidencias, setEvidencias] = useState([]);
  const [newEvidencias, setNewEvidencias] = useState([]);
  const [guardando, setGuardando] = useState(false);
  const [ errores, setErrores ] = useState([]);
  const [ emptyCampos, setEmptyCampos] = useState(null);
  const [newEvidenciasRespuesta, setNewEvidenciasRespuesta] = useState([]);
  const [evidenciasRespuestas, setEvidenciasRespuestas] = useState([]);
  const [ validateMessage, setValidateMessage ] = useState(null);
  const [ camposDinamicos, setcamposDinamicos ] = useState({});

  const navigate = useNavigate();
  const search = useLocation().search;
  const accionId = new URLSearchParams(search).get('accion');
  const dispatch = useDispatch();
  const { accions } = useSelector((state) => state.accionList);
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;
  const { mesas } = useSelector((state) => state.accionListMesas);
  //const camposAgregables = ['nombre_comentador', 'cargo_comentador', 'otro_interventor'];
  //const [camposAgregables, setAgregables ]= useState([]);


  useEffect(()=> {
    if (userInfo) {
      dispatch(getMesasDeliberacion());
    }
  },[]);

  useEffect(()=> {
    if (compromiso) {
      console.log('obteniendo compromiso', compromiso);
      console.log(moduloKey);
      setModuloKey('CUMPLIMIENTO');
      setEvidencias([]);
      const newValues = {};
      newValues['compromiso'] = compromiso;
      setValues(newValues);
      formatos['DELIBERACION'].secciones.map((seccion) =>{
        console.log(seccion);
        cleanElements(seccion);
      })
      console.log(moduloKey);
    }
  },[compromiso]);

  const cleanData = () => {
    setGuardando(false);
    dispatch({type:'ACCION_SET_COMPROMISO_CLEAN'})
    navigate('/admin');
  }

  const cleanUnnecesaryCampos = () => {
    const newValues = {...values};
    let hasJuntaDirectiva = false;
    formatos[moduloKey].secciones.map((seccion) => {
        seccion.campos.forEach(campo => {
          if (seccion.multiple) {
            if (newValues[campo.id]) {
              newValues[campo.id] = null;
            }
          }
          if (campo.dependencia) {
            const dependenciaElement = document.getElementById(`${campo.dependencia}-${campo.dependencia_respuesta}`);
            if (!dependenciaElement?.checked) {
              newValues[campo.id] = null;
            }
          }
          if(campo.id === 'junta_ejecutiva'){
            hasJuntaDirectiva = true;
          }
        });
    });
    if(!hasJuntaDirectiva){
      newValues['junta_ejecutiva'] = 'JLE';
    }
    if (camposDinamicos != {}){
      Object.keys(camposDinamicos).forEach(key => {
        const k = key.split('-')[0];
        const dinamicos = Object.fromEntries(Object.entries(newValues).filter(([llave]) => llave.includes(k+'-')));
        Object.keys(dinamicos).forEach( myKey => {
          if(dinamicos[myKey] === '' ){
            delete newValues[myKey];
          }
        });
      });
    }
    return newValues;
  }

  const submitHandler = async (e) => {
    const isComplete = isFormComplete();
    if(isComplete.length === 0){
      e.preventDefault();
      setGuardando(true);
      const values = cleanUnnecesaryCampos();
      setErrores(isComplete);
      if (accionId) {
        dispatch(editAccion({
          id: accionId,
          formato: moduloKey,
          ...values,
          evidencias: evidencias,
          evidencias_resp: JSON.stringify(evidenciasRespuestas),
          evidenciaDocumento: newEvidencias,
          evidenciaRespuestas: newEvidenciasRespuesta,
        })).then(() => {
          cleanData();
        });
      } else {
        dispatch(createAccion({
          formato: moduloKey,
          ...values,
          evidencias: evidencias,
          evidenciaDocumento: newEvidencias,
          evidenciaRespuestas: newEvidenciasRespuesta,
        })).then(() => {
          cleanData();
        });
      }
    }else{
      setErrores(isComplete);
      setEmptyCampos("Por favor llena todos los campos");
    }
  };

  const isFormComplete = () => {
    let new_error = [];
    formatos[moduloKey].secciones.map((seccion) => {
      seccion.campos.map((campo) => {
        if (campo.obligatorio){
          if (!values[campo.id]) {
            if (campo.tipo !== tipos.FILE) {
              new_error.push(campo.nombre);
            } else if(newEvidencias.length === 0 && evidencias.length === 0) {
              new_error.push(campo.nombre);
            }
          }
          if (campo.tipo === tipos.SELECT && values[campo.id] === '0') {
            new_error.push(campo.nombre);
          }
          if (campo.tipo === tipos.OPEN && validateMessage){
            new_error.push(campo.nombre);
          }
        }
      });
    });
    return new_error;
  }

  const redirectToPrincipal = () => window.location.href = '/admin';

  const selectModulo = (event) => {
    setModuloKey(NO_SELECCIONADO);
    const value = event.target.value;
    setUpdatedModulo(value);
  };

  useEffect(() => {
    setModuloKey(updatedModulo);
  }, [updatedModulo]);

  // useEffect(() => {
  //   if (userInfo.prioridad === 'ine') {      
  //     navigate('/admin');
  //   }
  // }, []);
  useEffect(() => {
    if (userInfo.prioridad === 'ine') {
      const newValues = {};
      newValues['entidad'] = 33;
      newValues['junta_ejecutiva'] = 43;
      setValues(newValues);
    }
  }, []);

  const getAccionEdit = (accionId) => {
    let accion_result;
    accions.forEach(accion => {
      if(accion !== undefined){
        if(accion.formato === 'CUMPLIMIENTO'){
          accion.acciones.forEach(cumplimiento => {
            if(cumplimiento.id === accionId){
              accion_result = cumplimiento;
            }  
          })
        }else{
          if(accion.id === accionId){
            console.log(accion.id, accionId);
            console.log(accion.id === accionId);
            accion_result = accion;
          }
        }
      }
    })
    return accion_result;
  }
  useEffect(() => {
    if (accionId) {
      const accion = getAccionEdit(accionId);
      if (!accion){
        redirectToPrincipal();
      } else {
        setModuloKey(accion.formato);
        setEvidencias(accion.evidencias);
        setEvidenciasRespuestas(accion.evidenciasRespuestas);
        const currentValues = {};
        const keys = Object.keys(accion);
        keys.forEach(key => {
          if (key !== 'formato' && key !== 'evidencias' && key != 'evidenciasRespuestas') {
            currentValues[key] = accion[key];
          }
        });
        setValues(currentValues);

        let newAgregables = [];
        formatos[accion.formato].secciones.forEach(seccion => {
          seccion.campos.forEach(campo => {
            if(campo.agregable){
              newAgregables.push(campo.id);
            }
          })
        })
        let newCamposDin = {...camposDinamicos};
        newAgregables.forEach(campo => {
          const dinamicos = Object.fromEntries(Object.entries(currentValues).filter(([llave]) => llave.includes(campo)));
          delete dinamicos[campo];
          let indices = [];
          Object.keys(dinamicos).forEach(k => {
            let k_sep = k.split('-');
            let indice = parseInt(k_sep[k_sep.length - 1]);
            indices.push(indice);
          });
          newCamposDin[campo+'-dinamicos'] = indices;
        })
        setcamposDinamicos(newCamposDin);
      }
    }
  },[accionId]);

  useEffect(() => {
    if (emptyCampos) {
        setTimeout(() => {
            setEmptyCampos(null)
        }, 5100);
    }
  }, [emptyCampos]);

  const setValue = (campo, event) => {
    const newValues = {...values};
    newValues[campo.id] = event.target.value;
    setValues(newValues);
  }

  const setOneCheck = (campo, event) => {
    const newValues = {...values};
    const group = document.getElementById(campo.id);
    const inputs = group.getElementsByTagName('input');
    const multipleChecked = [];
    for(let i = 0; i < inputs.length; i++) {
      if(inputs[i].type.toLowerCase() === 'checkbox') {
        if (campo.multiple) {
          const otro = document.getElementById(`${inputs[i].id}-input`);
          if (inputs[i].checked) {
            const value = inputs[i].id.split('-')[1];
            multipleChecked.push(value);
            if (otro) {
              newValues[`${campo.id}_otro`] = otro.value;
            }
          } else {
            if (otro) {
              newValues[`${campo.id}_otro`] = null;
            }
          }
        } else {
          if(inputs[i].id === event.target.id) {
            newValues[campo.id] = inputs[i].checked ? inputs[i].id.split('-')[1] : null;
            const otro = document.getElementById(`${inputs[i].id}-input`);
            if (newValues[campo.id] && otro) {
              newValues[`${campo.id}_otro`] = otro.value;
            } else if (newValues[`${campo.id}_otro`]) {
              newValues[`${campo.id}_otro`] = null;
            }
          } else {
            inputs[i].checked = false;
          }
        }
      }
    }
    if (campo.multiple) {
      newValues[campo.id] = multipleChecked;
    }
    setValues(newValues);
  }

  const setLastCheckInput = (campo, event) => {
    const value = event.target.value;
    const index = event.target.id.split('-')[1];
    const element = document.getElementById(`${campo.id}-${index}`);
    if (value && value.length > 0) {
      element.disabled = false;
    } else {
      if (element.checked) {
        element.checked = false;
        const newValues = {...values};
        newValues[campo.id] = null;
        newValues[`${campo.id}_otro`] = null;
        setValues(newValues);
      }
      element.disabled = true;
    }
  }

  const hasText = (idElement, campo, index, seccion) => {
    const element = document.getElementById(idElement);
    if (element) {
      if (!seccion) {
        return !!element.innerHTML;
      }
    }
    return accionId && ((Number.parseInt(values[campo.id]) === index) || (campo.multiple && values[campo.id]?.includes(`${index}`)));
  }
  const addNewEvidencia = (file, campoId) => {
    if (file) {
      if (campoId === 'evidencia_respuesta'){
        setNewEvidenciasRespuesta([...newEvidenciasRespuesta, file]);
      }else{
        setNewEvidencias([...newEvidencias, file]); 
      }
      console.log(newEvidencias);
      console.log(newEvidenciasRespuesta);
    }
  }

  const deleteEvidencia = (index, campoId) => {
    console.log(campoId);
    if(campoId == 'evidencia_respuesta'){
      const newList = [...evidenciasRespuestas];
      newList.splice(index,1);
      setEvidenciasRespuestas(newList);  
    }else{
      const newList = [...evidencias];
      newList.splice(index,1);
      setEvidencias(newList);
    }
  }

  const deleteNewEvidencia = (index, campoId) => {
    if(campoId== 'evidencia_respuesta'){
      const newList = [...newEvidenciasRespuesta];
      newList.splice(index,1);
      setNewEvidenciasRespuesta(newList);
    }else{
      const newList = [...newEvidencias];
      newList.splice(index,1);
      setNewEvidencias(newList);
    }
  }

  const cleanCampo = (campo) => {
    switch(campo.tipo) {
      case tipos.OPEN: {
        const element = document.getElementById(campo.id);
        if (element){
          element.value = null;
        }
        break;
      }
      case tipos.ONE_CHECK:
        campo.opciones.map((opcion, index) => {
          const element = document.getElementById(`${campo.id}-${index}`)
          if(element){
            element.checked = false;
          }
        });
        break;
      case tipos.ONE_CHECK_LAST_OPEN:
        campo.opciones.map((opcion, index) => {
          const element = document.getElementById(`${campo.id}-${index}`)
          if (element){
            element.checked = false;
            if (index === campo.opciones.length - 1) {
              element.disabled = true;
              const input = document.getElementById(`${campo.id}-${index}-input`);
              input.value = null;
            }
          }
        });
        break;
      case tipos.SELECT:
        { 
          const element = document.getElementById(campo.id);
          if(element){
            element.value = campo.opciones[0];
          }
          break;
        }
      default:
        break;
    }
  }

  const cleanElements = (seccion) => {
    seccion.campos.map((campo) => {
      cleanCampo(campo);
    })
  }

  const AgregarToggle = ({ children, eventKey, onClick }) => {
    const decoratedOnClick = useAccordionButton(eventKey, onClick);
  
    return (
      <button
        type="button"
        className='btn btn-success'
        onClick={decoratedOnClick}
      >
        {children}
      </button>
    );
  }

  const CustomToggle = ({ children, eventKey }) => {
    const decoratedOnClick = useAccordionButton(eventKey, () => {
      },
    );
  
    return (
      <div
        onClick={decoratedOnClick}
      >
        {children}
      </div>
    );
  }

  const addElement = (seccion) => {
    updateElement(seccion);
  }

  const deleteElement = (seccion, index) => {
    const newValues = {...values};
    newValues[seccion.id].splice(index,1);
    setValues(newValues);
  }

  const editElement = (seccion, index) => {
    const newValues = {...values};
    const elementMultipleEditable = newValues[seccion.id][index];
    elementMultipleEditable.isEditing = true;
    const keys = Object.keys(elementMultipleEditable);
    keys.forEach(key => {
      const campo = seccion.campos.find(campo => campo.id === key);
      if (campo) {
        if (campo.multiple) {
          newValues[key] = elementMultipleEditable[key].split(';');
          const otro = campo.opciones.length - 1;
          if (newValues[key].includes(otro.toString())) {
            newValues[`${campo.id}_otro`] = elementMultipleEditable[`${key}_otro`];
          }
        } else {
          newValues[key] = elementMultipleEditable[key];
        }
      }
    });
    seccion.isEditing = true;
    setValues(newValues);
  }

  const updateElement = (seccion, index = -1, element = null) => {
    const newValues = {...values};
    const newValue = {};
    let incompleto = false;
    seccion.campos.forEach((campo) => {
      if (typeof newValues[campo.id] !== 'boolean' && newValues[campo.id] !== 0 && !newValues[campo.id]) {
        incompleto = true;
      }
      newValue[campo.id] = newValues[campo.id];
      newValues[campo.id] = null;
      if (campo.tipo === tipos.ONE_CHECK_LAST_OPEN) {
        const otro = campo.opciones.length - 1;
        if (campo.multiple) {
          const values = newValue[campo.id];
          if (values.includes(otro.toString())) {
            newValue[`${campo.id}_otro`] = newValues[`${campo.id}_otro`];
            newValues[`${campo.id}_otro`] = null;
          }
          newValue[campo.id] = newValue[campo.id].join(';');
        } else {
          if (Number.parseInt(newValue[campo.id]) === otro) {
            newValue[`${campo.id}_otro`] = newValues[`${campo.id}_otro`];
            newValues[`${campo.id}_otro`] = null;
          }
        }
      }
    });
    if(incompleto){
      return;
    }
    if (index > -1) { // Updating
      newValues[seccion.id][index] = {
        id_compromiso: element.id_compromiso,
        id_accion: element.id_accion,
        ...newValue,
        updating: true,
      };
      seccion.isEditing = undefined;
    } else { // Adding new
      if (Array.isArray(newValues[seccion.id])) {
        newValues[seccion.id].push(newValue);
      } else {
        newValues[seccion.id] = [
          newValue,
        ];
      }
    }
    setValues(newValues);
    cleanElements(seccion);
  }

  const getValue = (id, seccion, index, multiple = false) => {
    if(id == 'compromiso'){
      console.log(values[id]);
      if(values[id]?.id_compromiso){
        return values[id].id_compromiso;
      }else{
        return values[id];
      }
    }
    if (seccion) {
      const localValues = values[seccion.id][index];
      if (multiple && !Array.isArray(localValues[id])){
        localValues[id] = localValues[id].split(';');
      } 
      return values[id] ? values[id] : localValues[id];
    }
    return values[id];
  }

  const getOpciones = (nombre_lista) => {
    if(nombre_lista === 'mesas'){
      let listMesas = []
      listMesas.push({id: 0, descripcion: 'Selecciona la respuesta'});
      mesas.forEach(mesa => {
        mesa.descripcion = mesa.entidad+'-'+mesa.junta_ejecutiva+' '+mesa.fecha_reunion;
        listMesas.push(mesa)
      })
      return listMesas;
    }
    if(nombre_lista === 'compromisos'){
      let compromisos = [];
      compromisos.push({id_compromiso: 0, nombre_accion: 'Selecciona la respuesta'});
      mesas.forEach( mesa => {
        mesa.compromisos?.forEach( compromiso => {
          compromisos.push(compromiso)
        });
      });
      console.log(compromisos);
      return compromisos;
    }
    else{
      return [];
    }
  }

  const validateLimit = (campo, event) => {
    if(campo.limit){
      const textInput = event.target.value;
      const listWords = textInput.split(' ');
      // ver ejemplo de react en google
      if(listWords.length > campo.limit){
        event.target.value = listWords.slice(0, campo.limit).join(' ');
      }else{
        setValue(campo, event);
      }
    }else{
      setValue(campo, event);
    }
  }

  const [campoValNumeric, setCampValNumeric] = useState(null);
  const validateNumeric = (campo, event) =>
   {
      console.log('validando numeros')
      const numbers = /^[0-9]+$/;
      const texto = event.target.value;
      if(texto == '' || texto.match(numbers)){
        setValue(campo, event);
        setValidateMessage(null);
      }else{
        setValidateMessage("Ingresa solo datos numéricos");
        console.log(campo);
        setCampValNumeric(campo.id);
      }
   }
   
   const addOpendDinamico = (campoId)=>{
    console.log('agregando',campoId);
    const newValues = {...values};
    let index = 1;
    let newDinamicos = {...camposDinamicos};
    if (camposDinamicos[campoId+'-dinamicos'] && camposDinamicos[campoId+'-dinamicos'].length > 0){
      let indices = newDinamicos[campoId+'-dinamicos'];
      const lastIndex = indices[indices.length-1];
      console.log(newValues);
      console.log(campoId, values[campoId]);
      if(values[campoId+'-'+lastIndex] && values[campoId+'-'+lastIndex] !== ''){
        index =  lastIndex+1;
        newDinamicos[campoId+'-dinamicos'] = [...indices, index];
        console.log("en el if");
      }
    }else{
      newDinamicos[campoId+'-dinamicos'] = [index];
    }
    console.log(newDinamicos);
    setcamposDinamicos(newDinamicos);
    
    newValues[campoId+'-'+index] = '';
    setValues(newValues);
   }


   const handleChangeDin = (e, idDin, indexDin) => {
      e.preventDefault();  
      console.log(values);
      console.log({id: idDin+'-'+indexDin})  
      setValue({id: idDin+'-'+indexDin}, e);
      console.log(values);
   }  
   
  const handleDeleteDin = (e, idRow) => {
    e.preventDefault();
    console.log(idRow);
    const id_split = idRow.split('-');
    const index = id_split[id_split.length-1];
    id_split.splice(id_split.length-1, 1);
    const idDin = id_split.join('-'); 
    console.log(idDin);
    let newCamposDin = {...camposDinamicos};
    let indices = newCamposDin[idDin+'-dinamicos'];
    const pos = indices.indexOf(parseInt(index));
    indices.splice(pos, 1);
    console.log(idRow);
    setcamposDinamicos(newCamposDin);

    const newValues = {...values};
    delete newValues[idRow];
    console.log(newValues);
    setValues(newValues);
  }

  const getComponent = (campo, seccion = null, indexCampo = null) => {
    let element = null;
    switch (campo.tipo) {
      case tipos.DATE:
        element = (
          <Form.Control
            value={accionId ? getValue(campo.id, seccion, indexCampo) : undefined}
            type="date"
            onChange={(event) => setValue(campo, event)}
            isInvalid={errores.includes(campo.nombre)}
          ></Form.Control>
        );
        break;
      case tipos.OPEN:{
        let dependencia = false;
        if (campo.dependencia) {
          const dependenciaElement = document.getElementById(`${campo.dependencia}-${campo.dependencia_respuesta}`);
          if (!dependenciaElement?.checked) {
            dependencia = true;
          }
        }
        element = (
          <React.Fragment>
            {console.log(campoValNumeric)}
          { campoValNumeric !== null && campoValNumeric === campo.id && validateMessage && <Alert variant='warning'> {validateMessage} </Alert>}
          <Form.Control
            defaultValue={accionId ? getValue(campo.id, seccion, indexCampo) : undefined}
            //id={campo.id}
            placeholder='Escribe tu respuesta'
            type='textarea'
            onChange={(event) => (campo.validacion ? (campo.validacion === 'solo_numeros' ? validateNumeric(campo, event) : null ) : validateLimit(campo, event))}
            disabled={dependencia}
            isInvalid={errores.includes(campo.nombre)}
          />
          {campo.agregable && camposDinamicos[campo.id+'-dinamicos'] ?
            <div id={campo.id+'-dinamicos'}>
              {
                camposDinamicos[campo.id+'-dinamicos'].map((index)=>{
                  // console.log(camposDinamicos[campo.id+'-dinamicos'], index);
                  return(
                  <div key={index} id={campo.id+'-dinamicos-row-'+index} className='row'>
                    <div className='col-sm-11'>
                    <input
                      className='form-control'
                      defaultValue={values[campo.id+'-'+index]}
                      placeholder='Escribe tu respuesta'
                      type='textarea'
                      onChange={(event) => handleChangeDin(event, campo.id, index)}
                    />
                    </div>
                    <div className='col-sm-1'>
                      <button className='btn btn-danger' onClick={(e) => handleDeleteDin(e,campo.id+'-'+index)}>Borrar</button>
                    </div>
                  </div>
                  )
                })
              }
            </div>
          : 
            <div id={campo.id+'-dinamicos'}></div>
          } 
          
          {campo.agregable && 
            <Button onClick={() => addOpendDinamico(campo.id)}> Agregar </Button>
          }
          </React.Fragment>
        );
        break;
      }
      case tipos.SELECT:{
        element = (
        <React.Fragment>
        {campo.id === 'compromiso' && getOpciones(campo.opciones).length === 1 && <Alert variant='warning'> {campo.mensaje_warning} </Alert>
        }
        <Form.Select
          id={campo.id}
          aria-label='Selecciona una respuesta'
          onChange={(event) => setValue(campo, event)}
          value={(userInfo.prioridad === 'ine' && campo.id === 'entidad' ? Number.parseInt(33) :
           (userInfo.prioridad === 'ine' && campo.id === 'junta_ejecutiva' ? Number.parseInt(43) :
           (accionId ? Number.parseInt(getValue(campo.id, seccion, indexCampo)) :
           (campo.id === 'compromiso' && compromiso ? compromiso : undefined))))}
          isInvalid={errores.includes(campo.nombre)}
          disabled={ userInfo.prioridad === 'ine' && (campo.id === 'entidad' || campo.id == 'junta_ejecutiva') ? true :
                    (campo.id === 'compromiso' && compromiso ? true : false)}
        >
          { 
            campo.dinamico ?
              getOpciones(campo.opciones).map((opcion, index) => {
                return (<option key={index} value={(campo.opciones == 'compromisos' ? opcion.id_compromiso : opcion.id)}>
                  { opcion.nombre_accion }
                </option>)
              })
            :
              campo.opciones.map((opcion, index) => {
                return (<option key={index} value={index}>
                  {opcion}
                </option>)
              })
          }
        </Form.Select>
        </React.Fragment>);
        break;
      } 
      case tipos.FILE:{
        let dependencia = false;
        if (campo.dependencia) {
          const dependenciaElement = document.getElementById(`${campo.dependencia}-${campo.dependencia_respuesta}`);
          if (!dependenciaElement?.checked) {
            dependencia = true;
          }
        }
        element = (
          <React.Fragment>
            {
              campo.id === 'evidencia_respuesta' ?
                evidenciasRespuestas.length > 0 ?
                  evidenciasRespuestas.map((evidencia, index) => {
                    return (
                      <React.Fragment key={`evidencia-${index}`}>
                        <Row>
                          <Col md="10">
                            <a href={location.protocol+"//"+getApiUrl()+"/accion/evidencia/?id_accion="+accionId+"&name="+evidencia.ruta.split("/")[5]}>
                              {evidencia.ruta.split("/")[5]}
                            </a>
                          </Col>
                          <Col md="1">
                            <Link to={`?accion=${accionId}`} onClick={() => {deleteEvidencia(index, campo.id)}}>
                              <Trash />
                            </Link>
                          </Col>
                        </Row>
                      </React.Fragment>
                    )
                  })
                : (
                  <React.Fragment>
                  </React.Fragment>
                  )
              :
                evidencias.length > 0 ?
                evidencias.map((evidencia, index) => {
                  return (
                    <React.Fragment key={`evidencia-${index}`}>
                      <Row>
                        <Col md="10">
                          <a href={location.protocol+"//"+getApiUrl()+"/accion/evidencia/?id_accion="+accionId+"&name="+evidencia.ruta.split("/")[5]}>
                            {evidencia.ruta.split("/")[5]}
                          </a>
                        </Col>
                        <Col md="1">
                          <Link to={`?accion=${accionId}`} onClick={() => {deleteEvidencia(index, campo.id)}}>
                            <Trash />
                          </Link>
                        </Col>
                      </Row>
                    </React.Fragment>
                  )
                })
                : (
                  <React.Fragment>
                    <Card.Title as="h5">Sin archivos</Card.Title>
                  </React.Fragment>
                )
            }
            { 
              campo.id === 'evidencia_respuesta' ?
                newEvidenciasRespuesta.length > 0 ?
                newEvidenciasRespuesta.map((evidencia, index) => {
                  return (
                    <React.Fragment key={`evidencia-${index}`}>
                      <Row>
                        <Col md="10">
                            {evidencia.name}
                        </Col>
                        <Col md="1">
                          <Link to={`?accion=${accionId}`} onClick={() => {deleteNewEvidencia(index, campo.id)}}>
                            <Trash />
                          </Link>
                        </Col>
                      </Row>
                    </React.Fragment>
                  )
                })
                : (
                  <React.Fragment>
                  </React.Fragment>
                )
              :
              newEvidencias.length > 0 ?
              newEvidencias.map((evidencia, index) => {
                return (
                  <React.Fragment key={`evidencia-${index}`}>
                    <Row>
                      <Col md="10">
                          {evidencia.name}
                      </Col>
                      <Col md="1">
                        <Link to={`?accion=${accionId}`} onClick={() => {deleteNewEvidencia(index, campo.id)}}>
                          <Trash />
                        </Link>
                      </Col>
                    </Row>
                  </React.Fragment>
                )
              })
              : (
                <React.Fragment>
                </React.Fragment>
              )
            }

            <hr />
            {
            campo.mensaje ? 
            <React.Fragment>
              {campo.mensaje}
              <hr />
            </React.Fragment>
            : null
            }
            <Form.Control
              // defaultValue={accionEdit?.evidenciaDocumento?.name}
              placeholder={campo.formatos_placeholder}
              type='file'
              accept={campo.formatos}
              onChange={(event) => addNewEvidencia(event.target.files[0], campo.id)}
              isInvalid={errores.includes(campo.nombre)}
              disabled = {dependencia}
            />
          </React.Fragment>
        );
        break;
      }
      case tipos.ONE_CHECK:{
        element = (
          <div id={campo.id} className={(errores.includes(campo.nombre) ? 'checkbox-group-error' : 'checkbox-group')} >
            {
              campo.opciones.map((opcion, index) => {
                return (
                  <div key={index}>
                    <input
                      type='checkbox'
                      name={`${campo.id}-${index}`}
                      id={`${campo.id}-${index}`}
                      onChange={(event) => {setOneCheck(campo, event)}}
                      checked={accionId && Number.parseInt(getValue(campo.id, seccion, indexCampo)) === index}
                    />
                    <label className='checkbox-label' htmlFor={`${campo.id}`}>{opcion}</label>
                  </div>)
              })
            }
          </div>
        );
        break;
      }
      case tipos.ONE_CHECK_LAST_OPEN:{
        let dependencia = false;
        if (campo.dependencia) {
          const dependenciaElement = document.getElementById(`${campo.dependencia}-${campo.dependencia_respuesta}`);
          if (!dependenciaElement?.checked) {
            dependencia = true;
          }
        }
        element = (
          <div id={campo.id} className={(errores.includes(campo.nombre) ? 'checkbox-group-error' : 'checkbox-group')}>
            {
              campo.opciones.map((opcion, index) => {
                return (
                  <div key={index} className='checkbox-element'>
                    {
                      (index < campo.opciones.length - 1) ?
                        <React.Fragment>
                          <input
                            type='checkbox'
                            name={`${campo.id}-${index}`}
                            id={`${campo.id}-${index}`}
                            onChange={(event) => {setOneCheck(campo, event)}}
                            checked={accionId && (getValue(campo.id, seccion, indexCampo) != undefined ? Number.parseInt(getValue(campo.id, seccion, indexCampo)) === Number.parseInt(index)
                                                                                                        || (campo.multiple && getValue(campo.id, seccion, indexCampo, true).includes(index.toString()))
                                                                                                        : false)}
                            disabled={dependencia}
                          />                    
                          <label className='checkbox-label' htmlFor={`${campo.id}-${index}`}>{opcion}</label>
                        </React.Fragment>
                      :
                        <React.Fragment>
                          <input
                            type='checkbox'
                            name={`${campo.id}-${index}`}
                            id={`${campo.id}-${index}`}
                            onChange={(event) => {setOneCheck(campo, event)}}
                            checked={accionId && ((Number.parseInt(getValue(campo.id, seccion, indexCampo)) === index) ||
                                                  (campo.multiple && parseInt(getValue(campo.id, seccion, indexCampo, true)) === parseInt(index)))}
                            disabled={!hasText(`${campo.id}-${index}-input`, campo, index, seccion) && dependencia}
                          />
                          <input
                            type='text'
                            placeholder={opcion}
                            defaultValue={accionId && getValue(`${campo.id}_otro`, seccion, indexCampo) ? getValue(`${campo.id}_otro`, seccion, indexCampo) : undefined}
                            name={`${campo.id}-${index}-input`}
                            id={`${campo.id}-${index}-input`}
                            className='checkbox-label'
                            onChange={(event) => {setLastCheckInput(campo, event)}}
                            disabled = {dependencia}
                          />
                        </React.Fragment>
                    }
                    
                  </div>)
              })
            }
          </div>
        );
        break;
        }
    }

    return (
      <React.Fragment>
        <Form.Group>
          <Form.Label>{campo.nombre}</Form.Label>
        </Form.Group>
        {element}
      </React.Fragment>
    );
  }

  const getMultipleChoiceValues = (campo, element) => {
		let value = '';
		if (campo.multiple) {
			const arrayValues = element[campo.id].split(';');
			arrayValues.forEach(oneValue => {
				const currentValue = ((campo.opciones.length - 1) === Number.parseInt(oneValue)) ? element[`${campo.id}_otro`] : campo.opciones[Number.parseInt(oneValue)];
				value = `${value}, ${currentValue}`;
			});
			value = value.slice(2);
		} else {
			value = (campo.tipo === tipos.ONE_CHECK_LAST_OPEN && Number.parseInt(element[campo.id]) === campo.opciones.length - 1)
			? element[`${campo.id}_otro`]
			: campo.opciones[Number.parseInt(element[campo.id])]
		}

		return (
			<React.Fragment>
				{ value }
			</React.Fragment>
		);
	}

  const linkToFormCumplimiento = (seccion, index, element) =>{
    console.log(seccion, index, element);
    dispatch({ type: ACCION_SET_COMPROMISO_SUCCESS, payload: element.id_compromiso });
  }

  return (
    <Container fluid>
      {compromiso ? console.log(values, moduloKey) : console.log('sin compromiso')}
      <Row>
        <Col md='12'>
          <Card>
            <Card.Header>
              <Card.Title as='h4'>Acciones de socialización</Card.Title>
            </Card.Header>
            <Card.Body>
              <Form onSubmit={submitHandler} className='accion-form'>
                <Form.Select
                  aria-label='Seleccina un estado'
                  onChange={selectModulo}
                  value={accionId && moduloKey !== NO_SELECCIONADO ? moduloKey : (compromiso ? moduloKey : undefined)}
                  disabled={accionId ? true : undefined}
                >
                  <option value={NO_SELECCIONADO}>
                    Selecciona un módulo
                  </option>
                  {
                    formatosKeys.map((key, index) => {
                      if(userInfo.prioridad === 'distrito'){
                        if(key !== 'IDENTIFICACION' && key !== 'REGISTRO_ACTOS' && key !== 'REGISTRO_LIBRO' ){
                          const modulo = formatos[key];
                          return (<option key={index} value={key}>
                            {modulo.nombre}
                          </option>)   
                        }else{
                          null;
                        }
                      }else{
                        const modulo = formatos[key];
                        return (<option key={index} value={key}>
                          {modulo.nombre}
                        </option>) 
                      }
                    })
                  }
                </Form.Select>
                <br /><br />
                {
                  moduloKey === NO_SELECCIONADO ?
                    <div className='py-3'>
                      <Card.Header>
                        <Card.Title as='h5'>Formato de módulo no seleccionado</Card.Title>
                      </Card.Header>
                    </div>
                  : (
                    <React.Fragment>
                      { emptyCampos  && <Alert variant="danger">{emptyCampos}</Alert>}
                      <Row>
                        {/* Inicia Cabecera Formato */}
                        <img src={formatos[moduloKey].imagen} alt='' />
                        {
                          formatos[moduloKey].secciones.map((seccion, index) => {
                            return (
                              <React.Fragment key={index}>
                                <hr />
                                <h5 className='titulo-seccion'>{seccion.nombre}</h5>
                                {
                                  seccion.multiple ?
                                    <React.Fragment>
                                      {
                                        values[seccion.id]?.map((element, index) => {
                                          return (
                                            <React.Fragment key={index}>
                                              <hr />
                                              {
                                                element.isEditing
                                                ? (
                                                  <React.Fragment>
                                                    <Card className='bg-editar'>
                                                      <Card.Header>{`Compromiso ${index+1}`}</Card.Header>
                                                      <Card.Body>
                                                        {
                                                          seccion.campos.map((campo, indexCampo) => {
                                                            return (
                                                              <div key={indexCampo}>{getComponent(campo, seccion, index)}</div>
                                                            )
                                                          })
                                                        }
                                                        <AgregarToggle eventKey="0" onClick={() => {updateElement(seccion, index, element)}}>Guardar Cambios</AgregarToggle>
                                                      </Card.Body>
                                                    </Card>
                                                  </React.Fragment>
                                                )
                                                : (
                                                  <Row>
                                                    <Col xs='10' className='text-left'>
                                                      <b>{seccion.singular} {index + 1}:</b>
                                                      {
                                                        seccion.campos.map((campo, index) => {
                                                          return (
                                                            <div className='px-2' key={index}>
                                                              <b>{campo.nombre}:</b>&nbsp;
                                                              {
                                                                campo.tipo === tipos.OPEN
                                                                ? element[campo.id]
                                                                : getMultipleChoiceValues(campo, element)
                                                              }
                                                            </div>
                                                          )
                                                        })
                                                      }
                                                    </Col>
                                                    <Col xs='2'>
                                                      <Link onClick={()=>{deleteElement(seccion, index)}} to={`?accion=${accionId}`}>
                                                        <Trash />
                                                      </Link>
                                                      <CustomToggle eventKey="0">
                                                        <Link onClick={()=>{editElement(seccion, index)}} to={`?accion=${accionId}`}>
                                                          <Pencil />
                                                        </Link>
                                                      </CustomToggle>
                                                      {
                                                        seccion.id === 'compromisos' ?
                                                        <React.Fragment>
                                                          <Col xs={12}>
                                                            <Link to={`/admin?compromiso=${element.id_compromiso}`}>
                                                              <FileCode />
                                                            </Link> 
                                                          </Col>
                                                            <Link onClick={() =>{linkToFormCumplimiento(seccion, index, element)}} to={`/admin/creacion`}>
                                                              <FileRuled />
                                                            </Link>
                                                        </React.Fragment>
                                                        :
                                                          null
                                                      }
                                                    </Col>
                                                  </Row>
                                                )
                                              }
                                              
                                            </React.Fragment>
                                          )
                                        })
                                      }
                                      {
                                        !seccion.isEditing && (
                                          <Accordion>
                                            <Card>
                                              <Card.Header>
                                                <CustomToggle eventKey="0"><PlusCircle /> Agregar {seccion.singular}</CustomToggle>
                                              </Card.Header>
                                              <Accordion.Collapse eventKey="0">
                                                <Card.Body>
                                                  {
                                                    seccion.campos.map((campo, index) => {
                                                      return (
                                                        <div key={index}>{getComponent(campo)}</div>
                                                      )
                                                    })
                                                  }
                                                  <AgregarToggle eventKey="0" onClick={() => {addElement(seccion)}}>Guardar</AgregarToggle>
                                                </Card.Body>
                                              </Accordion.Collapse>
                                            </Card>
                                          </Accordion>
                                        )
                                      }
                                    </React.Fragment>                                  
                                  : seccion.campos.map((campo, index) => {
                                    return (
                                      <div key={index}>{getComponent(campo)}</div>
                                    )
                                  })
                                }
                              </React.Fragment>
                            )
                          })
                        }
                      </Row>
                      <Row>
                        <Col xs='6'>
                          <Button
                            className="btn-fill pull-right"
                            type="button"
                            variant="danger"
                            onClick={() => {redirectToPrincipal()}}
                            disabled={guardando}
                          >
                            Volver sin guardar
                          </Button>
                        </Col>
                        <Col xs='6'>
                          <Button
                            className="btn-fill pull-right"
                            variant="primary"
                            disabled={ guardando }
                            onClick={(e) => submitHandler(e)}
                          >
                            {
                              guardando ? 'Guardando' : 'Guardar accion'
                            }
                          </Button>
                        </Col>
                      </Row>
                      <div className='clearfix'></div>
                    </React.Fragment>
                  )
                }
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  )
}

export default CreacionAccion;