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
    ACCION_DOWNLOAD_CLEAN,
  } from "./constants/cedulaConstants";
  
  
  export const accionCedulaReducer = (state = {}, action) => {
    switch (action.type) {
      case ACCION_GET_CEDULA_REQUEST:
        return { ...state, loading: true };
      case ACCION_GET_CEDULA_SUCCESS:
        return { loading: false, cedulaInfo: action.payload, success: true };
      case ACCION_GET_CEDULA_FAIL:
        return {  ...state, loading: false, error: action.payload, success: false };
      case ACCION_GET_CEDULA_CLEAN:
        return {  ...state, loading: false, error: '', success: false };
      default:
        return state;
    }
  };

  export const updateMasiveReducer = (state = {}, action) => {
    switch (action.type) {
      case ACCION_UPDATE_MASIVE_REQUEST:
        return { ...state, loading: true };
      case ACCION_UPDATE_MASIVE_SUCCESS:
        return { loading: false, cedulaInfo: action.payload, success: true };
      case ACCION_UPDATE_MASIVE_FAIL:
        return {  ...state, loading: false, error: action.payload, success: false };
      case ACCION_UPDATE_MASIVE_CLEAN:
        return {  ...state, loading: false, error: '', success: false };
      default:
        return state;
    }
  };

  export const accionDownloadBaseReducer = (state = {}, action) => {
    switch (action.type) {
      case ACCION_DOWNLOAD_REQUEST:
        return { ...state, loading: true };
      case ACCION_DOWNLOAD_SUCCESS:
        return { loading: false, baseInfo: action.payload, success: true };
      case ACCION_DOWNLOAD_FAIL:
        return {  ...state, loading: false, error: action.payload, success: false };
      case ACCION_DOWNLOAD_CLEAN:
        return {  ...state, loading: false, error: '', success: false };
      default:
        return state;
    }
  };