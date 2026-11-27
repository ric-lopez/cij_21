import React from 'react'
import { useRef } from 'react';
import { Outlet } from "react-router-dom";
import AdminNavbar from "../components/navbar/adminNavbar";
import Sidebar from "../components/sidebar/sidebar";
import sidebarImage from "../assets/img/urnita-derecha.png";
import { dashboardIneRoutes, dashboardRoutes } from '../routes';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import {useSelector } from "react-redux";
import "../assets/css/animate.min.css";
import "../assets/scss/light-bootstrap-dashboard-react.scss";
import "../assets/css/demo.css";

const AdminLayout = () => {

  const userLogin = useSelector((state) => state.userLogin);
  const [userInfo, setUserInfo]  = useState(userLogin.userInfo);
  const navigate = useNavigate();

  const mainPanel = useRef(null);
  
  useEffect(() => {
    if (!userInfo || userInfo === null){
      navigate("/login");
      setUserInfo({});
    }else{
      navigate("/admin");
    }
  }, [userInfo]);

  return (
    <div>
      <div className="wrapper">
        <Sidebar color="black" image={sidebarImage} routes={userInfo.prioridad === 'ine' ? dashboardIneRoutes : dashboardRoutes}/>
        <div className="main-panel" ref={mainPanel}>
          <AdminNavbar />
          <div className="content">
            <Outlet>
            </Outlet>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
