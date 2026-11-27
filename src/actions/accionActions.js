import {
  ACCION_CREATE_REQUEST,
  ACCION_CREATE_SUCCESS,
  ACCION_CREATE_FAIL,
  ACCION_CREATE_CLEAN,
  ACCION_GET_LIST_REQUEST,
  ACCION_GET_LIST_SUCCESS,
  ACCION_GET_LIST_FAIL,
  ACCION_DELETE_REQUEST,
  ACCION_DELETE_SUCCESS,
  ACCION_DELETE_FAIL,
  ACCION_DELETE_CLEAN,
  ACCION_UPDATE_REQUEST,
  ACCION_UPDATE_SUCCESS,
  ACCION_UPDATE_FAIL,
  ACCION_UPDATE_CLEAN,
  ACCION_GET_MESASDELIBERACION_REQUEST,
  ACCION_GET_MESASDELIBERACION_SUCCESS,
  ACCION_GET_MESASDELIBERACION_FAIL,
  ACCION_GET_CUMPLIMIENTOCOMPROMISO_REQUEST,
  ACCION_GET_CUMPLIMIENTOCOMPROMISO_SUCCESS,
  ACCION_GET_CUMPLIMIENTOCOMPROMISO_FAIL,
  ACCION_DOWNLOAD_BASE_REQUEST,
  ACCION_DOWNLOAD_BASE_SUCCESS,
  ACCION_DOWNLOAD_BASE_FAIL,
} from "../reducers/constants/accionConstants";
import authHeader from "./authUser.js"
import axios from "axios";
import { getApiUrl } from "./helper";
import { formatos } from "../components/accesoPrivado/views/creacionAccion/formatos";
import writeXlsxFile from 'write-excel-file'

const createDataForm = (data) => {
  const llaves = Object.keys(data);
  const formData = new FormData();
  llaves.forEach(llave => {
    if(llave == 'instituciones_participantes' || llave == 'compromisos' || llave == 'evidencias'){
      console.log(data[llave]);
      formData.append(llave, JSON.stringify(data[llave]));  
    }
    if(llave == 'compromiso'){
      if(data[llave].id_compromiso){
        formData.append(llave, data[llave].id_compromiso);
      }else{
        formData.append(llave, data[llave]);
      }
    }else{
      formData.append(llave, data[llave]);
    }
    
  });
  return formData;
}

export const createAccion= (accion) => async (dispatch, getState) => {
  try {
    dispatch({ type: ACCION_CREATE_REQUEST });
    const token = authHeader();
    const {
      userLogin: { userInfo },
    } = getState();
    accion.idUsuario = userInfo.id;
    
    const config = {
      headers: {
          "content-type": "multipart/form-data",
          "x-access-token": (token ? token : ""),
      },
    };
    if(accion.formato === 'ENTREGA_AGENDAS'){
      delete accion.evidenciaRespuestas;
      delete accion.namesRespuestas;
    }
    const formData = createDataForm(accion);
    if(accion.evidenciaDocumento){
      Array.from(accion.evidenciaDocumento).forEach(file => {
        formData.append('archivos', file);
      });
    }
    if(accion.evidenciaRespuestas){
      let fileNames = [];
      Array.from(accion.evidenciaRespuestas).forEach(file => {
        const date = new Date();
        const newName = date.getTime()+'-'+file.name;
        const myFile = new File([file], newName);
        formData.append('archivos', myFile);
        fileNames.push({name: newName});
      });
      formData.append('namesRespuestas', JSON.stringify(fileNames));
    }
    if(!accion.evidenciaDocumento && !accion.evidenciaRespuestas){
      formData.append('archivos', []);
    }
    console.log(formData.archivos);
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/create`,
      formData, 
      config
    );
    
    dispatch({ type: ACCION_CREATE_SUCCESS, payload: data });
    localStorage.setItem("accionInfo", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: ACCION_CREATE_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const cleanAccion = (action) => async (dispatch) => {
  switch(action){
    case "create":
      dispatch({ type: ACCION_CREATE_CLEAN });
      break;
    case "update":
      dispatch({ type: ACCION_UPDATE_CLEAN });
      break;
    case "delete":
      dispatch({ type: ACCION_DELETE_CLEAN });
      break;
  }
}

export const getAccions = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ACCION_GET_LIST_REQUEST });
    const token = authHeader();

    const {
      userLogin: { userInfo },
    } = getState();
    const params = {id: userInfo.id};
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/`,
      params, 
      config
    );
    let cumplimientos = {};
    for(let i = 0; i<data.result.length; i++){
      let accion = data.result[i];
      if (accion.formato === 'CUMPLIMIENTO'){
          if(accion.compromiso?.id_compromiso){
            const id_comp = accion.compromiso.id_compromiso.toString();
            if(Object.keys(cumplimientos).includes(id_comp)){
              cumplimientos[id_comp].push(accion);
            }else{
              cumplimientos[id_comp] = [accion];
            }  
          }
        delete(data.result[i]);
      }
    }
    for(let cumplimiento in cumplimientos){
      data.result.push({id_compromiso: cumplimiento, formato:'CUMPLIMIENTO', acciones: cumplimientos[cumplimiento]});
    }
    dispatch({ type: ACCION_GET_LIST_SUCCESS, payload: data.result });
    localStorage.setItem("accions", JSON.stringify(data.result));

  } catch (error) {
    dispatch({
      type: ACCION_GET_LIST_FAIL,
      payload:
        error.response && error.response?.data?.message
          ? error.response.data.message
          : (error.message ? error.message : error),
    });
  }
};

export const editAccion= (accion) => async (dispatch, getState) => {
  try {
    dispatch({ type: ACCION_UPDATE_REQUEST });
    const token = authHeader();

    const {
      userLogin: { userInfo },
    } = getState();
    accion.idUsuario = userInfo.id;
    const config = {
      headers: {
        "Content-Type": "multipart/form-data",
        "x-access-token": (token ? token : ""),
      },
    };
    if(accion.formato === 'ENTREGA_AGENDAS'){
      delete accion.evidenciaRespuestas;
      delete accion.namesRespuestas;
      delete accion.evidencias_resp;
    }
    console.log(accion);
    const formData = createDataForm(accion);

    if(accion.evidenciaDocumento){
      Array.from(accion.evidenciaDocumento).forEach(file => {
        formData.append('archivos', file);
      });
    }
    if(accion.evidenciaRespuestas){
      let fileNames = [];
      if(accion.namesRespuestas){
        const namesResp = JSON.parse(accion.namesRespuestas);
        console.log(namesResp);
        namesResp.forEach(element => {
          fileNames.push(element);
        });
      }
      Array.from(accion.evidenciaRespuestas).forEach(file => {
        const date = new Date();
        const newName = date.getTime()+'-'+file.name;
        const myFile = new File([file], newName);
        formData.append('archivos', myFile);
        fileNames.push({name: newName});
      });
      formData.set('namesRespuestas', JSON.stringify(fileNames));
    }
    if(!accion.evidenciaDocumento && !accion.evidenciaRespuestas){
      formData.append('archivos', []);
    }
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/update`,
      formData,
      config
    );
    dispatch({ type: ACCION_UPDATE_SUCCESS, payload: data });
    localStorage.setItem("accionInfo", JSON.stringify(data));

  } catch (error) {
    dispatch({
      type: ACCION_UPDATE_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const deleteAccion= (accion) => async (dispatch) => {
  try {
    dispatch({ type: ACCION_DELETE_REQUEST });
    const token = authHeader();

    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    const body = {
      id: accion.id,
      idUsuario: accion.id_usuario,
    }

    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/delete`,
      body,
      config
    );
    dispatch({ type: ACCION_DELETE_SUCCESS, payload: data });
    localStorage.setItem("accionList", JSON.stringify(data));

  } catch (error) {
    dispatch({
      type: ACCION_DELETE_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

const getNameCompromiso = (idCompromiso, seccion)=> {
  let name;
  seccion.accions.forEach(accion => {
    if(accion !== undefined){
      if(accion.formato === 'DELIBERACION'){
        accion.compromisos?.forEach(compromiso => {
          if(parseInt(compromiso.id_compromiso) === parseInt(idCompromiso)){
            name = compromiso.nombre_accion;
          }
        });
      }
    } 
  });
  return name;
}

export const getAllAccions = (tipoListado, estado) => async (dispatch, getState) => {
  try {
    dispatch({ type: ACCION_GET_LIST_REQUEST });
    const token = authHeader();

    const {
      userLogin: { userInfo },
    } = getState();
    const params = {
      id: userInfo.id,
      prioridad: tipoListado,
      clave_entidad: estado,
    };
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/entidad`,
      params, 
      config
    );
  
    for(let j=0; j<data.result.length; j++){
      let cumplimientos = {};
      for(let i = 0; i<data.result[j].accions.length; i++){
        let accion = data.result[j].accions[i];
        if (accion.formato === 'CUMPLIMIENTO'){
          accion['seccion'] = j;
          if(accion.compromiso){
            const id_comp = accion.compromiso.toString();
            if(Object.keys(cumplimientos).includes(id_comp)){
              cumplimientos[id_comp].push(accion);
            }else{
              cumplimientos[id_comp] = [accion]; 
            }
          }
          delete(data.result[j].accions[i]);
        }
      }
      for(let cumplimiento in cumplimientos){
        let name_compromiso = getNameCompromiso(cumplimiento, data.result[cumplimientos[cumplimiento][0].seccion]);
        if(name_compromiso){
          data.result[j].accions.push({id_compromiso: cumplimiento, formato:'CUMPLIMIENTO', acciones: cumplimientos[cumplimiento], nombre_accion: name_compromiso });
        }
      }
    }
    dispatch({ type: ACCION_GET_LIST_SUCCESS, payload: data.result });
    localStorage.setItem("accions", JSON.stringify(data.result));

  } catch (error) {
    dispatch({
      type: ACCION_GET_LIST_FAIL,
      payload:
        error.response && error.response?.data?.message
          ? error.response.data.message
          : (error.message ? error.message : error),
    });
  }
};

export const getMesasDeliberacion = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ACCION_GET_MESASDELIBERACION_REQUEST });
    const token = authHeader();

    const {
      userLogin: { userInfo },
    } = getState();
    const params = {id: userInfo.id};
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/`,
      params, 
      config
    );
    if (data){
      dispatch({ type: ACCION_GET_MESASDELIBERACION_SUCCESS, payload: data.result });
    }
    else{
      dispatch({
        type: ACCION_GET_MESASDELIBERACION_FAIL,
        payload: "No se encontraron acciones de deliberación"
      });
    }
  } catch (error) {
    dispatch({
      type: ACCION_GET_MESASDELIBERACION_FAIL,
      payload:
        error.response && error.response?.data?.message
          ? error.response.data.message
          : (error.message ? error.message : error),
    });
  }
};

export const getCumplimientoByCompromiso = () => async (dispatch, getState) => {
  try {
    dispatch({ type: ACCION_GET_CUMPLIMIENTOCOMPROMISO_REQUEST });
    const token = authHeader();

    const {
      userLogin: { userInfo },
    } = getState();
    const params = {id: userInfo.id};
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/`,
      params, 
      config
    );
    if (data){
      dispatch({ type: ACCION_GET_CUMPLIMIENTOCOMPROMISO_SUCCESS, payload: data.result });
    }
    else{
      dispatch({
        type: ACCION_GET_CUMPLIMIENTOCOMPROMISO_FAIL,
        payload: "No se encontraron acciones de deliberación"
      });
    }
  } catch (error) {
    dispatch({
      type: ACCION_GET_CUMPLIMIENTOCOMPROMISO_FAIL,
      payload:
        error.response && error.response?.data?.message
          ? error.response.data.message
          : (error.message ? error.message : error),
    });
  }
};

const createDataCreateExcel = (data) => {
  const excelData = [];
  const headers1 = data.shift();
  excelData.push([{value: headers1[0]}, {value: headers1[1]}])  
  const headers2 = data.shift();
  const columns = [];
  const header_color = [];
  headers2.forEach((cell) => {
    header_color.push(
      {
        value: cell,
        color: '#ffffff',
        backgroundColor: '#AD66A9',
      }
    )
    columns.push({width : 20});
  })
  excelData.push(header_color);
  data.forEach((row) => {
    let new_row = [];
    row.forEach((cell) => {
      new_row.push({value: cell});
    });
    excelData.push(new_row);
  });
  return {data: excelData, columns: columns};
}

const createArrayFile = (data, tipo) => {
  const dataFile = [];
  const formato = formatos[tipo];
  const date = new Date();
  const date_creation = date.getDate()+"-"+(date.getMonth()+1)+"-"+date.getFullYear();
  const hour_creacion = date.getHours()+"_"+date.getMinutes()+"_"+date.getSeconds();
  dataFile.push(['CORTE: '+date_creation+'\n'+'HORA: '+hour_creacion , formato.nombre_lista, ]);
  const row_header = [];
  const row_ids = [];
  row_header.push('Identificador de acción');
  formato.secciones.forEach((seccion) => {
    if(tipo === 'DELIBERACION' && (seccion.id === 'instituciones_participantes' || seccion.id === 'compromisos')){
      console.log("faltan las instituciones y compromisos")
    }else{
      row_ids.push('id_accion')
      seccion.campos.forEach((campo) => {
        row_header.push(campo.nombre);
        if(campo.opciones){
          row_ids.push({id: campo.id, tipo: campo.tipo, opciones: campo.opciones});
        }else{
          if((tipo=== 'REGISTRO_ACTOS' || tipo=== 'REGISTRO_LIBRO') && campo.agregable){
            let listAgregables = [];
            let i = 1;
            Object.keys(data.result.acciones[0]).forEach(element => {
              if(element !== campo.id && element.split('-')[0] === campo.id){
                listAgregables.push(element);
                row_header.push(campo.nombre+'-'+i);
                i += 1;
              }
            })
            row_ids.push({id: campo.id, tipo: campo.tipo, agregables:listAgregables });
            console.log(row_ids);
          }else{
            row_ids.push({id: campo.id, tipo: campo.tipo});
          }
        }
      })
    }
  })
  dataFile.push(row_header);
  if(data.result?.acciones){
    data.result.acciones.forEach((accion) => {
      const new_row = [accion.id_accion];
      let lista_archivos = [];
      row_ids.forEach((id_row) => {
        
        if(accion.formato === 'CUMPLIMIENTO' && accion.namesRespuestas){
          console.log(accion, accion.namesRespuestas);
          console.log("quitando evidencias");
          const list_evid_resp = [];
          const evidencia_resp = JSON.parse(accion.namesRespuestas);
          evidencia_resp.forEach((evidencia) => {
            const ruta = evidencia.name;
            list_evid_resp.push(ruta);
          })
          accion.ruta_evidencias.forEach((evidencia) => {
            const ruta = evidencia;
            const nameFile = ruta.split('/').at(-1);
            list_evid_resp.forEach((evid_resp) => {
              if(nameFile.includes(evid_resp)){
                console.log(evidencia);
                lista_archivos.push(evidencia);
                const index = accion.ruta_evidencias.indexOf(evidencia);
                accion.ruta_evidencias.splice(index, 1);
                console.log(accion.ruta_evidencias);
                console.log(lista_archivos);
              }
            })
          })
        }
        // console
        if(id_row.tipo === 'OPEN' || id_row.tipo === 'DATE'){
          new_row.push(accion[id_row.id]);
          if(id_row.agregables){
            id_row.agregables.forEach(agregable => {
              new_row.push(accion[agregable]);
            })
          }
        }else{
          if(id_row.tipo === 'FILE'){
            if(accion.formato === 'CUMPLIMIENTO'){
              if(id_row.id === 'evidencia_comunicacion'){
                let rutas = '';
                accion.ruta_evidencias?.forEach((ruta)=>{
                  rutas = rutas + ruta+';';
                }) 
                rutas = rutas.slice(0,-1);
                new_row.push(rutas);
              }else{
                let rutas = '';
                lista_archivos.forEach((ruta)=>{
                  rutas = rutas + ruta+';';
                }) 
                rutas = rutas.slice(0,-1);
                new_row.push(rutas);

              }
            }else{
              if(accion.ruta_evidencias){
                let rutas = '';
                accion.ruta_evidencias.forEach((ruta)=>{
                  rutas = rutas + ruta+';';
                }) 
                rutas = rutas.slice(0,-1);
                new_row.push(rutas);
              }
            }
          }
          if(id_row.opciones){
            if(id_row.id === 'compromiso'){
              let hasCompromiso = false;
              data.result.compromisos.forEach((compromiso) => {
                if(parseInt(compromiso.id_compromiso) === parseInt(accion[id_row.id])){
                  new_row.push(compromiso.nombre_accion);
                  hasCompromiso = true;
                }
              })
              if(!hasCompromiso){
                new_row.push("");
              }
            }else{
              new_row.push(id_row.opciones[accion[id_row.id]]);
            }
          }
        }
      })
      dataFile.push(new_row);
    })
  }
  return dataFile;
}

const getArrayCompromisos = (dataCompromisos) => {
  const secciones = formatos['DELIBERACION'].secciones;
  let mi_seccion;
  secciones.forEach((seccion) => {
    if(seccion.id === 'compromisos'){
      mi_seccion = seccion;
    }
  })
  let arrayComp = [];
  let row_header = [];
  let row_ids = [];
  row_header.push('Identificador de acción');
  row_header.push('Identificador de compromiso');
  mi_seccion.campos.forEach((campo) => {
    row_header.push(campo.nombre);
    if(campo.opciones){
      row_ids.push({id: campo.id, tipo: campo.tipo, opciones: campo.opciones});
    }else{
      row_ids.push({id: campo.id, tipo: campo.tipo});
    }
  })
  arrayComp.push(row_header);
  
  dataCompromisos.forEach((compromiso) => {
    let new_row = [];
    new_row.push(compromiso.id_accion);
    new_row.push(compromiso.id_compromiso);
    row_ids.forEach((id_row) => {
      if(id_row.tipo === 'OPEN' || id_row.tipo === 'DATE'){
        new_row.push(compromiso[id_row.id]);
      }else{
        if(id_row.opciones){
          if(id_row.id === 'tema' || id_row.id === 'poblacion'){
            const separated = compromiso[id_row.id].split(';')
            let values = '';
            separated.forEach((value) => {
              values = values + id_row.opciones[value] +';';
            })
            new_row.push(values);
          }else{
            new_row.push(id_row.opciones[compromiso[id_row.id]]);
          }
        }
      }
    })
    arrayComp.push(new_row);
  })
  return arrayComp;
}
const getArrayInstituciones = (dataInstituciones) => {
  const secciones = formatos['DELIBERACION'].secciones;
  let mi_seccion;
  secciones.forEach((seccion) => {
    if(seccion.id === 'instituciones_participantes'){
      mi_seccion = seccion;
    }
  })
  let arrayInst = [];
  let row_header = [];
  let row_ids = [];
  row_header.push('Identificador de acción');
  row_header.push('Identificador de institución');
  mi_seccion.campos.forEach((campo) => {
    row_header.push(campo.nombre);
    if(campo.opciones){
      row_ids.push({id: campo.id, tipo: campo.tipo, opciones: campo.opciones});
    }else{
      row_ids.push({id: campo.id, tipo: campo.tipo});
    }
  })
  arrayInst.push(row_header);
  
  dataInstituciones.forEach((institucion) => {
    let new_row = [];
    new_row.push(institucion.id_accion);
    new_row.push(institucion.id_institucion);
    row_ids.forEach((id_row) => {
      if(id_row.tipo === 'OPEN' || id_row.tipo === 'DATE'){
        new_row.push(institucion[id_row.id]);
      }else{
        if(id_row.opciones){
            new_row.push(id_row.opciones[institucion[id_row.id]]);
        }
      }
    })
    arrayInst.push(new_row);
  })
  return arrayInst;
}

/* get state data and export to XLSX */
const exportFile = (excelData, compromisosData, institucionesData, tipo) => {
  const copyData = [... excelData];
  let data = [];
  let columns = [];
  let sheets = [tipo];
  const newData = createDataCreateExcel(copyData);
  data.push(newData.data);
  columns.push(newData.columns);
  if(compromisosData.length > 0){
    let dataComp = [];
    let columns2 = [];
    const header2 = compromisosData.shift();
    let newHeader2 = [];
    header2.forEach((cell) => {
      newHeader2.push({
        value: cell,
        color: '#ffffff',
        backgroundColor: '#AD66A9',
      })
    });
    dataComp.push(newHeader2);
    compromisosData.forEach((row) => {
      let new_row = [];
      row.forEach((cell) => {
        new_row.push(
          {
            value: cell,
          });
      });
      dataComp.push(new_row);
    });
    for(let i=0; i<compromisosData[0].length; i++){
      columns2.push({width : 20});
    }
    data.push(dataComp);
    columns.push(columns2);
    sheets.push('COMPROMISOS');
  }
  if(institucionesData.length > 0){
    let dataInst = [];
    let columns3 = [];
    const header3 = institucionesData.shift();
    let newHeader3 = [];
    header3.forEach((cell) => {
      newHeader3.push({
        value: cell,
        color: '#ffffff',
        backgroundColor: '#AD66A9',
      })
    });
    dataInst.push(newHeader3);
    institucionesData.forEach((row) => {
      let new_row = [];
      row.forEach((cell) => {
        new_row.push(
          {
            value: cell,
          });
      });
      dataInst.push(new_row);
    });
    for(let i=0; i<institucionesData[0].length; i++){
      columns3.push({width : 20});
    }
    data.push(dataInst);
    columns.push(columns3);
    sheets.push('INSTITUCIONES');
  }
  
  const date = new Date();
  const date_creation = date.getDate()+"-"+(date.getMonth()+1)+"-"+date.getFullYear()+"-"+date.getHours()+"_"+date.getMinutes()+"_"+date.getSeconds();
  writeXlsxFile(data, {
    columns: columns,
    sheets: sheets,
    fileName: 'Base-'+tipo+'-'+date_creation+'.xlsx',
  })
}

export const getBaseFormato = (formBase) => async (dispatch) => {
  try {
    dispatch({ type: ACCION_DOWNLOAD_BASE_REQUEST });
    console.log(formBase);
    const token = authHeader();
    const params = formBase;
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/accion/getDatabaseByFormat`,
      params, 
      config
    );
    if (data.result.acciones?.length > 0){
      const tipo = formBase.formato;
      const data_for_excel = createArrayFile(data, tipo);
      let data_for_compromisos = [];
      let data_for_instituciones = [];
      if(tipo === 'DELIBERACION'){
        data_for_compromisos = getArrayCompromisos(data.result.compromisos);
        data_for_instituciones = getArrayInstituciones(data.result.instituciones);
      }
      exportFile(data_for_excel, data_for_compromisos, data_for_instituciones, tipo);
      dispatch({ type: ACCION_DOWNLOAD_BASE_SUCCESS, payload: data.result });
    }else{
      dispatch({
        type: ACCION_DOWNLOAD_BASE_FAIL,
        payload: "No se encontraron acciones para este formato"
      });
    }
  } catch (error) {
    dispatch({
      type: ACCION_DOWNLOAD_BASE_FAIL,
      payload:
        error.response && error.response?.data?.message
          ? error.response.data.message
          : (error.message ? error.message : error),
    });
  }
};