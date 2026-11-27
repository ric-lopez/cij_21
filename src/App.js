import './App.css';
import Main from './components/accesoPublico/main'
import React from 'react';
import Inicio from './components/accesoPublico/pages/inicio';
import Informacion from './components/accesoPublico/pages/informacion';
import Temas from './components/accesoPublico/pages/temas';
import Edades from './components/accesoPublico/pages/edades';
import Mapa from './components/accesoPublico/pages/mapa';
import Analisis from './components/accesoPublico/pages/analisis';
import Glosario from './components/accesoPublico/pages/glosario';
import Descargable from './components/accesoPublico/pages/descargable';
import Equipo from './components/accesoPublico/pages/equipo';
import Login from './components/accesoPublico/pages/login';
import Urnirecrea from './components/accesoPublico/pages/urnirecrea';

import AdminLayout from './components/accesoPrivado/layouts/adminLayout';
import CreacionAccion from './components/accesoPrivado/views/creacionAccion';
import UserProfile from './components/accesoPrivado/views/perfilUsuario';
import Principal from './components/accesoPrivado/views/main';
import Cedula from './components/accesoPrivado/views/cedulas/cedula';
import Documentacion from './components/accesoPrivado/views/documentacionMigracion';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';


function App() {
  return (
    <div className="App">      
      <BrowserRouter>
          <Routes>
              <Route path='/' element={ <Main /> }>
                  <Route index element={ <Inicio /> } />
                  <Route path='informacion' element={ <Informacion /> } />
                  <Route path='temas' element={ <Temas /> } />
                  <Route path='mapa' element={ <Mapa /> } />
                  <Route path='edades' element={ <Edades /> } />
                  <Route path='analisis' element={ <Analisis /> } />
                  <Route path='glosario' element={ <Glosario /> } />
                  <Route path='descargable' element={ <Descargable /> } />
                  <Route path='equipo' element={ <Equipo /> } />
                  <Route path='urnirecrea' element={ <Urnirecrea /> } />
                  <Route path='login' element={ <Login /> } />
              </Route>
              <Route path="/admin/" element={ <AdminLayout />} >
                <Route index element={< Principal />}/>
                <Route path='user' element={<UserProfile />} />
                <Route path='creacion' element={<CreacionAccion />} />
                <Route path='cedula' element={<Cedula />} />
                <Route path='documentacion' element={<Documentacion />} />
                <Route path="*" element={<Navigate replace to="/admin" />} />
              </Route>
              <Route path='*' element={ <Navigate replace to="/"/> }/>
          </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
