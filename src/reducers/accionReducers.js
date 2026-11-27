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
  ACCION_SET_COMPROMISO_REQUEST,
  ACCION_SET_COMPROMISO_SUCCESS,
  ACCION_SET_COMPROMISO_FAIL,
  ACCION_SET_COMPROMISO_CLEAN,
  ACCION_DOWNLOAD_BASE_REQUEST,
  ACCION_DOWNLOAD_BASE_SUCCESS,
  ACCION_DOWNLOAD_BASE_FAIL,
  ACCION_DOWNLOAD_BASE_CLEAN,
} from "./constants/accionConstants";

export const accionCreateReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_CREATE_REQUEST:
      return { loading: true };
    case ACCION_CREATE_SUCCESS:
      return { loading: false, accionInfo: action.payload, successC: true };
    case ACCION_CREATE_FAIL:
      return { loading: false, errorC: action.payload, successC: false };
    case ACCION_CREATE_CLEAN:
      return { accionInfo: state.accionInfo };
    default:
      return state;
  }
};

export const accionListReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_GET_LIST_REQUEST:
      return { ...state, loading: true };
    case ACCION_GET_LIST_SUCCESS:
      return { loading: false, accions: action.payload, success: true };
    case ACCION_GET_LIST_FAIL:
      return {  ...state, loading: false, error: action.payload, success: false };
    case ACCION_DELETE_REQUEST:
      return {  ...state, loading: true };
    case ACCION_DELETE_SUCCESS: {
      const newAccions = Object.assign([], state.accions);
      console.log(newAccions);
      let deletedIndex = -1;
      let deleteCump = -1;
      for(let i=0; i<newAccions.length; i++) {
        let accion = newAccions[i];
        if(accion !== undefined){
          if(accion.formato === 'CUMPLIMIENTO'){
            for(let j=0; j<accion.acciones.length; j++){
              let cumplimiento = accion.acciones[j];
              if(cumplimiento.id === action.payload.deleted){
                deleteCump = j;
                deletedIndex = i;
              }  
            }
          }else{
            if(accion.id === action.payload.deleted){
              console.log(accion.id, action.payload.deleted);
              console.log(accion.id === action.payload.deleted);
              deletedIndex = i;
            }
          }
        }
      }
     
      if(deleteCump >= 0){
        console.log(deleteCump, deletedIndex);
        newAccions[deletedIndex].acciones.splice(deleteCump, 1);  
        if(newAccions[deletedIndex].acciones.length === 0){
          newAccions.splice(deletedIndex, 1);
        }
      }else{
        newAccions.splice(deletedIndex, 1);
      }
      console.log(newAccions);
      return { loading: false, accions: newAccions, successD: true };
    }
    case ACCION_DELETE_FAIL:
      return {  ...state, loading: false, errorD: action.payload, successD: false };
    case ACCION_DELETE_CLEAN:
      return {  ...state, accionInfo: state.accionInfo, successD: false};
    default:
      return state;
  }
};

export const accionUpdateReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_UPDATE_REQUEST:
      return { loading: true };
    case ACCION_UPDATE_SUCCESS:
      return { loading: false, accionInfo: action.payload, successU: true };
    case ACCION_UPDATE_FAIL:
      return { loading: false, errorU: action.payload, successU: false };
    case ACCION_UPDATE_CLEAN:
        return { accionInfo: state.accionInfo };
    default:
      return state;
  }
};

const getDeliberaciones = (listaMesas) => {
  let deliberaciones = []
  listaMesas?.forEach(element => 
    (element.formato === 'DELIBERACION' ? deliberaciones.push(element) : null)
  )
  return deliberaciones;
}

export const accionMesasReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_GET_MESASDELIBERACION_REQUEST:
      return { ...state, loading: true };
    case ACCION_GET_MESASDELIBERACION_SUCCESS:
      return { loading: false, mesas: getDeliberaciones(action.payload), success: true };
    case ACCION_GET_MESASDELIBERACION_FAIL:
      return {  ...state, loading: false, error: action.payload, success: false };
    default:
      return state;
  }
};


const getCumplimientosCompromiso = (listaAcciones) => {

  let mesas = [];
  let cumplimientos = [];
  listaAcciones?.forEach(element => {
    (element.formato === 'CUMPLIMIENTO' ? cumplimientos.push(element) : null);
    (element.formato === 'DELIBERACION' ? mesas.push(element) : null);
  })
  
  let compromisos = []
  mesas.forEach( mesa => {
    mesa.compromisos?.forEach( compromiso => {
      compromisos.push(compromiso)
    });
  });

  compromisos.forEach(compromiso => {
    compromiso.mesas = []
    cumplimientos.forEach(cumplimiento => {
      const id_compromiso = cumplimiento.compromiso.id_compromiso;
      if(id_compromiso === compromiso.id_compromiso){
        compromiso.mesas.push(cumplimiento);
      }
    })
  })
  
  return compromisos;
}

export const accionCumplimientosCompromisoReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_GET_CUMPLIMIENTOCOMPROMISO_REQUEST:
      return { ...state, loading: true };
    case ACCION_GET_CUMPLIMIENTOCOMPROMISO_SUCCESS:
      return { loading: false, compromisos: getCumplimientosCompromiso(action.payload), success: true };
    case ACCION_GET_CUMPLIMIENTOCOMPROMISO_FAIL:
      return {  ...state, loading: false, error: action.payload, success: false };
    default:
      return state;
  }
};

export const accionSetCompromisoReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_SET_COMPROMISO_REQUEST:
      return { ...state, loading: true };
    case ACCION_SET_COMPROMISO_SUCCESS:
      return { loading: false, compromiso: action.payload, success: true };
    case ACCION_SET_COMPROMISO_FAIL:
      return {  ...state, loading: false, error: action.payload, success: false };
    case ACCION_SET_COMPROMISO_CLEAN:
      return {  ...state, loading: false, compromiso: null, success: false };
    default:
      return state;
  }
};

export const accionDownloadBaseFormatoReducer = (state = {}, action) => {
  switch (action.type) {
    case ACCION_DOWNLOAD_BASE_REQUEST:
      return { ...state, loadingFormato: true };
    case ACCION_DOWNLOAD_BASE_SUCCESS:
      return { loadingFormato: false, baseInfo: action.payload, successFormato: true };
    case ACCION_DOWNLOAD_BASE_FAIL:
      return {  ...state, loadingFormato: false, errorFormato: action.payload, successFormato: false };
    case ACCION_DOWNLOAD_BASE_CLEAN:
      return {  ...state, loadingFormato: false, errorFormato: '', successFormato: false };
    default:
      return state;
  }
};
