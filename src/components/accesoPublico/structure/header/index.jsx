import React, { useEffect, useState } from 'react'
import './header.css'
import { PersonCircle } from 'react-bootstrap-icons'
import { Container, Nav, Navbar, NavDropdown } from 'react-bootstrap'
import { Link, useLocation } from 'react-router-dom'
import Popup from '../popup'
import Login from '../../pages/login'
import AnalisisModalContent from './analisisModal/analisisModalContent'

const headerLinks = [
  {
    route: '/',
    text: 'Inicio',
  },
  {
    route: '/analisis',
    text: 'Análisis',
  },
  {
    isDropDown: true,
    text: 'Resultados',
    items: [
      {
        route: '/temas',
        text: 'Por tema',
      },
      {
        route: '/mapa',
        text: 'Por estado',
      },
      {
        route: '/edades',
        text: 'Por edad',
      },
    ],
  },
  {
    route: '/urnirecrea',
    text: 'Urnirecrea',
  },
  {
    route: '/glosario',
    text: 'Glosario',
  },
  {
    route: '/descargable',
    text: 'Descargables',
  },
  {
    route: '/informacion',
    text: 'Información',
  },
  {
    route: '/equipo',
    text: 'Equipo',
  },
];

const Header = () => {
  const [showAccessModal, setShowAccessModal] = useState(false);
  const [showFloatingUrnita, setFloatingUrnita] = useState(false);
  const [showAnalisisModal, setShowAnalisisModal] = useState(false);
  const [currentSelected, setCurrentSelected] = useState(0);
  const route = useLocation().pathname;
  const handleSelect = (eventKey) => {
    setCurrentSelected(eventKey);
  }
  useEffect(() => {
    let indexString;
    let index = headerLinks.findIndex(element => element.route === route);
    if (index < 0) {
      index = headerLinks.findIndex(element => element.isDropDown);
      const secondIndex = headerLinks[index].items.findIndex(element => element.route === route);
      indexString = `${index+1}.${secondIndex+1}`
    } else {
      index+=1;
      indexString = index.toString();
    }
    setCurrentSelected(indexString);
    if (route === '/analisis') {
      setFloatingUrnita(false);
    } else if ( !showAnalisisModal) {
      setFloatingUrnita(true);
    }
  },[route])

  // useEffect(() => {
  //   if( !localStorage.getItem('ingreso') ){
  //     setShowAnalisisModal(true);
  //     localStorage.setItem('ingreso',1);
  //   } else {
  //     setShowAnalisisModal(false);
  //   }
  // }, []);
  return ( 
    <div>
      <Navbar className='fixed-top border-bottom navbar-ine' collapseOnSelect expand='lg' >
        <Container fluid>
          <div className='logos'>
            <Navbar.Brand as={Link} to ='/'>
              <img
                src={'/logo192.png'}
                className='logo-header d-inline-block align-top'
                loading='lazy'
              />
            </Navbar.Brand>
            <a href='https://www.ine.mx/resultados-de-la-consulta-infantil-y-juvenil-2021/' target='_blank' rel="noopener noreferrer">
              <img
                src={'/assets/images/logos/logoINEblanco.png'}
                className='ine-header d-inline-block align-top'
                loading='lazy'
              />
            </a>
          </div>
          <Navbar.Toggle aria-controls="navbarScroll" className='navbar-dark'/>
          <Navbar.Collapse id="navbarScroll">
              <Nav
                className="nav-header me-auto my-2 my-lg-0"
                navbarScroll
              >
              </Nav>
              <Nav activeKey={currentSelected} onSelect={handleSelect}>
                {
                  headerLinks.map((element, index) => {
                    const indexKey = index+1;
                    if (element.isDropDown) {
                      return (
                        <NavDropdown className='px-2' align='end' key={`${indexKey}`} active={indexKey === parseInt(currentSelected)} title={element.text} id="nav-dropdown">
                          {
                            element.items.map((item, indexItem) => {
                              const itemKey = indexItem+1;
                              return (
                                <React.Fragment key={`${indexKey}.${itemKey}`}>
                                  {
                                    item.dividerBefore && (
                                      <NavDropdown.Divider />
                                    )
                                  }
                                  <NavDropdown.Item active={`${indexKey}.${itemKey}` === currentSelected} eventKey={`${indexKey}.${itemKey}`} as={Link} to ={item.route}>{item.text}</NavDropdown.Item>
                                </React.Fragment>
                              )
                            })
                          }
                        </NavDropdown>
                      )
                    } else {
                      return (
                        <Nav.Link key={`${indexKey}`} eventKey={`${indexKey}`} as={Link} to ={element.route}>{element.text}</Nav.Link>
                      )
                    }
                  })
                }
                <Nav.Link as={Link} to ='#' onClick={()=>{setShowAccessModal(true)}}>
                  <PersonCircle fontSize={25} />
                </Nav.Link>
              </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Popup
        show={showAccessModal}
        handleClose={()=>setShowAccessModal(false)}
        title='Acceso restringido'
      >
        <Login />
      </Popup>
      {
        showFloatingUrnita && (
          <React.Fragment>
            <div className="analisis-link">
              <a href='#' onClick={()=>{setShowAnalisisModal(true)}}>
                <div className='analisis-row'>
                  <img
                    className='analisis-img'
                    src="assets/images/urnita/transformaciones/globo_dialogo_analisis.png"
                  />
                </div>
              </a>
            </div>
            <Popup
              show={showAnalisisModal}
              handleClose={()=>setShowAnalisisModal(false)}
              title='Módulo de Análisis'
              verticalAlign
            >
              <AnalisisModalContent setShowAnalisisModal={setShowAnalisisModal} />
            </Popup>
          </React.Fragment>
        )
      }
      
    </div>
  );
}

export default Header;