import {
  DOCUMENT_DOWNLOAD_REQUEST,
  DOCUMENT_DOWNLOAD_SUCCESS,
  DOCUMENT_DOWNLOAD_FAIL,
  DOCUMENT_DOWNLOAD_CLEAN
} from "./constants/documentacionConstants";

export const documentacionDownloadReducer = (state = {}, action) => {
    switch (action.type) {
      case DOCUMENT_DOWNLOAD_REQUEST:
        return { ...state, loading: true };
      case DOCUMENT_DOWNLOAD_SUCCESS:
        return { loading: false, docuInfo: action.payload, success: true };
      case DOCUMENT_DOWNLOAD_FAIL:
        return {  ...state, loading: false, error: action.payload, success: false };
      case DOCUMENT_DOWNLOAD_CLEAN:
        return {  ...state, loading: false, error: '', success: false };
      default:
        return state;
    }
  };