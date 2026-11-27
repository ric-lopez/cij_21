import {
    ACCION_GET_CEDULA_REQUEST,
    ACCION_GET_CEDULA_SUCCESS,
    ACCION_GET_CEDULA_FAIL,
    ACCION_GET_CEDULA_CLEAN,
    ACCION_UPDATE_MASIVE_REQUEST,
    ACCION_UPDATE_MASIVE_SUCCESS,
    ACCION_UPDATE_MASIVE_FAIL,
    ACCION_UPDATE_MASIVE_CLEAN,
    ACCION_DOWNLOAD_REQUEST,
    ACCION_DOWNLOAD_SUCCESS,
    ACCION_DOWNLOAD_FAIL,
  } from "../reducers/constants/cedulaConstants";
  import authHeader from "./authUser.js"
  import axios from "axios";
  import { getApiUrl } from "./helper";
  import writeXlsxFile from 'write-excel-file'
  import { formatos, formatosDeForms } from '../components/accesoPrivado/views/creacionAccion/formatos';
  import { headers_cedula, numero_distritos, sizes_headers } from "../components/accesoPrivado/views/cedulas/headers_cedulas";
  const estados = [
    'Aguascalientes',
    'Baja California',
    'Baja California Sur',
    'Campeche',
    'Coahuila',
    'Colima',
    'Chiapas',
    'Chihuahua',
    'Ciudad de México',
    'Durango',
    'Guanajuato',
    'Guerrero',
    'Hidalgo',
    'Jalisco',
    'Estado de México',
    'Michoacán',
    'Morelos',
    'Nayarit',
    'Nuevo León',
    'Oaxaca',
    'Puebla',
    'Querétaro',
    'Quintana Roo',
    'San Luis Potosí',
    'Sinaloa',
    'Sonora',
    'Tabasco',
    'Tamaulipas',
    'Tlaxcala',
    'Veracruz',
    'Yucatán',
    'Zacatecas',
    'DECEyEC',
  ];

// const estados =[
//     'Aguascalientes',
//     'Baja California',
//     'Baja California Sur',
//     'Campeche',
//     'Chiapas',
//     'Chihuahua',
//     'Ciudad de México',
//     'Coahuila',
//     'Colima',
//     'Durango',
//     'Estado de México',
//     'Guanajuato',
//     'Guerrero',
//     'Hidalgo',
//     'Jalisco',
//     'Michoacán',
//     'Morelos',
//     'Nayarit',
//     'Nuevo León',
//     'Oaxaca',
//     'Puebla',
//     'Querétaro',
//     'Quintana Roo',
//     'San Luis Potosí',
//     'Sinaloa',
//     'Sonora',
//     'Tabasco',
//     'Tamaulipas',
//     'Tlaxcala',
//     'Veracruz',
//     'Yucatán',
//     'Zacatecas',
// ];


const getTotales = (datos) => {
    let total = ["Total"];
    for(let i = 1; i<datos[0].length; i++){
        total.push(0);
    }
    for(let i = 0; i<datos.length; i++){
        for(let j=1; j<datos[i].length; j++){
            total[j] = parseInt(total[j], 10) + parseInt(datos[i][j], 10);
        }
    }
    return total;
}

const createDataCreateExcel = (data, tipo) => {
    const excelData = [];
    const headers1 = data.shift();
    excelData.push([{value: headers1[0]}, {value: headers1[1]}])  

    const size_header = sizes_headers[tipo];
    const headers2 = data.shift();
    const columns = [];
    const header2_color = [];
    let i = 0;
    headers2.forEach((cell) => {
        header2_color.push(
            {
              value: cell,
              color: '#ffffff',
              backgroundColor: '#AD66A9',
              fontWeight: 'bold'
            }
        )
      i += 1;
    })
    for(let k=i; k<size_header.length; k++){
        header2_color.push(
            {
              value: '',
              color: '#ffffff',
              backgroundColor: '#AD66A9',
              fontWeight: 'bold'
            }
          )
    }
    excelData.push(header2_color);

    const headers3 = data.shift();
    const header3_color = [];
    let j=0;
    headers3.forEach((cell) => {
      header3_color.push(
        {
          value: cell,
          color: '#ffffff',
          backgroundColor: '#AD66A9',
          fontWeight: 'bold'
        }
      )
      columns.push({width : size_header[j]});
    j += 1;
    })
    excelData.push(header3_color);

    data.forEach((row) => {
      let new_row = [];
      row.forEach((cell) => {
        new_row.push({value: cell});
      });
      excelData.push(new_row);
    });

    //console.log(data);
    const rowTotales = getTotales(data);
    const totales = [];
    rowTotales.forEach((cell) => {
        totales.push(
          {
            value: cell,
            fontWeight: 'bold'
          }
        )
      })
      excelData.push(totales);
    return {data: excelData, columns: columns};
  }

const getArrayFile = (data, tipo, prioridad, clave_entidad) => {
    const nombreAccion = (formatos[tipo]?.nombre ? formatos[tipo]?.nombre : formatosDeForms[tipo]?.nombre);
    const date = new Date();
    const date_creation = date.getDate()+"-"+(date.getMonth()+1)+"-"+date.getFullYear()+"-"+date.getHours()+":"+date.getMinutes()+":"+date.getSeconds();
    const cabecera = headers_cedula[tipo];
    console.log(cabecera);
    let data_ced = [];
    console.log(prioridad, clave_entidad, tipo);
    if(prioridad === 'Nacional'){
        data_ced.push(["Cédula Nacional:\n"+nombreAccion+" "+date_creation]);
    }
    if(prioridad === 'Local'){
        data_ced.push(["Cédula Local: "+nombreAccion+" "+date_creation, estados[clave_entidad-1]]);
    }
    if((prioridad === null || prioridad === undefined) && clave_entidad !== null ){
        data_ced.push(["Cédula Local: "+nombreAccion+" "+date_creation, estados[clave_entidad]]);
    }
    // if(tipo === 'ENTREGAS' || tipo === 'AGENDA' || tipo === 'CUMPLIMIENTO'){
    //     if(!prioridad && clave_entidad !== null){
    //         data_ced.push([estados[clave_entidad], "Cédula Local:\n"+nombreAccion+"\n"+date_creation]);
    //     }
    // }
    data_ced.push(cabecera.row2);
    data_ced.push(cabecera.row3);
    const num_dist = numero_distritos[clave_entidad];
    let distrito_actual = 0;
    let entidad_actual = 1; 
    for(let row of data){
        if(row === []){ 
            continue;
        }
        let new_row = [];
        let entidad = '';
        if(prioridad === 'Nacional'){
            if(entidad_actual < row.idEntidad || entidad_actual <= 33){
                while(entidad_actual < row.idEntidad){
                    let empty_row = []
                    empty_row.push(entidad_actual+" "+estados[entidad_actual-1]);
                    for(let i=1; i<cabecera.row3.length; i++){
                        empty_row.push(0);
                    }
                    data_ced.push(empty_row);
                    entidad_actual = entidad_actual + 1;
                }
            }
            entidad = row.idEntidad +" "+row.identificador; 
        }else{
            /* Rellena los distritos sin registros */
            //console.log(row.identificador);
            let num_distrito = row.identificador.split(' ')[0];
            if(num_distrito === 'JLE'){
                num_distrito = 0;
            }
            // console.log(distrito_actual, parseInt(num_distrito));
            if(distrito_actual < parseInt(num_distrito)){
                while(distrito_actual < parseInt(num_distrito) && distrito_actual <= num_dist[1]){
                    console.log(distrito_actual, parseInt(num_distrito));
                    let empty_row = []
                    empty_row.push((distrito_actual == 0 ? 'JLE' : distrito_actual < 10 ? '0'+distrito_actual+' JDE' : distrito_actual+' JDE'));
                    for(let i=1; i<cabecera.row3.length; i++){
                        empty_row.push(0);
                    }
                    data_ced.push(empty_row);
                    distrito_actual = distrito_actual + 1;
                }
            }
            entidad = row.identificador;
        }
        if(tipo === 'ENTREGAS' ){
            new_row.push(entidad);
            new_row.push(row.total);
            for(let cargo of row.cargo_mspen){
                new_row.push(cargo);
            }
            if(row.cargo_mspen.length == 6){
                new_row.push(0);
            }
            for(let inst of row.institucion_entrega){
                new_row.push(inst);
            }
            data_ced.push(new_row);
        }
        if(tipo === 'REUNIONES'){
            new_row.push(entidad);
            new_row.push(row.total);
            for(let cargo of row.cargo_mspen){
                new_row.push(cargo);
            }
            if(row.cargo_mspen.length == 6){
                new_row.push(0);
            }
            new_row.push((row.partidos.pan_asistencia ? row.partidos.pan_asistencia : 0));
            new_row.push((row.partidos.pri_asistencia ? row.partidos.pri_asistencia : 0));
            new_row.push((row.partidos.prd_asistencia ? row.partidos.prd_asistencia : 0));
            new_row.push((row.partidos.pt_asistencia ? row.partidos.pt_asistencia : 0));
            new_row.push((row.partidos.pvem_asistencia ? row.partidos.pvem_asistencia : 0));
            new_row.push((row.partidos.mc_asistencia ? row.partidos.mc_asistencia : 0));
            new_row.push((row.partidos.morena_asistencia ? row.partidos.morena_asistencia : 0));
            console.log(new_row);
            data_ced.push(new_row);
        }
        if(tipo === 'DELIBERACION'){
            //console.log(row);
            new_row.push(entidad);
            new_row.push(row.total);
            for(let cargo of row.cargo_mspen){
                new_row.push(cargo);
            }
            if(row.cargo_mspen.length == 6){
                new_row.push(0);
            }
            for(let modalidad of row.modalidad_mesa){
                new_row.push(modalidad);
            }
            for(let inst of row.instituciones_participantes.ambito_competencia){
                new_row.push(inst);
            }
            for(let ambitos of row.compromisos.ambito_competencia_compromiso){
                new_row.push(ambitos);
            }
            for(let tema of row.compromisos.tema){
                new_row.push(tema);
            }
            for(let poblacion of row.compromisos.poblacion){
                new_row.push(poblacion);
            }
            //console.log(new_row);
            data_ced.push(new_row);
        }
        if(tipo == 'DEVOLUCION'){
            new_row.push(entidad);
            new_row.push(row.total);
            /*Aca se agregan los datos*/
            for(let escuela of row.tipo_escuela){
                new_row.push(escuela);
            }
            const cedula = formatosDeForms[tipo];
            let ids = {};
            let values = {};
            cedula?.secciones?.forEach(seccion => {
                seccion?.campos?.forEach(campo => {
                    ids[campo.nombre] = campo.id;
                    values[campo.nombre] = {
                        multiple: campo.multiple,
                        opciones: campo.opciones
                    };
                });
            });
            const row_keys = Object.keys(row);
            const cab_row3 = cabecera.row3;
            for(let i = 8; i<cab_row3.length-5; i++){
                if(row_keys[i] != 'material_didactico' && row_keys[i] != 'tipo_escuela' && row_keys[i] != 'idEntidad' && row_keys[i] != 'identificador' && row_keys[i] != 'total'){
                    new_row.push(row[ids[cab_row3[i]]]);        
                }
            }
            for(let material of row.material_didactico){
                new_row.push(material);
            }
            data_ced.push(new_row);
        }
        if(tipo == 'TALLERES'){
            new_row.push(entidad);
            new_row.push(row.total);
            /*Aca se agregan los datos*/
            for(let modalidad of row.modalidad_taller){
                new_row.push(modalidad);
            }

            const cedula = formatosDeForms[tipo];
            let ids = {};
            let values = {};
            cedula?.secciones?.forEach(seccion => {
                seccion?.campos?.forEach(campo => {
                    ids[campo.nombre] = campo.id;
                    values[campo.nombre] = {
                        multiple: campo.multiple,
                        opciones: campo.opciones
                    };
                });
            });
            const row_keys = Object.keys(row);
            const cab_row3 = cabecera.row3;
            for(let i = 2; i<cab_row3.length-5; i++){
                if(row_keys[i] != 'material_didactico' && row_keys[i] != 'modalidad_taller' && row_keys[i] != 'idEntidad' && row_keys[i] != 'identificador' && row_keys[i] != 'total'){
                    new_row.push(row[ids[cab_row3[i]]]);    
                }
            }
            for(let material of row.material_didactico){
                new_row.push(material);
            }
            data_ced.push(new_row);
        }
        if(tipo === 'AGENDA' ){
            new_row.push(entidad);
            new_row.push(row.total);
            data_ced.push(new_row);
        }
        if(tipo === 'CUMPLIMIENTO'){
            new_row.push(entidad);
            new_row.push(row.numero_compromisos_registrados);
            new_row.push(row.total); // número de compromisos con seguimiento
            new_row.push(row.porcentaje_de_seguimiento);
            row.respuesta_solicitud?.forEach(respuesta => {
                new_row.push(respuesta);
            })
            row.avance?.forEach(avance => {
                new_row.push(avance);
            })
            row.porcentaje_avance?.forEach(porcentaje => {
                new_row.push(porcentaje);
            })
            data_ced.push(new_row);
        }
        if(tipo === 'IDENTIFICACION' ){
            new_row.push(entidad);
            new_row.push(row.numero_acciones_relevantes);
            data_ced.push(new_row);
        }
        if(tipo == 'ENTREGA_AGENDAS'){
            new_row.push(entidad);
            new_row.push(row.total);
            row.ambito_competencia?.forEach(ambito => {
                new_row.push(ambito);
            })
            data_ced.push(new_row);
        }   
        if(tipo === 'REGISTRO_ACTOS' ){
            new_row.push(entidad);
            new_row.push(row.total);
            data_ced.push(new_row);
        }
        if(tipo === 'REGISTRO_LIBRO' ){
            new_row.push(entidad);
            new_row.push(row.total);
            data_ced.push(new_row);
        }
        if(new_row[0] === 'JLE' && distrito_actual > 0){
            data_ced.splice(3, 1, new_row);
            data_ced.pop();
            continue;
        }
        distrito_actual = distrito_actual + 1;
        entidad_actual = entidad_actual + 1;
    }
    if(prioridad === 'Nacional'){
        console.log('caso nacional');

    }else{
        console.log(num_dist);
        if(distrito_actual <= num_dist[1]){
            console.log(distrito_actual);
            while(distrito_actual <= num_dist[1]){
                let empty_row = []
                empty_row.push((distrito_actual < 10 ? '0'+distrito_actual : distrito_actual)+' JDE');
                for(let i=1; i<cabecera.row3.length; i++){
                    empty_row.push(0);
                }
                data_ced.push(empty_row);
                distrito_actual = distrito_actual + 1;
            }
        }
    }
    return data_ced;
}

/* get state data and export to XLSX */
const exportFile = (excelData, tipo, prioridad, clave_entidad) => {
    const copyData = [...excelData];
    console.log(copyData);
    let data = [];
    let columns = [];
    let sheets = [tipo];
    const newData = createDataCreateExcel(copyData, tipo);
    // console.log(newData);
    data.push(newData.data);
    columns.push(newData.columns);
    // const rowTotales = getTotales(excelData);
    // excelData.push(rowTotales);

    console.log(excelData);
    let entidad = '';
    if(prioridad === 'Local'){
        entidad = estados[clave_entidad-1];
    }
    if(prioridad === null && clave_entidad !== null){
        entidad = estados[clave_entidad];
    }
    if(!prioridad && clave_entidad !== null){
        entidad = estados[clave_entidad];
    }
    if(prioridad === 'Nacional'){
        entidad = 'Nacional';
    }
    const date = new Date();
    const date_creation = date.getDate()+"-"+(date.getMonth()+1)+"-"+date.getFullYear()+"-"+date.getHours()+"_"+date.getMinutes()+"_"+date.getSeconds();
    writeXlsxFile(data, {
        columns: columns,
        sheets: sheets,
        fileName: "Cedula-"+entidad+"-"+tipo+"-"+date_creation+".xlsx",
      })
}

export const getCedula = (cedula) => async (dispatch, getState) => {
try {
    dispatch({ type: ACCION_GET_CEDULA_REQUEST });
    const token = authHeader();
    const {
        userLogin: { userInfo },
      } = getState();
    const params = {
        id: userInfo.id,
        formato: cedula.formato,
        prioridad: cedula.prioridad?.toLowerCase(),
        clave_entidad: cedula.clave_entidad 
    };
    const config = {
    headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
    },
    };
    console.log(params);
    const { data } = await axios.post(
    `${location.protocol}//${getApiUrl()}/accion/resumen`,
    params, 
    config
    );
    if( data.result.length === 0){
        dispatch({
            type: ACCION_GET_CEDULA_FAIL,
            payload: "Entidad sin registros",
        });
    }else{
        dispatch({ type: ACCION_GET_CEDULA_SUCCESS, payload: data.result });
        if(cedula.prioridad === null && cedula.clave_entidad === null){
            cedula.clave_entidad = estados.indexOf(userInfo.entidad);
        }
        if(!cedula.prioridad && cedula.clave_entidad === null){
            cedula.clave_entidad = estados.indexOf(userInfo.entidad);
        }
        const data_rows = getArrayFile(data.result, cedula.formato, cedula.prioridad, cedula.clave_entidad);
        exportFile(data_rows, cedula.formato, cedula.prioridad, cedula.clave_entidad);
        localStorage.setItem("cedulaInfo", JSON.stringify(data.result));
    }
} catch (error) {
    console.log(error);
    dispatch({
    type: ACCION_GET_CEDULA_FAIL,
    payload:
        error.response && error.response?.data?.message
        ? error.response.data.message
        : (error.message ? error.message : error),
    });
}
};

export const cleanErrorCedula = () => async (dispatch) => {
    dispatch({ type: ACCION_GET_CEDULA_CLEAN });
}

export const cleanSuccessCedula = () => async (dispatch) => {
    dispatch({ type: ACCION_UPDATE_MASIVE_CLEAN });
}

export const updateMasive = (bulkUpdate) => async (dispatch, getState) => {
    try {
        dispatch({ type: ACCION_UPDATE_MASIVE_REQUEST });
        const {formBulkUpdate} = bulkUpdate;
        const {excelFile} = bulkUpdate;
        console.log(excelFile);
        const token = authHeader();
        const {
            userLogin: { userInfo },
          } = getState();
        // const params = {
        //     id: userInfo.id,
        //     tipo: formBulkUpdate.tipo,
        //     acciones: formBulkUpdate.acciones,
        // };
        const formData = new FormData();
        formData.append('id', userInfo.id);
        formData.append('tipo', formBulkUpdate.tipo);
        formData.append('acciones', JSON.stringify(formBulkUpdate.acciones));
        formData.append('archivos', excelFile);
        const config = {
        headers: {
            "Content-Type": "application/json",
            "x-access-token": (token ? token : ""),
        },
        };
        console.log(formData);
        const { data } = await axios.post(
        `${location.protocol}//${getApiUrl()}/accion/bulkUpdate`,
        formData,
        config
        );
        if(data){
            dispatch({ type: ACCION_UPDATE_MASIVE_SUCCESS, payload: data.result });
        }
    } catch (error) {
        dispatch({
        type: ACCION_UPDATE_MASIVE_FAIL,
        payload:
            error.response && error.response?.data?.message
            ? error.response.data.message
            : (error.message ? error.message : error),
        });
    }
    };

    export const getBase = (formBase) => async (dispatch) => {
        try {
            dispatch({ type: ACCION_DOWNLOAD_REQUEST });
            const formato = formBase.formato;
            const config = {
                responseType: 'blob', //important
            };

            const { data } = await axios.get(
            `${location.protocol}//${getApiUrl()}/accion/baselit/`+formato,
            config,
            );
            console.log(data);
            if(data){
                const downloadUrl = window.URL.createObjectURL(new Blob([data]));
                const link = document.createElement('a');
                link.href = downloadUrl;
                link.setAttribute('download', formato+'.xlsx'); //any other extension
                document.body.appendChild(link);
                link.click();
                link.remove();
                dispatch({ type: ACCION_DOWNLOAD_SUCCESS, payload: formato+'.xlsx' });
                
            }else{
                dispatch({
                    type: ACCION_DOWNLOAD_FAIL,
                    payload: "No se encontro ningún archivo",
                });
            }
        } catch (error) {
            console.log("en el catch");
            dispatch({
            type: ACCION_DOWNLOAD_FAIL,
            payload: "No se encontro ningún archivo",
            });
        }
        };