import React from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import {useSelector } from "react-redux";
import { logoutAction } from '../../actions/userActions';
import { useDispatch  } from "react-redux";

const index = () => {
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;
  const navigate = useNavigate();
  const dispatch = useDispatch(); 

  useEffect(() => {
    if (userInfo){
      console.log(userInfo)
      navigate("/principal");
    }else{
      navigate("/login");
    }
  }, [userInfo]);
  return (
    <div>
      <h1>Principal</h1>
      <Button 
      onClick={
        ()=>{
          dispatch(logoutAction());
          navigate("/login");
          }}>Cerrar Sesion</Button>
    </div>
  )
}

export default index
