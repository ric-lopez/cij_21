import React, { useEffect, useState } from 'react';
import { Alert } from "react-bootstrap";

const index = ({ variant = "info", children, onClose=null }) => {
    const [ show, setShow ] = useState(true);
    const closeHandler = (event) => {
      if (typeof onClose === 'function'){
        onClose(event);
      }
      setShow(false);
    };
    useEffect(() => {
      setTimeout(() => {
        if (show) {
          setShow(false);
        }
      }, 5000);
    },[]);
    return (
      <Alert show={show} variant={variant} style={{ fontSize: 20 }}  dismissible onClose={closeHandler}>
        <strong>{children}</strong>
      </Alert>
      
    )
}
export default index
