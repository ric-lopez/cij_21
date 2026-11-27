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
} from "../reducers/constants/analisisConstants";
import authHeader from "../actions/authUser.js"
import axios from "axios";
import {getApiUrl} from "./helper";

export const getPreguntas = () => async (dispatch) => {
  try {
    dispatch({type: PREGUNTAS_FETCH_REQUEST});
    const token = authHeader();
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    const {data} = await axios.get(
      `${location.protocol}//${getApiUrl()}/analisis/preguntas`,
      config
    );

    dispatch({type: PREGUNTAS_FETCH_SUCCESS, payload: data});
  } catch (error) {
    dispatch({
      type: PREGUNTAS_FETCH_ERROR,
      payload: error.response && error.response?.data?.message
        ? error.response.data.message
        : (error.message ? error.message : error)
    });
  }
};

export const getEstados = () => async (dispatch) => {
  try {
    dispatch({type: ESTADOS_FETCH_REQUEST});
    const token = authHeader();
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    const {data} = await axios.get(
      `${location.protocol}//${getApiUrl()}/analisis/estados`,
      config
    );

    dispatch({type: ESTADOS_FETCH_SUCCESS, payload: data.estados});
  } catch (error) {
    dispatch({
      type: ESTADOS_FETCH_ERROR,
      payload: error.response && error.response?.data?.message
        ? error.response.data.message
        : (error.message ? error.message : error)
    });
  }
};

export const getResult = (filters) => async (dispatch) => {
  try {
    dispatch({type: RESULT_FETCH_REQUEST});
    const token = authHeader();
    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    const {data} = await axios.post(
      `${location.protocol}//${getApiUrl()}/analisis`,
      filters,
      config
    );
    dispatch(
      {
        type: RESULT_FETCH_SUCCESS,
        payload: {casillas: data.centros, ...data}
      });
  } catch (error) {
    dispatch({
      type: RESULT_FETCH_ERROR,
      payload: error.response && error.response?.data?.message
        ? error.response.data.message
        : (error.message ? error.message : error)
    });
  }
};