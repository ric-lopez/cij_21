import {
    UPLOAD_FAIL,
    UPLOAD_REQUEST,
    UPLOAD_SUCCESS,
    UPLOAD_CLEAN,
  } from "../reducers/constants/uploadConstants";
  import authHeader from "../actions/authUser.js"
  import axios from "axios";
import { getApiUrl } from "./helper";

  export const uploadAction = (file, id) => async (dispatch) => {
    try {
      dispatch({ type: UPLOAD_REQUEST });
      console.log(file);
      const token = authHeader();
      //console.log(token);
      
      const config = {
        headers: {
            "content-type": "multipart/form-data",
            "x-access-token": (token ? token : ""),
        },
      };

      const formData = new FormData();
      formData.append('imagen', file);
      formData.append('id', id);
      
      const { data } = await axios.post(
        `${location.protocol}//${getApiUrl()}/img/`,
        formData, 
        config
      );
  
      console.log(data);
  
      dispatch({ type: UPLOAD_SUCCESS, payload: data });
      //dispatch({ type: UPLOAD_SUCCESS, payload: data });
  
      localStorage.setItem("imagenInfo", JSON.stringify(data));
  
    } catch (error) {
      dispatch({
        type: UPLOAD_FAIL,
        payload:
          error.response && error.response.data.message
            ? error.response.data.message
            : error.message,
      });
      localStorage.setItem("imagenInfo", {"error": error.response.data.message});
    }
  };
  
  export const cleanUpload = () => async (dispatch) => {
    dispatch({ type: UPLOAD_CLEAN });
  }