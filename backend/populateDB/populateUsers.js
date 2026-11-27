import User from "../models/userModel.js";
import connectDB from "../config/db.js";
import { disconnectDB } from "../config/db.js";
import users from "./usuarios.json" assert {type: "json"};
import fs from "fs";

function generateP() {
  var pass = '';
  var mayuscula = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var minuscula = 'abcdefghijklmnopqrstuvwxyz';
  var numeros = '0123456789';
  var raros = '@#$';

  for (let i = 0; i < 3; i++) {
    var char = Math.floor(Math.random() * mayuscula.length);
    pass += mayuscula.charAt(char);
  }
  for (let i = 0; i < 3; i++) {
    var char = Math.floor(Math.random() * minuscula.length);
    pass += minuscula.charAt(char);
  }
  for (let i = 0; i < 2; i++) {
    var char = Math.floor(Math.random() * numeros.length);
    pass += numeros.charAt(char);
  } 
  var char = Math.floor(Math.random() * raros.length);
  pass += raros.charAt(char);
   
  let passArray = Array.from(pass);
  let index = passArray.length,  randomIndex;
  while (index != 0) {

    randomIndex = Math.floor(Math.random() * index);
    index--;
    var aux = passArray[index];
    passArray[index] = passArray[randomIndex];
    passArray[randomIndex] = aux;
  }

  pass = passArray.join('');
  return pass;
}

connectDB();
let newUser = {};
var users_saved = [];

for (let index in users){
  var userPass = generateP();
  newUser = {
    "grado": users[index].grado,
    "nombre": users[index].nombre,
    "primerApellido": users[index].primerApellido,
    "segundoApellido": users[index].segundoApellido,
    "email": users[index].email,
    "password": userPass,
    "ip": users[index].ip,
    "entidad": users[index].entidad,
    "telefono": {"lada": users[index].lada, "numero": users[index].telefono, "extension": users[index].extension},
    "pic": users[index].pic
  }
  
  const users_admin = ["usuario-ine@ine.mx", "voto-informado@ine.mx", "isael191@gmail.com", "riclopez@ciencias.unam.mx"];
  if(users_admin.includes(newUser.email)){
    var prioridad = "admin";
    if(newUser.email === "usuario-ine@ine.mx"){
      prioridad = "ine"
    }
    newUser = {
      "grado": users[index].grado,
      "nombre": users[index].nombre,
      "primerApellido": users[index].primerApellido,
      "segundoApellido": users[index].segundoApellido,
      "email": users[index].email,
      "password": userPass,
      "prioridad": prioridad,
      "ip": users[index].ip,
      "entidad": users[index].entidad,
      "telefono": {"lada": users[index].lada, "numero": users[index].telefono, "extension": users[index].extension},
      "pic": users[index].pic 
    }
  }

  const userExists = await User.findOne({"email": users[index].email});
  if (userExists) {
    userExists;
    console.log("usuario NO creado");
    console.log("usuario con email: "+ userExists.email +" ya existente")
    console.log('-------------------');
  }else{
    const user = await User.create(newUser);
    if(user){
      console.log("usuario creado");
      console.log(user.nombre, user.primerApellido, user.segundoApellido);
      console.log(user.email, user.password);
      console.log('-------------------');
      users_saved.push({"email": user.email, "password": newUser.password})
    }else{
      console.log("usuario con email: "+ newUser.email +"no creado")
      console.log('-------------------');
    }
  }
}

const users_to_save = JSON.stringify(users_saved, null, 4);
fs.writeFile("usuarios_guardados.json", users_to_save, function(err) {
  if(err) {
    console.log(err);
  } else {
    console.log("JSON creado en usuarios_guardados.json");
  }
}); 

console.log(users_to_save);

disconnectDB();