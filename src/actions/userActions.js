import {
  USER_LOGIN_FAIL,
  USER_LOGIN_REQUEST,
  USER_LOGIN_SUCCESS,
  USER_LOGOUT,
  USER_UPDATE_FAIL,
  USER_UPDATE_REQUEST,
  USER_UPDATE_SUCCESS,
  USER_UPDATE_CLEAN,
} from "../reducers/constants/userConstants";
import authHeader from "../actions/authUser.js"
import axios from "axios";
import { getApiUrl } from "./helper";

export const loginAction = (username, password) => async (dispatch) => {
  try {
    dispatch({ type: USER_LOGIN_REQUEST });
    const config = {
      headers: {
        "Content-type": "application/json",
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/consulta/login`,
      { username, password },
      config
    );
    dispatch({ type: USER_LOGIN_SUCCESS, payload: data });
    
    localStorage.setItem("userInfo", JSON.stringify(data));
  } catch (error) {
    dispatch({
      type: USER_LOGIN_FAIL,
      payload:
        "Correo o Contraseña invalida",
    });
  }
};

export const logoutAction = () => async (dispatch) => {
  localStorage.removeItem("userInfo");
  localStorage.removeItem("imagenInfo");
  localStorage.removeItem("accions");
  //localStorage.setItem('accionInfo', [])
  localStorage.removeItem("accionInfo");
  
  dispatch({ type: USER_LOGOUT });
};


export const updateAction= (user) => async (dispatch, getState) => {
  try {
    dispatch({ type: USER_UPDATE_REQUEST });
    getState();
    const token = authHeader();

    const config = {
      headers: {
        "Content-Type": "application/json",
        "x-access-token": (token ? token : ""),
      },
    };
    
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/consulta/update`,
      user, 
      config
    );
    dispatch({ type: USER_UPDATE_SUCCESS, payload: data });
    dispatch({ type: USER_LOGIN_SUCCESS, payload: data });
    localStorage.setItem("userInfo", JSON.stringify(data));

  } catch (error) {
    dispatch({
      type: USER_UPDATE_FAIL,
      payload:
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message,
    });
  }
};

export const cleanUser = () => async (dispatch) => {
  dispatch({ type: USER_UPDATE_CLEAN });
}