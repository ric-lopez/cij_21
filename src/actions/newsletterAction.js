import {
  EMAIL_REGISTER_REQUEST,
  EMAIL_REGISTER_SUCCESS,
  EMAIL_REGISTER_FAIL,
} from "../reducers/constants/newsletterConstants";
import axios from "axios";
import { getApiUrl } from "./helper";

export const register = (email) => async (dispatch) => {
  try {
    dispatch({ type: EMAIL_REGISTER_REQUEST });
    const config = {
      headers: {
        'Content-type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
    };
    const { data } = await axios.post(
      `${location.protocol}//${getApiUrl()}/newsletter/`,
      { email},
      config
    );
    dispatch({ type: EMAIL_REGISTER_SUCCESS, payload: data });

  } catch (error) {
    dispatch({
      type: EMAIL_REGISTER_FAIL,
      payload:
        error.response && error.response.data
          ? error.response.data.myError
          : error.message,
    });
  }
};