import asyncHandler from "express-async-handler";
import mysql from 'mysql';
//import User from "../models/userModel.js";
import generateToken from "../config/auth.js";
import bcrypt from "bcryptjs";

//@description     Auth the user
//@route           POST /api/users/login
//@access          Public
const authUser = asyncHandler(async (req, res) => {
  try {
    const connection = mysql.createConnection({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });
    //console.log(req.body);
    const { username } = req.body;
    const { password } = req.body;

    connection.query(`SELECT * FROM user WHERE user_name = ${connection.escape(username)};`, function(err, rows, fields) {
      if (err) {
        connection.end();
        console.log(err);
      }else{
        //console.log(rows[0]);
        if (rows[0]) {
          const match = bcrypt.compareSync(password, rows[0].password);
          if(rows[0].user_name == username && match){
            const user = rows[0];
            connection.end();
            res.json({
              id: user.id,
              entidad: user.entidad,
              clave_entidad: user.clave_entidad,
              distrito: user.distrito,
              ip: user.ip,
              email: user.email,
              grado: user.grado,
              nombre: user.nombre,
              primerApellido: user.primer_apellido,
              segundoApellido: user.segundo_apellido,
              //telefono: user.telefono,
              telefono_lada: user.telefono_lada,
              telefono_num: user.telefono_num,
              telefono_ext: user.telefono_ext,
              prioridad: user.prioridad,
              pic: user.pic,
              token: generateToken(user.id),
            });
          }else{
            connection.end();
            res.status(401);
            res.send("Invalid User name or Password");
            console.log("Invalid User name or Password");
          }
        }else{
          connection.end();
          res.status(401);
          res.send("Invalid User name or Password");
          console.log("Invalid User name or Password");
        }
      }
    });
  } catch (error) {
    connection.end();
    res.status(500).json({
      result: error,
    });
  }
});


// @desc    GET user profile
// @route   GET /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  try {
    const connection = mysql.createConnection({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });
    console.log(req.body);
    const { id } = req.body;
    connection.query(`SELECT * FROM user WHERE id = '${connection.escape(id)}';`, function(err, rows, fields) {
      if (err) {
        connection.end();
        console.log(err);
      }else{
        if (rows[0]){
          const user = rows[0];
          console.log(user);
          const entidad  = req.body.entidad || user.entidad;
          const clave_entidad = req.body.clave_entidad || user.clave_entidad;
          const distrito = req.body.distrito || user.distrito;
          const ip = req.body.ip || user.ip;
          const email = req.body.email || user.email;
          const grado = req.body.grado || user.grado;
          const nombre = req.body.nombre || user.nombre;
          const primerApellido = req.body.primerApellido || user.primer_apellido;
          const segundoApellido = req.body.segundoApellido || user.segundo_apellido;
          //const telefono = req.body.telefono || telefono;
          const telefono_lada = req.body.telefono_lada || user.telefono_lada;
          const telefono_num = req.body.telefono_num || user.telefono_num;
          const telefono_ext = req.body.telefono_ext || user.telefono_ext;
          const prioridad = user.prioridad;

          //const update_query =`UPDATE user SET grado='${connection.escape(grado)}', nombre='${connection.escape(nombre)}', primer_apellido='${connection.escape(primerApellido)}', segundo_apellido='${connection.escape(segundoApellido)}', telefono_lada='${connection.escape(telefono_lada)}', telefono_num='${connection.escape(telefono_num)}', telefono_ext='${connection.escape(telefono_ext)}'  WHERE id = '${connection.escape(id)}';`; 
          const update_query =`UPDATE user SET ip=${connection.escape(ip)}, email=${connection.escape(email)}, grado=${connection.escape(grado)}, nombre=${connection.escape(nombre)}, primer_apellido=${connection.escape(primerApellido)}, segundo_apellido=${connection.escape(segundoApellido)}, telefono_lada=${connection.escape(telefono_lada)}, telefono_num=${connection.escape(telefono_num)}, telefono_ext=${connection.escape(telefono_ext)}  WHERE id = ${connection.escape(id)};`; 
          console.log(update_query);
          connection.query(update_query, function(err, rowsInsert, fields){
            console.log(rowsInsert);
            if(rowsInsert){
              connection.end();
              res.json({
                id: id,
                entidad: entidad,
                clave_entidad: clave_entidad,
                distrito: distrito,
                ip: ip,
                email: email,
                grado: grado,
                nombre: nombre,
                primerApellido: primerApellido,
                segundoApellido: segundoApellido,
                telefono_lada: telefono_lada,
                telefono_num: telefono_num,
                telefono_ext: telefono_ext,
                prioridad: prioridad,
                //pic: user.pic,
                token: generateToken(id),
              });
            }
          });
        }else{
          connection.end();
          res.status(404);
          console.log("User Not Found");
          res.send("User Not Found");
        }
      }
    });
  } catch (error) {
    connection.end();
    res.status(500).json({
      result: error,
    });
  }
});

//@description     Register new user
//@route           POST /api/users/
//@access          Public
const registerUser = asyncHandler(async (req, res) => {
  try {
    //console.log(req.body);
    const { entidad, ip, email, grado, nombre, primerApellido, segundoApellido, password, prioridad, pic } = req.body;
    connection.query(`SELECT * FROM user WHERE id = '${connection.escape(id)}';`, function(err, rows, fields) {
      if (err) {
        connection.end();
        console.log(err);
      }else{
        if (rows[0]){
          const user = rows[0];
          console.log(user);
          const entidad  = req.body.entidad;
          const ip = req.body.ip;
          const email = req.body.email;
          const grado = req.body.grado;
          const nombre = req.body.nombre;
          const primerApellido = req.body.primerApellido;
          const segundoApellido = req.body.segundoApellido;
          const telefono_lada = req.body.telefono_lada;
          const telefono_num = req.body.telefono_num;
          const telefono_ext = req.body.telefono_ext;
          const prioridad = user.prioridad;

          connection.query(`INSERT INTO user
                          (entidad, ip, email, grado, nombre, primer_apellido, segundo_apellido, telefono_lada, telefono_num, telefono_ext)
                          VALUES ('${connection.escape(entidad)}', '${connection.escape(ip)}', '${connection.escape(email)}', '${connection.escape(grado)}', '${connection.escape(nombre)}', '${connection.escape(primerApellido)}', '${connection.escape(segundoApellido)}', '${connection.escape(telefono_lada)}', '${connection.escape(telefono_num)}', '${connection.escape(telefono_ext)}');`,
                          function(err, rowsInsert, fields){
            console.log(rowsInsert);
            if(rowsInsert){
              connection.end();
              res.json({
                id: id,
                entidad: entidad,
                ip: ip,
                email: email,
                grado: grado,
                nombre: nombre,
                primerApellido: primerApellido,
                segundoApellido: segundoApellido,
                //telefono: telefono,
                telefono_lada: telefono_lada,
                telefono_num: telefono_num,
                telefono_ext: telefono_ext,
                prioridad: prioridad,
                //pic: user.pic,
                token: generateToken(id),
              });
            }
          });
        }else{
          connection.end();
          res.status(404);
          console.log("User Not Created");
          res.send("User Not Created");
        }
      }
    });
  } catch (error) {
    connection.end();
    res.status(500).json({
      result: error,
    });
  }
});

export { authUser, updateUserProfile, registerUser };
