import React from 'react'
import { useLocation, NavLink } from "react-router-dom";
import { Nav } from "react-bootstrap";
import { useSelector } from 'react-redux';


const Sidebar = ({ color, image, routes }) => {
  const location = useLocation();
  const { userInfo } = useSelector((state) => state.userLogin);
  const titulo = 'Consulta Infantil y Juvenil';

  const activeRoute = (routeName) => {
    return location.pathname.indexOf(routeName) > -1 ? "active" : "";
  };
  
  return (
  <div className="sidebar" data-image={image} data-color={color}>
    <div
      className="sidebar-background"
      style={{
        backgroundImage: "url(" + image + ")",
      }}
    />
    <div className="sidebar-wrapper">
      <div className="logo d-flex align-items-center justify-content-start">
        <a
          href=""
          className="simple-text logo-mini mx-1"
        >
          <div className="logo-img">
            <img
              src={"/logo192.png"}
              alt="..."
            />
          </div>
        </a>
        <a className="simple-text" href="">
          {titulo}
        </a>
      </div>
      <Nav>
        {routes.map((prop, key) => {
          if (!prop.redirect)
            return (
              <li
              className={
                prop.upgrade
                  ? "active active-pro"
                  : activeRoute(prop.layout + prop.path)
              }
              key={key}
              >
                {
                  (prop.name === 'Cédulas' && userInfo.prioridad === 'distrito' ?
                  null
                  :
                <NavLink
                  to={prop.layout + prop.path}
                  className="nav-link"
                >
                  <p className='w-100 justify-content-sm-center'>
                    <i className={prop.icon} />
                  </p>
                  <p>{prop.name}</p>
                </NavLink>
                  )
                }
              </li>
            );
          return null;
        })}
      </Nav>
    </div>
  </div>
  )
}

export default Sidebar
