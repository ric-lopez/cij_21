/*!

=========================================================
* Light Bootstrap Dashboard React - v2.0.0
=========================================================

* Product Page: https://www.creative-tim.com/product/light-bootstrap-dashboard-react
* Copyright 2020 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/light-bootstrap-dashboard-react/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import CreacionAccion from "./views/creacionAccion";
import UserProfile from "./views/perfilUsuario";
import TableList from "./views/main";
import Cedula from "./views/cedulas/cedula";
import Documentacion from "./views/documentacionMigracion";

export const dashboardRoutes = [
  {
    path: "/principal",
    name: "Lista de acciones de socialización",
    icon: "nc-icon nc-notes",
    component: TableList,
    layout: "/admin",
  },
  {
    path: "/creacion",
    name: "Nueva acción de socialización",
    icon: "nc-icon nc-bullet-list-67",
    component: CreacionAccion,
    layout: "/admin",
  },
  {
    path: "/cedula",
    name: "Cédulas",
    icon: "nc-icon nc-cloud-download-93",
    component: Cedula,
    layout: "/admin",
  },
  {
    path: "/user",
    name: "Mi perfil",
    icon: "nc-icon nc-circle-09",
    component: UserProfile,
    layout: "/admin",
  },
];
export const dashboardIneRoutes = [
  {
    path: "/principal",
    name: "Lista de acciones de socialización",
    icon: "nc-icon nc-notes",
    component: TableList,
    layout: "/admin",
  },
  {
    path: "/creacion",
    name: "Nueva acción de socialización",
    icon: "nc-icon nc-bullet-list-67",
    component: CreacionAccion,
    layout: "/admin",
  },
  {
    path: "/cedula",
    name: "Cédulas",
    icon: "nc-icon nc-cloud-download-93",
    component: Cedula,
    layout: "/admin",
  },
  {
    path: "/user",
    name: "Mi perfil",
    icon: "nc-icon nc-circle-09",
    component: UserProfile,
    layout: "/admin",
  },
  {
    path: "/documentacion",
    name: "Entregable",
    icon: "nc-icon nc-attach-87",
    component: Documentacion,
    layout: "/admin",
  },
];