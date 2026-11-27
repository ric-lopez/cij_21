import { createStore, combineReducers, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import { composeWithDevTools } from "redux-devtools-extension";
import {
  userLoginReducer,
  userRegisterReducer,
  userUpdateReducer,
} from "./reducers/userReducers";
import { emailRegisterReducer } from "./reducers/newsletterReducers";
import { accionCreateReducer,
  accionListReducer,
  accionMesasReducer,
  accionUpdateReducer,
  accionCumplimientosCompromisoReducer,
  accionSetCompromisoReducer,
  accionDownloadBaseFormatoReducer,
 } from "./reducers/accionReducers";
import { uploadReducer } from "./reducers/uploadReducers";
import {estadosReducer, preguntasReducer, resultReducer} from "./reducers/analisisReducers";
import { accionCedulaReducer, updateMasiveReducer, accionDownloadBaseReducer } from "./reducers/cedulaReducers";
import { documentacionDownloadReducer } from "./reducers/documentacionReducers";

const reducer = combineReducers({
  userLogin: userLoginReducer,
  userRegister: userRegisterReducer,
  userUpdate: userUpdateReducer,
  emailRegister: emailRegisterReducer,
  accionCreate: accionCreateReducer,
  accionList: accionListReducer,
  accionListMesas: accionMesasReducer,
  accionListCompromisos: accionCumplimientosCompromisoReducer,
  accionUpdate: accionUpdateReducer,
  accionSetCompromiso: accionSetCompromisoReducer,
  uploadImage: uploadReducer,
  preguntasList: preguntasReducer,
  estadosList: estadosReducer,
  analisisResult: resultReducer,
  accionCedula: accionCedulaReducer,
  bulkUpdateCedula: updateMasiveReducer,
  downloadBase: accionDownloadBaseReducer,
  downloadBaseFormato: accionDownloadBaseFormatoReducer,
  downloadDocumentation: documentacionDownloadReducer,
});

const userInfoFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;
const initialState = {
  userLogin: { userInfo: userInfoFromStorage },
};

const middleware = [thunk];

const store = createStore(
  reducer,
  initialState,
  composeWithDevTools(applyMiddleware(...middleware))
);

export default store;