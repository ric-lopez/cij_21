import {
  EMAIL_REGISTER_FAIL,
  EMAIL_REGISTER_REQUEST,
  EMAIL_REGISTER_SUCCESS,
  EMAIL_REGISTER_FINISH,
} from "./constants/newsletterConstants";

export const emailRegisterReducer = (state = {}, action) => {
  switch (action.type) {
    case EMAIL_REGISTER_REQUEST:
      return { loading: true };
    case EMAIL_REGISTER_SUCCESS:
      return { loading: false, emailInfo: action.payload, succes: true };
    case EMAIL_REGISTER_FAIL:
      return { loading: false, error: action.payload, succes: false };
    case EMAIL_REGISTER_FINISH:
      return { loading: false, succes: false };
    default:
      return state;
  }
};
