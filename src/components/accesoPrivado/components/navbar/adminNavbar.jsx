import React from 'react'
//import { useLocation } from "react-router-dom";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { logoutAction } from '../../../../actions/userActions';
import { useNavigate } from 'react-router-dom'
import { useDispatch  } from 'react-redux';
import { ChevronDoubleRight } from 'react-bootstrap-icons'


const AdminNavbar = () => {
  
  const navigate = useNavigate();
  const dispatch = useDispatch(); 
  //const location = useLocation();
  const mobileSidebarToggle = (e) => {
    e.preventDefault();
    document.documentElement.classList.toggle("nav-open");
    var node = document.createElement("div");
    node.id = "bodyClick";
    node.onclick = function () {
      this.parentElement.removeChild(this);
      document.documentElement.classList.toggle("nav-open");
    };
    document.body.appendChild(node);
  };

  return (
    <Navbar bg="light" expand="lg">
      <Container fluid>
        <div className="d-flex justify-content-center align-items-center ml-2 ml-lg-0">
          <Button
            variant="light"
            className="d-lg-none d-flex justify-content-center align-items-center rounded-circle p-2 btn-lg"
            onClick={mobileSidebarToggle}
          >
            <ChevronDoubleRight />
          </Button>
        </div>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="mr-2">
          <span className="navbar-toggler-bar burger-lines"></span>
          <span className="navbar-toggler-bar burger-lines"></span>
          <span className="navbar-toggler-bar burger-lines"></span>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav" className='justify-content-end'>
          
          <Nav className="ml-auto" navbar>
            <Nav.Item className='px-2'>
              <Nav.Link
                className="m-0"
                href="/admin/user"
                onClick={
                  (e) => {
                    e.preventDefault();
                    navigate("/admin/user");
                }}
              >
                <span className="no-icon"><font color="black">Mi cuenta</font></span>
              </Nav.Link>
            </Nav.Item>
             <Nav.Item className='px-2'>
              <Nav.Link
                className="m-0"
                onClick={
                  ()=>{
                    dispatch(logoutAction());
                    navigate("/");}}
              >
                <span className="no-icon"><font color="black">Cerrar sesión</font></span>
              </Nav.Link>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default AdminNavbar
