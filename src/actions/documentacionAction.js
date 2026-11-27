import {
    DOCUMENT_DOWNLOAD_REQUEST,
    DOCUMENT_DOWNLOAD_SUCCESS,
    DOCUMENT_DOWNLOAD_FAIL,
  } from "../reducers/constants/documentacionConstants";
  import axios from "axios";
  import { getApiUrl } from "./helper";
  import authHeader from "./authUser.js"

export const getDocumentacion = () => async (dispatch) => {
    try {
        dispatch({ type: DOCUMENT_DOWNLOAD_REQUEST });
        
        const token = authHeader();
        const config = {
            headers: {
              "x-access-token": (token ? token : ""),
            },
            responseType: 'blob', //important
        };
        const { data } = await axios.get(
        `${location.protocol}//${getApiUrl()}/documentation/`,
        config,
        );
        if(data){
            const downloadUrl = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = downloadUrl;
            link.setAttribute('download', 'documentacion.zip'); //any other extension
            document.body.appendChild(link);
            link.click();
            link.remove();
            dispatch({ type: DOCUMENT_DOWNLOAD_SUCCESS, payload: 'documentacion.zip' });
            
        }else{
            dispatch({
                type: DOCUMENT_DOWNLOAD_FAIL,
                payload: "No se encontro ningún archivo",
            });
        }
    } catch (error) {
        console.log("en el catch");
        dispatch({
        type: DOCUMENT_DOWNLOAD_FAIL,
        payload: "No se encontro ningún archivo",
        });
    }
    };