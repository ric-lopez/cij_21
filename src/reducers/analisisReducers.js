import {
  PREGUNTAS_FETCH_REQUEST,
  PREGUNTAS_FETCH_SUCCESS,
  PREGUNTAS_FETCH_ERROR,
  ESTADOS_FETCH_REQUEST,
  ESTADOS_FETCH_SUCCESS,
  ESTADOS_FETCH_ERROR,
  RESULT_FETCH_REQUEST,
  RESULT_FETCH_SUCCESS,
  RESULT_FETCH_ERROR,
} from "./constants/analisisConstants";

export const preguntasReducer = (state = {}, action) => {
  switch (action.type) {
    case PREGUNTAS_FETCH_REQUEST:
      return {...state, loadingPreguntas: true};
    case PREGUNTAS_FETCH_SUCCESS:
      return {...state, loadingPreguntas: false, preguntas: action.payload, successPreguntas: true, errorPreguntas: false};
    case PREGUNTAS_FETCH_ERROR:
      return {...state, loadingPreguntas: false, successPreguntas: false, errorPreguntas: action.payload};
    default:
      return state;
  }
};

export const estadosReducer = (state = {}, action) => {
  switch (action.type) {
    case ESTADOS_FETCH_REQUEST:
      return {...state, loadingEstados: true};
    case ESTADOS_FETCH_SUCCESS:
      return {...state, loadingEstados: false, estados: action.payload, successEstados: true, errorEstados: false};
    case ESTADOS_FETCH_ERROR:
      return {...state, loadingEstados: false, successEstados: false, errorEstados: action.payload};
    default:
      return state;
  }
};

export const resultReducer = (state = {}, action) => {
  switch (action.type) {
    case RESULT_FETCH_REQUEST:
      return {...state, loadingResult: true};
    case RESULT_FETCH_SUCCESS:
      return {...state, loadingResult: false, result: action.payload, successResult: true};
    case RESULT_FETCH_ERROR:
      return {...state, loadingResult: false, errorResult: action.payload, successResult: false};
    default:
      return state;
  }
};

