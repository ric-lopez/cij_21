import {
    UPLOAD_FAIL,
    UPLOAD_REQUEST,
    UPLOAD_SUCCESS,
    UPLOAD_CLEAN,
  } from "./constants/uploadConstants";
  
  export const uploadReducer = (state = {}, action) => {
    switch (action.type) {
      case UPLOAD_REQUEST:
        return { loading: true };
      case UPLOAD_SUCCESS:
        return { loading: false, imagenInfo: action.payload, success: true };
      case UPLOAD_FAIL:
        return { loading: false, error: action.payload, success: false };
      case UPLOAD_CLEAN:
        return { success: false };
      default:
        return state;
    }
  };
  