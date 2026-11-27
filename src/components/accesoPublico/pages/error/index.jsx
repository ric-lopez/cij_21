import React from 'react'
import { Alert } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { EMAIL_REGISTER_FINISH } from "../../../../reducers/constants/newsletterConstants";

const index = ({ variant = "info", children }) => {
  const dispatch = useDispatch();
  const handleClose = () => {
    dispatch({ type: EMAIL_REGISTER_FINISH });
  }

  return (
    <Alert
      variant={variant}
      style={{ fontSize: 20 }}
      onClose={handleClose}
      dismissible>
      <strong>{children}</strong>
    </Alert>
  )
}

export default index
