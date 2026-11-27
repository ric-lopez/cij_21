import asyncHandler from "express-async-handler";
//import Accion from "../models/accionModel.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import mysql from 'mysql';

/****
 *  * Carga de archivos
 * */
function createPath(mypath){
  try{
    const __dirname = path.resolve();
    const folders = mypath.split('/');
    var complete_path = '';
    for (let folder of folders){
      complete_path += '/'+folder;
      if (!fs.existsSync(__dirname+complete_path)) {
        fs.mkdirSync(__dirname+complete_path);
      }
    }
    return true
  }catch(error){
    console.log("Error al subir los archivos");
    console.log(error);
    return false;
  }
}

const multerConfig = multer.diskStorage({
  destination: (req, file, callback) => {
      const upload_path = 'upload/tmp';
      createPath(upload_path);
      callback(null, upload_path);
  },
  filename: (req, file, callback) => {
      callback(null, `${file.originalname}`);
  }
})

const uploadDest = multer({
  storage: multerConfig,
  limits: { fieldSize: 500 * 1024 * 1024 },
});

const uploadFile = uploadDest.single('archivos');
const uploadMultiFiles = uploadDest.array('archivos');


/********************
* Registra una sola acción
*/
const registerAccion = asyncHandler(async (req, res) => {
  console.log(req.body);
  console.log(req.files);
  const { idUsuario, formato } = req.body;
 
  const pool = mysql.createPool({
    host     : process.env.DDBB_HOST,
    user     : process.env.DDBB_USER,
    password : process.env.DDBB_PASSWORD,
    database : process.env.DDBB_DATABASE,
  });

  pool.getConnection(function(err, connection) {
  const query_accion = `INSERT INTO accion (id_usuario, formato) VALUES (${connection.escape(idUsuario)}, ${connection.escape(formato)}) ;`
  connection.query(query_accion,function(err, result, fields){
    if (err) {
      connection.release();
      console.log(err);
      res.status(400);
      res.send("Accion not created");
    }else{
      console.log(result);
      if(result){
        const newId = result.insertId;
        const entries = Object.entries(req.body);
        let query_campo = ``;
        for(let campo of entries){
          if(campo[1] === 'null' || campo[0] === 'idUsuario' || campo[0] === 'formato' || campo[0] == 'compromisos' || campo[0] === 'instituciones_participantes' || campo[0] === 'evidenciaDocumento' || campo[0] === 'evidencias'){
            continue;
          }else{
            query_campo = `INSERT INTO campo_accion (id_accion, campo, valor) VALUES (${connection.escape(newId)}, ${connection.escape(campo[0])}, ${connection.escape(campo[1])});`
            console.log(query_campo);
            connection.query(query_campo, function(err, rows, fields){
              if(err){
                //connection.release();
                console.error("Accion not saved");
                res.status(400);
              }
            });
          }
        }

        const id_accion = newId;
        let is_inserted = true;
        /* mover archivo a carpeta de usuario */
        const __dirname = path.resolve();
        const dir = idUsuario;
        const localPath = 'upload/users/'+dir+'/accions/'+id_accion;
        const folderAccion = __dirname+'/'+localPath;
        const folderTmp = __dirname + '/upload/tmp';
        createPath(localPath);
        for (let file of req.files){
          const fileName = file.filename;
          try {
              fs.rename(folderTmp+'/'+fileName, folderAccion+'/'+id_accion+'-'+fileName, function (err) {
                  if (err) {
                      return console.error(err);
                  }
              });
              const path = `${localPath}/${id_accion}-${fileName}`;
              const query_pathfile = `INSERT INTO evidencia (id_accion, ruta) VALUES (${connection.escape(id_accion)}, ${connection.escape(path)});`;
              console.log("query_pathfile:",query_pathfile);
              connection.query(query_pathfile, function(err, rows, fields){
                  if(err){
                    //connection.release();
                    console.error("Evidencia not saved");
                    res.status(400);
                  }
              });
          } catch (err) {
              console.error(err);
          }
        }
        const {instituciones_participantes} = req.body;
        if (instituciones_participantes){
          //const instituciones = instituciones_participantes;
          const instituciones = JSON.parse(instituciones_participantes[0]);
          for (var i = 0; i < instituciones.length; i++) {
            console.log(instituciones[i]);
            //let institucion = JSON.parse(instituciones[i]);
            const query_institucion = `INSERT INTO institucion (id_accion, nombre_institucion, ambito_competencia, ambito_competencia_otro) VALUES (${connection.escape(id_accion)}, ${connection.escape(instituciones[i].nombre_institucion)}, ${connection.escape(instituciones[i].ambito_competencia)}, ${connection.escape(instituciones[i].ambito_competencia_otro)});`
            console.log(query_institucion);
            connection.query(query_institucion, function(err, rows, fields){
              if(err){
                //connection.release();
                is_inserted = false;
                console.error(err);
              }
            });
          }
          console.log(is_inserted);
        }

        const {compromisos} = req.body;
        if (compromisos){
          const list_comp = JSON.parse(compromisos[0]);
          for (var i = 0; i < list_comp.length; i++) {
            console.log(list_comp[i]);
            //let compromiso = JSON.parse(compromisos[i]);
            const query_compromiso = `INSERT INTO compromisos (id_accion, ambito_competencia_compromiso, cargo_funcionario, descripcion, nombre_accion, nombre_funcionario, nombre_institucion_compromiso, plazo_accion, poblacion, poblacion_otro, tema, tema_otro) VALUES (${connection.escape(id_accion)}, ${connection.escape(list_comp[i].ambito_competencia_compromiso)}, ${connection.escape(list_comp[i].cargo_funcionario)}, ${connection.escape(list_comp[i].descripcion)}, ${connection.escape(list_comp[i].nombre_accion)}, ${connection.escape(list_comp[i].nombre_funcionario)}, ${connection.escape(list_comp[i].nombre_institucion_compromiso)}, ${connection.escape(list_comp[i].plazo_accion)}, ${connection.escape(list_comp[i].poblacion)}, ${connection.escape(list_comp[i].poblacion_otro)}, ${connection.escape(list_comp[i].tema)}, ${connection.escape(list_comp[i].tema_otro)});`
            console.log(query_compromiso);
            connection.query(query_compromiso, function(err, rows, fields){
              if(err){
                //connection.release();
                is_inserted = false
                console.error(err);
              }
            });
          }
          console.log(is_inserted);
        }

        if (is_inserted){
          connection.release();
          res.status(201).json({
            id: idUsuario,
            formato: formato
          });
        }else{
          connection.release();
          console.log("Accion not create");
          res.status(400);
          res.send("Particpante not created");
        }
      }else{
        //connection.release();
        console.log(err);
      }
    }
  });

  });
 
});

/********************
* Registra multiples acciones provenientes de un excel ya trabajado
*/
const bulkUpdate = asyncHandler(async (req, res) => {
  console.log(req.body.id, req.body.tipo, req.body.acciones);
  console.log(req.files);
  //const { id: idUsuario, tipo: formato, acciones } = req.body;
  const idUsuario = req.body.id;
  const formato = req.body.tipo;
  const acciones = JSON.parse(req.body.acciones);

  const pool = mysql.createPool({
    host     : process.env.DDBB_HOST,
    user     : process.env.DDBB_USER,
    password : process.env.DDBB_PASSWORD,
    database : process.env.DDBB_DATABASE,
  });

  pool.getConnection(function(err, connection) {
    const deleteLastAcciones = () => {
      return new Promise((resolve, reject) => {
        const query_delete = `DELETE FROM accion WHERE formato = ${connection.escape(formato)};`;
        connection.query(query_delete,function(err, result, fields){
          if (err) {
            reject(err);
          }else{
            resolve(true);
          }
        });
      })
    }
    const insertNewAccion = (accion) => {
      return new Promise((resolve, reject) => {
        const entries = Object.entries(accion);
        const entryEntidad = entries.find(entry => entry[0] === 'entidad');
        const id_entidad = Number.parseInt(entryEntidad[1]);
        const query_user = `SELECT id FROM user WHERE clave_entidad = ${connection.escape(id_entidad)} AND distrito = "00";`
        connection.query(query_user,function(err, result, fields){
          if (err) {
            reject(err);
          }else{
            if(result === []){
              reject(result);
            }
            console.log("algun error", result, query_user, entryEntidad, entries);
            const id_usuario = result[0].id;
            const query_accion = `INSERT INTO accion (id_usuario, formato) VALUES (${connection.escape(id_usuario)}, ${connection.escape(formato)}) ;`
            connection.query(query_accion,function(err, result, fields){
              if (err) {
                reject(err);
              }else{
                console.log(result);
                if(result){
                  const newId = result.insertId;
                  let query_campo = '';
                  for(let campo of entries){
                    query_campo = `INSERT INTO campo_accion (id_accion, campo, valor) VALUES (${connection.escape(newId)}, ${connection.escape(campo[0])}, ${connection.escape(campo[1])});`
                    console.log(query_campo);
                    connection.query(query_campo, function(err, rows, fields){
                      if(err){
                        reject(err);
                      }
                    });
                  }
                  resolve(true);
                }
              }
            });
          }
        });
      })
    }

    try {
      let counter = 0;
      deleteLastAcciones().catch((error) => {
        throw error;
      });
      const promiseEntries = [];
      acciones.forEach(async (accion) => {
        let promEntrie = insertNewAccion(accion).then(() => {
          counter += 1;
        }).catch((error) => {
          throw error;
        });
        promiseEntries.push(promEntrie);
      });
      /* mover archivo a carpeta de bases */
      const __dirname = path.resolve();
      const localPath = 'upload/bases'
      const folderBases = __dirname+'/'+localPath;
      const folderTmp = __dirname + '/upload/tmp';
      createPath(localPath);
      const fileName = req.files[0].filename;
      const extension = fileName.split('.').pop();
      try {
        fs.rename(folderTmp+'/'+fileName, folderBases+'/'+formato+'.'+extension, function (err) {
            if (err) {
                return console.error(err);
            }
        });
      } catch (err) {
          console.error(err);
      }
      //// Espera hasta que termine de insertar todo, hasta que se resulvan todos los promise
      Promise.all(promiseEntries)
        .then(() => {
          connection.release();
          res.status(201).json({
            id: idUsuario,
            formato: formato,
            total: counter
          });
        });
    } catch (e) {
      connection.release();
      console.log(err);
      res.status(400);
      res.send("Acciones not created");
    }
  }); 
});

const ordenaAcciones = (acciones) => {

  acciones.sort((a, b) => {
      let fa = a.formato;
      let fb = b.formato;
      if (fa < fb) {
          return -1;
      }
      if (fa > fb) {
          return 1;
      }
      return 0;
  });
}

const getAccions = asyncHandler(async (req, res) => {
  console.log(req.body);
  try {
    const { id } = req.body;
    console.log(id);
    const pool = mysql.createPool({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });

    pool.getConnection(function(err, connection) {
      const query_listaAccions = `SELECT * FROM accion WHERE id_usuario = ${connection.escape(id)}`;
      connection.query(query_listaAccions, function(err, rows, fields){
        if (err){
          connection.release();
          console.log(err);
          res.status(400);
          res.send("Accion not found");
        }else{
          if (rows.length === 0){
            connection.release();
            res.status(201).json({
              result: [],
            });
          }
          let accions = [];
          const accions_length = rows.length;
          for(let index = 0; index < accions_length; index++){
            const accion = rows[index];
            const query = `SELECT * FROM campo_accion WHERE id_accion = ${connection.escape(accion.id_accion)};`;
            connection.query(query, function(err, rows, fields){
              if(err){
                connection.release();
                console.log(err);
              }else{
                const currentAccion = {}
                const campos = rows;
                for(let index_campo = 0; index_campo < campos.length; index_campo++){
                  const campo = campos[index_campo];
                  currentAccion[campo.campo] = campo.valor.toString();
                }
                const query_evidencia = `SELECT * FROM evidencia WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                connection.query(query_evidencia, function(err, result, fields){
                  if(err){
                    connection.release();
                    console.log(err);
                  }else{
                    const evidencias = result;
                    const namesResp = currentAccion['namesRespuestas'];
                    let list_evid_resp = [];
                    let list_evidencias = [];
                    if(namesResp){
                      const evidencias_resp = JSON.parse(namesResp);
                      const names_evidencias = [];
                      evidencias_resp.forEach(evid => {
                        names_evidencias.push(evid.name);
                      });
                      evidencias.forEach(evidencia => {
                        const ruta = evidencia.ruta;
                        const nameFile = ruta.split('/').at(-1);
                        const id_nombre = nameFile.split('-')[0];
                        const realName = nameFile.replace(id_nombre+'-', '');
                        if( names_evidencias.includes(realName)){
                          list_evid_resp.push(evidencia);
                        }else{
                          list_evidencias.push(evidencia);
                        }
                      })
                    }else{
                      list_evidencias = evidencias;
                    }

                    let list_instituciones = undefined;
                    let list_compromisos = undefined;
                    const query_instituciones = `SELECT * FROM institucion WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                    connection.query(query_instituciones, function(err, instituciones, fields){
                      if(err){
                        connection.release();
                        console.log(err);
                      }else{
                        if (instituciones.length > 0) {
                          list_instituciones = instituciones;
                        }
                        const query_compromisos = `SELECT * FROM compromisos WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                        connection.query(query_compromisos, function(err, compromisos, fields){
                          if(err){
                            connection.release();
                            console.log(err);
                          }else{
                            if (compromisos.length > 0) {
                              list_compromisos = compromisos;
                            }
                            if (list_instituciones) {
                              currentAccion['instituciones_participantes'] = list_instituciones;
                            }
                            if (list_compromisos) {
                              currentAccion['compromisos'] = list_compromisos;
                            }

                            if(accion.formato === 'CUMPLIMIENTO'){
                              const query_compromiso_cumplimiento = `SELECT * FROM compromisos WHERE id_compromiso = ${connection.escape(currentAccion?.compromiso)};`;
                              connection.query(query_compromiso_cumplimiento, function(err, compromiso, fields){
                                if(err){
                                  connection.release();
                                  console.log(err);
                                }else{
                                  if(compromiso.length > 0){
                                    currentAccion['compromiso'] = compromiso[0];
                                    accions.push({
                                      ...currentAccion,
                                      id: accion.id_accion.toString(),
                                      idUsuario: accion.id_usuario.toString(),
                                      formato: accion.formato,
                                      evidencias: list_evidencias,
                                      evidenciasRespuestas: list_evid_resp,
                                    });
                                    //if(index === accions_length-1){
                                    if(accions.length === accions_length){
                                      connection.release();
                                      ordenaAcciones(accions);
                                      res.status(201).json({
                                        result: accions,
                                      });
                                    }
                                  }else{
                                    accions.push({
                                      ...currentAccion,
                                      id: accion.id_accion.toString(),
                                      idUsuario: accion.id_usuario.toString(),
                                      formato: accion.formato,
                                      evidencias: list_evidencias,
                                      evidenciasRespuestas: list_evid_resp,
                                    });
                                    if(index === accions_length-1){
                                    //if(index === accions_length){
                                      connection.release();
                                      ordenaAcciones(accions);
                                      res.status(201).json({
                                        result: accions,
                                      });
                                    }

                                  }
                                }
                              })
                            } else {
                              accions.push({
                                ...currentAccion,
                                id: accion.id_accion.toString(),
                                idUsuario: accion.id_usuario.toString(),
                                formato: accion.formato,
                                evidencias: list_evidencias,
                                evidenciasRespuestas: list_evid_resp,
                              });
                              //if(index === accions_length-1){
                              if(accions.length === accions_length){
                                connection.release();
                                ordenaAcciones(accions);
                                res.status(201).json({
                                  result: accions,
                                });
                              }
                            }
                          }
                        });
                      }
                    });
                  }
                });
              }
            });
          }
        }
      });
    });
  } catch (error) {
    connection.release();
    res.status(500).json({
      result: error,
    });
  }
});

const updateAccion = asyncHandler(async (req, res) => {
  try {
    //const { idUsuario, id, formato, lugar, fecha, hora, convocante, evento, entregado, objetivo, participantes, compromisos, seguimiento, evidenciaYoutube, evidencias } = req.body;
    const { idUsuario, id } = req.body;
    console.log(req.body);

    const pool = mysql.createPool({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });

    pool.getConnection(function(err, connection) {
    /* Elimina las instituciones */
      const query_get_ids_inst = `SELECT id_institucion FROM institucion WHERE id_accion = ${connection.escape(id)};`;
      connection.query(query_get_ids_inst, function(err, rows, fields){
        if(err){
          connection.release();
          console.log("Instituciones not found");
          console.log(err);
          res.status(400);
          res.send("Instituciones not found");
        }else{

          const {instituciones_participantes} = req.body;
          if (instituciones_participantes){
            const instituciones = JSON.parse(instituciones_participantes[0]);
            const id_instituciones = [];
            console.log('---------------');
            for (var i = 0; i < instituciones.length; i++) {
              console.log(instituciones[i]);
              //let institucion = JSON.parse(instituciones[i]);
              if(instituciones[i].id_institucion){
                id_instituciones.push(instituciones[i].id_institucion);
              }
            }
            console.log('---------------');
            for(let x of rows){
              console.log(id_instituciones, x.id_institucion);
              console.log(!(id_instituciones.includes(x.id_institucion)));
              if(!(id_instituciones.includes(x.id_institucion))){
                connection.query(`DELETE FROM institucion WHERE id_institucion = ${connection.escape(x.id_institucion)};`, function(err, rows, fields){
                  if(err){
                    connection.release();
                    console.log("Institucion not deleted");
                    console.log(err);
                    res.status(400);
                    res.send("Institucion not deleted");
                  }
                });
              }
            }
          }
        }
      });
      /* Elimina y actualiza los compromisos */
      const query_get_ids_comp = `SELECT id_compromiso FROM compromisos WHERE id_accion = ${connection.escape(id)};`;
      connection.query(query_get_ids_comp, function(err, rows, fields){
        if(err){
          connection.release();
          console.log("Compromiso not found");
          console.log(err);
          res.status(400);
          res.send("Compromiso not found");
        }else{
          const {compromisos} = req.body;
          if (compromisos){
            const list_comp = JSON.parse(compromisos[0]);
            const id_compromisos = [];
            console.log('---------------');
            for (var i = 0; i < list_comp.length; i++) {
              console.log(list_comp[i]);
              if(list_comp[i].id_compromiso){
                id_compromisos.push(list_comp[i].id_compromiso);
              }
            }
            console.log('---------------');
            for(let x of rows){
              console.log(id_compromisos, x.id_compromiso);
              console.log(!(id_compromisos.includes(x.id_compromiso)));
              if(!(id_compromisos.includes(x.id_compromiso))){
                connection.query(`DELETE FROM compromisos WHERE id_compromiso = ${connection.escape(x.id_compromiso)};`, function(err, rows, fields){
                  if(err){
                    connection.release();
                    console.log("Compromiso not deleted");
                    console.log(err);
                    res.status(400);
                    res.send("Compromiso not deleted");
                  }
                });
              } else {
                const currentCompromiso = list_comp.find(compromiso => compromiso.id_compromiso === x.id_compromiso);
                console.log(currentCompromiso);
                if (currentCompromiso.updating) {
                  const query_update_c = `UPDATE compromisos SET 
                    ambito_competencia_compromiso = ${connection.escape(currentCompromiso.ambito_competencia_compromiso)},
                    cargo_funcionario = ${connection.escape(currentCompromiso.cargo_funcionario)},
                    descripcion = ${connection.escape(currentCompromiso.descripcion)},
                    nombre_accion = ${connection.escape(currentCompromiso.nombre_accion)},
                    nombre_funcionario = ${connection.escape(currentCompromiso.nombre_funcionario)},
                    nombre_institucion_compromiso = ${connection.escape(currentCompromiso.nombre_institucion_compromiso)},
                    plazo_accion = ${connection.escape(currentCompromiso.plazo_accion)},
                    poblacion = ${connection.escape(currentCompromiso.poblacion)},
                    poblacion_otro = ${connection.escape(currentCompromiso.poblacion_otro)},
                    tema = ${connection.escape(currentCompromiso.tema)},
                    tema_otro = ${connection.escape(currentCompromiso.tema_otro)} 
                    WHERE id_compromiso = ${connection.escape(x.id_compromiso)};`;
                  console.log(query_update_c);
                  connection.query(query_update_c, function(err, rows, fields){
                    if(err){
                      connection.release();
                      console.log("Compromiso not updated");
                      console.log(err);
                      res.status(400);
                      res.send("Compromiso not updated");
                    }
                  });
                }
              }
            }
          }
        }
      });
      /* Elimina campos dinamicos */
      const query_get_campos = `SELECT * FROM campo_accion where id_accion = ${connection.escape(id)};`;
      connection.query(query_get_campos, function(error, rows, fields){
        let dinamicos = [];
        const campKeys = Object.keys(req.body);
        //console.log(campKeys);
        for(let row of rows){
          if(!campKeys.includes(row.campo)){
            connection.query(`DELETE FROM campo_accion WHERE id = ${connection.escape(row.id)};`, function(err, rows, fields){
              if(err){
                connection.release();
                console.log("Campo dinamico not deleted");
                console.log(err);
                res.status(400);
                res.send("Campo dinamico not deleted");
              }
            });
            console.log('delete', row.campo);
          }  
        }
      })

      /* Elimina las evidencias */
      const query_get_ids_evidencia = `SELECT id, ruta FROM evidencia WHERE id_accion = ${connection.escape(id)};`;
      connection.query(query_get_ids_evidencia, function(err, rows, fields){
        if(err){
          connection.release();
          console.log("Evidencia not found");
          console.log(err);
          res.status(400);
          res.send("Evidencia not found");
        }else{
          const {evidencias} = req.body;
          const id_evidencias = [];
          if(evidencias){
            const list_evid = JSON.parse(evidencias[0]); 
            for (var i = 0; i < list_evid.length; i++) {
              //console.log(list_evid[i]);
              if(list_evid[i].id){
                id_evidencias.push(list_evid[i].id);
              }
            }
          }
          const {evidencias_resp} = req.body;
          if(evidencias_resp){
            const list_evid_resp = JSON.parse(evidencias_resp);
            for (var i = 0; i < list_evid_resp.length; i++) {
              console.log(list_evid_resp[i]);
              if(list_evid_resp[i].id){
                id_evidencias.push(list_evid_resp[i].id);
              }
            }
          }

          for(let x of rows){
            console.log(x);
            console.log(id_evidencias, x.id);
            console.log(!(id_evidencias.includes(x.id)));
            if(!(id_evidencias.includes(x.id))){
              console.log(`DELETE FROM evidencia WHERE id = ${connection.escape(x.id)};`);
              connection.query(`DELETE FROM evidencia WHERE id = ${connection.escape(x.id)};`, function(err, rows, fields){
                if(err){
                  connection.release();
                  console.log("Evidencia not deleted");
                  console.log(err);
                  res.status(400);
                  res.send("Evidencia not deleted");
                }
              });
              const __dirname = path.resolve();
              try {
                console.log(__dirname+"/"+x.ruta);
                fs.unlinkSync(__dirname+"/"+x.ruta);
              } catch(err) {
                console.error(err)

              }
            }
          }
        }
      });
      /* Actualiza tabla accion */
      const entries = Object.entries(req.body);
        let query_campo = ``;
        for(let campo of entries){
          if(campo[1] === 'null' || campo[0] === 'id' || campo[0] === 'idUsuario' || campo[0] === 'formato' || campo[0] == 'compromisos' || campo[0] === 'instituciones_participantes' || campo[0] === 'evidenciaDocumento' || campo[0] === 'evidencias'){
            continue;
          }else{
            query_campo = `UPDATE campo_accion SET valor = ${connection.escape(campo[1])} WHERE id_accion = ${connection.escape(id)} AND campo = ${connection.escape(campo[0])};`;
            console.log(query_campo);
            connection.query(query_campo, function(err, rows, fields){
              if(err){
                //connection.release();
                console.error("Accion not saved");
                console.log(err);
                res.status(400);
              }

              let notExistentValue = rows.affectedRows === 0;
              if (notExistentValue && campo !== 'idUsuario') {
                query_campo = `INSERT INTO campo_accion (id_accion, campo, valor) VALUES (${connection.escape(id)}, ${connection.escape(campo[0])}, ${connection.escape(campo[1])});`
                console.log(query_campo);
                connection.query(query_campo, function(err, rows, fields){
                  if(err){
                    //connection.release();
                    console.error("Accion not saved");
                    console.log(err);
                    res.status(400);
                  }
                });
              }
            });
          }
        }
        /* mover archivo a carpeta de usuario y agregar evidencias */
        const __dirname = path.resolve();
        const dir = idUsuario;
        const localPath = 'upload/users/'+dir+'/accions/'+id;
        const folderAccion = __dirname+'/'+localPath;
        const folderTmp = __dirname + '/upload/tmp';
        createPath(localPath);
        for (let file of req.files){
          const fileName = file.filename;
          try {
              fs.rename(folderTmp+'/'+fileName, folderAccion+'/'+id+'-'+fileName, function (err) {
                  if (err) {
                      return console.error(err);
                  }
              });
              const path = `${localPath}/${id}-${fileName}`;
              const query_pathfile = `INSERT INTO evidencia (id_accion, ruta) VALUES (${connection.escape(id)}, ${connection.escape(path)});`;
              console.log("query_pathfile:",query_pathfile);
              connection.query(query_pathfile, function(err, rows, fields){
                  if(err){
                    //connection.release();
                    console.error("Evidencia not saved");
                    res.status(400);
                  }
              });
          } catch (err) {
              console.error(err);
          }
        }
        /* Agrega nuevas instituciones */
        let is_inserted = true;
        const {instituciones_participantes} = req.body;
        if (instituciones_participantes){
          const instituciones = JSON.parse(instituciones_participantes[0]);
          //const id_insttituciones = [];
          for (var i = 0; i < instituciones.length; i++) {
            console.log(instituciones[i]);
            //let institucion = JSON.parse(instituciones[i]);
            if(!instituciones[i].id_institucion){
              const query_insert_p = `INSERT INTO institucion
              (id_accion, nombre_institucion, ambito_competencia, ambito_competencia_otro)
              VALUES (${connection.escape(id)}, ${connection.escape(instituciones[i].nombre_institucion)}, ${connection.escape(instituciones[i].ambito_competencia)}, ${connection.escape(instituciones[i].ambito_competencia_otro)});`;
              connection.query(query_insert_p, function(err, rows, fields){
                if(err){
                  connection.release();
                  is_inserted = false;
                  console.log("Institucion not created");
                  console.log(err);
                  res.status(400);
                  res.send("Institucion not created");
                }
              });
            }
          }
        }

         /* Agrega nuevos compromisos */
         const {compromisos} = req.body;
         if (compromisos){
           const list_comp = JSON.parse(compromisos[0]);
           for (var i = 0; i < list_comp.length; i++) {
             console.log(list_comp[i]);
             if(!list_comp[i].id_compromiso){
              const query_insert_c = `INSERT INTO compromisos
              (id_accion, ambito_competencia_compromiso, cargo_funcionario, descripcion, nombre_accion, nombre_funcionario, nombre_institucion_compromiso, plazo_accion, poblacion, poblacion_otro, tema, tema_otro) VALUES
              (${connection.escape(id)}, ${connection.escape(list_comp[i].ambito_competencia_compromiso)}, ${connection.escape(list_comp[i].cargo_funcionario)}, ${connection.escape(list_comp[i].descripcion)}, ${connection.escape(list_comp[i].nombre_accion)}, ${connection.escape(list_comp[i].nombre_funcionario)}, ${connection.escape(list_comp[i].nombre_institucion_compromiso)}, ${connection.escape(list_comp[i].plazo_accion)}, ${connection.escape(list_comp[i].poblacion)}, ${connection.escape(list_comp[i].poblacion_otro)}, ${connection.escape(list_comp[i].tema)}, ${connection.escape(list_comp[i].tema_otro)});`;

               connection.query(query_insert_c, function(err, rows, fields){
                 if(err){
                   connection.release();
                   is_inserted = false;
                   console.log("Compromiso not created");
                   console.log(err);
                   res.status(400);
                   res.send("Compromiso not created");
                 }
               });
             }
           }
         }

         if (is_inserted){
          connection.release();
          const {formato} = req.body;
          res.status(201).json({
            id: id.toString(),
            formato: formato,
          });
        }else{
          connection.release();
          console.log("Accion not created");
          res.status(400);
          res.send("Accion not created");
        }
    });
  } catch (error) {
    connection.release();
    res.status(500).json({
      result: error,
    });
  }
});

const deleteAccion = asyncHandler(async (req, res) => {
  try {
    const { id } = req.body;

    const pool = mysql.createPool({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });

    pool.getConnection(function(err, connection) {
      const query_delete = `DELETE FROM accion WHERE id_accion = ${connection.escape(id)};`;
      connection.query(query_delete, function(err, rows, fields){
        if(err){
          connection.release();
          console.log("Accion not found");
          console.log(err);
          res.status(400);
          res.send("Accion not found");
        }else{
              const query_delete = `DELETE FROM compromisos WHERE id_accion = ${connection.escape(id)};`;
              connection.query(query_delete, function(err, rows, fields){
                if(err){
                  console.log("Compromisos not found");
                  console.log(err);
                }else{
                  const query_delete = `DELETE FROM institucion WHERE id_accion = ${connection.escape(id)};`;
                  connection.query(query_delete, function(err, rows, fields){
                    if(err){
                      console.log("Institucion not found");
                      console.log(err);
                    }else{
                      connection.release();
                      res.status(201).json({
                        deleted: id
                      });
                    }
                  });
                }
              });
          //   }
          // });
        }
      });
    });
  } catch (error) {
    connection.release();
    res.status(500).json({
      result: error,
    });
  }
});

const getAccionsByEntidad = asyncHandler(async (req, res) => {
  console.log(req.body);
  try {
    //console.log(id);
    const pool = mysql.createPool({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });
    pool.getConnection(function(error, connection){
      const {id, prioridad, clave_entidad} = req.body;
      connection.query(`SELECT * FROM user WHERE id = ${connection.escape(id)};`, function(error, rows, fields){
        if(error){
          connection.release();
          console.log("Accion not found");
          console.log(err);
          res.status(400);
          res.send("Accion not found");
        }else{
          connection.release();
          console.log("Permited user");
        }
      });
      const query_usuarios = `SELECT * FROM user WHERE prioridad = ${connection.escape(prioridad)} AND clave_entidad = ${connection.escape(clave_entidad)};`;
      console.log(query_usuarios);
      connection.query(query_usuarios, function(error, rows1, fields){
        if(error){
          connection.release();
          console.log("Accion not found");
          console.log(err);
          res.status(400);
          res.send("Accion not found");
        }else{
          const users_length = rows1.length;
          console.log(users_length);
          const accions = [];
          let aux = 0;
          for(let user of rows1){
            const id_usuario = user.id;
            const query_accion = `SELECT * FROM accion WHERE id_usuario = ${connection.escape(id_usuario)};`;
            console.log(query_accion);
            connection.query(query_accion, async function(error, rows, fields){
              if(error){
                connection.release();
                console.log("Accion not found");
                console.log(err);
                res.status(400);
                res.send("Accion not found");
              }else{
                const list_accions = [];
                if(user.entidad !== 'no-entidad'){
                  if (rows.length > 0){
                    let current_accions = [];
                    const current_accions_length = rows.length;
                    for(let index = 0; index < current_accions_length; index++){
                      const accion = rows[index];
                      const query = `SELECT * FROM campo_accion WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                      connection.query(query, function(err, rows, fields){
                        if(err){
                          connection.release();
                          console.log(err);
                        }else{
                          const currentAccion = {}
                          const campos = rows;
                          for(let index_campo = 0; index_campo < campos.length; index_campo++){
                            const campo = campos[index_campo];
                            currentAccion[campo.campo] = campo.valor.toString();
                          }
                          const query_evidencia = `SELECT * FROM evidencia WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                          connection.query(query_evidencia, function(err, result, fields){
                            if(err){
                              connection.release();
                              console.log(err);
                            }else{
                              const evidencias = result;
                              const namesResp = currentAccion['namesRespuestas'];
                              let list_evid_resp = [];
                              let list_evidencias = [];
                              if(namesResp){
                                const evidencias_resp = JSON.parse(namesResp);
                                const names_evidencias = [];
                                evidencias_resp.forEach(evid => {
                                  names_evidencias.push(evid.name);
                                });
                                evidencias.forEach(evidencia => {
                                  const ruta = evidencia.ruta;
                                  const nameFile = ruta.split('/').at(-1);
                                  const id_nombre = nameFile.split('-')[0];
                                  const realName = nameFile.replace(id_nombre+'-', '');
                                  console.log(names_evidencias, realName);
                                  if( names_evidencias.includes(realName)){
                                    console.log('agregando evidencia a list_evid_resp');
                                    list_evid_resp.push(evidencia);
                                  }else{
                                    console.log('agregando evidencia a list_evidencias');
                                    list_evidencias.push(evidencia);
                                  }
                                })
                              }else{
                                list_evidencias = evidencias;
                              }

                              
                              let list_instituciones = undefined;
                              let list_compromisos = undefined;
                              const query_instituciones = `SELECT * FROM institucion WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                              connection.query(query_instituciones, function(err, instituciones, fields){
                                if(err){
                                  connection.release();
                                  console.log(err);
                                }else{
                                  if (instituciones.length > 0) {
                                    list_instituciones = instituciones;
                                  }
                                  const query_compromisos = `SELECT * FROM compromisos WHERE id_accion = ${connection.escape(accion.id_accion)};`;
                                  connection.query(query_compromisos, function(err, compromisos, fields){
                                    if(err){
                                      connection.release();
                                      console.log(err);
                                    }else{
                                      if (compromisos.length > 0) {
                                        list_compromisos = compromisos;
                                      }
                                      if (list_instituciones) {
                                        currentAccion['instituciones_participantes'] = list_instituciones;
                                      }
                                      if (list_compromisos) {
                                        currentAccion['compromisos'] = list_compromisos;
                                      }
                                      current_accions.push({
                                        ...currentAccion,
                                        id: accion.id_accion.toString(),
                                        idUsuario: accion.id_usuario.toString(),
                                        formato: accion.formato,
                                        evidencias: list_evidencias,
                                        evidenciasRespuestas: list_evid_resp,
                                      });
                                      if(index === current_accions_length-1){
                                        aux += 1;
                                        const nombre_seccion = user.prioridad === 'distrito' ? `Distrito ${user.distrito}` : user.entidad;
                                        accions.push({seccion: nombre_seccion, vocal: user.user_name, accions: current_accions});

                                        if (aux === users_length) {
                                          res.status(201).json({
                                            result: accions,
                                          });
                                        }
                                      }
                                    }
                                  });
                                }
                              });
                            }
                          });
                        }
                      });
                    }
                  } else {
                    aux += 1;
                  }
                  if (aux === users_length) {
                    res.status(201).json({
                      result: accions,
                    });
                  }
                }
              }
            });
          }
        }
      });
    });
    }catch(error){
      res.status(500).json({
        result: error,
      });
    }
  }
);

const Formatos = {
  DELIBERACION: 'DELIBERACION',
  ENTREGAS: 'ENTREGAS',
  REUNIONES: 'REUNIONES',
  DEVOLUCION: 'DEVOLUCION',
  TALLERES: 'TALLERES',
  AGENDA: 'AGENDA',
  CUMPLIMIENTO: 'CUMPLIMIENTO',
  IDENTIFICACION: 'IDENTIFICACION',
  ENTREGA_AGENDAS: 'ENTREGA_AGENDAS',
  REGISTRO_ACTOS: 'REGISTRO_ACTOS',
  REGISTRO_LIBRO: 'REGISTRO_LIBRO',
}

const getResumenByFormato = asyncHandler(async (req, res) => {
  console.log(req.body);
  try {
    const pool = mysql.createPool({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });
    pool.getConnection(function(error, connection){
      const {id = '', prioridad = '', clave_entidad = '', formato = ''} = req.body;
      if (id === '' || formato === '') {
        connection.release();
        console.log("Error on params", id, formato);
        res.status(400);
        res.send("Error on params");
      } else {
        connection.query(`SELECT * FROM user WHERE id = ${connection.escape(id)};`, function(error, rows, fields){
          if(error){
            connection.release();
            console.log("Accion not found");
            console.log(err);
            res.status(400);
            res.send("Accion not found");
          }else{
            const user = rows[0];
            let local = 0;
            let entidad = null;
            if (user.prioridad === 'distrito') {
              connection.release();
              console.log("Access Denied");
              console.log(err);
              res.status(400);
              res.send("Access Denied");
            } else {
              console.log("Permited User");
              // Si el formato no tiene junta ejecutiva se agrega aca
              if(formato !== Formatos.IDENTIFICACION && formato !== Formatos.REGISTRO_ACTOS && formato !== Formatos.REGISTRO_LIBRO){
                if (user.prioridad === 'local') {
                  local = 1;
                  entidad = user.clave_entidad;
                } else if (user.prioridad === 'admin' || user.prioridad === 'ine') {
                  if (prioridad === '' || clave_entidad === '') {
                    connection.release();
                    console.log("Error on needed params");
                    console.log(err);
                    res.status(400);
                    res.send("Error on needed params");
                  }
                  if (prioridad === 'local') {
                    local = 1;
                    entidad = Number.parseInt(clave_entidad);
                  }
                }
              }
            }
            const query_resumen = `CALL obtenerTotalesDelFormato(${connection.escape(formato)},${local},${entidad});`;
            console.log(query_resumen);
            connection.query(query_resumen, async function(error, renglones, fields){
              if(error){
                connection.release();
                console.log("Totales not found");
                console.log(err);
                res.status(400);
                res.send("Totales not found");
              }else{
                const getCompromisosTotalesStoreProcedure = () => {
                  return new Promise((resolve, reject) => {
                    const query_cumplimientos = `CALL obtenerTotalesDeCompromisos(${local},${entidad});`;
                    //console.log(query_cumplimientos);
                    connection.query(query_cumplimientos, async function(error, resultados, fields){
                      if(error){
                        console.log("Cumplimientos not found");
                        console.log(error);
                        reject(error);
                      }else{
                        resultados=JSON.parse(JSON.stringify(resultados));
                        const array_resultados = [];
                        // array_resultados.fill(0);
                        for(let resultado of resultados[0]){
                          const valor_del_total = resultado.total;
                          const valor_clave_entidad = resultado.clave_entidad;
                          const valor_junta_ejecutiva = resultado.junta_ejecutiva;
                          const valor_entidad = resultado.entidad;
                          array_resultados.push({
                            valor_del_total: valor_del_total,
                            valor_clave_entidad: valor_clave_entidad,
                            valor_junta_ejecutiva: valor_junta_ejecutiva,
                            valor_entidad: valor_entidad,
                          });
                        }
                        resolve(array_resultados);
                      }
                    });
                  })
                }
                let compromisosTotales;
                if (formato === Formatos.CUMPLIMIENTO) {
                  compromisosTotales = await getCompromisosTotalesStoreProcedure();
                  //console.log(compromisosTotales);
                }
                const resultado = [];
                renglones=JSON.parse(JSON.stringify(renglones));
                //console.log('-- renglones ---------------')
                //console.log(renglones[0]);
                let renglones_con_comp = [];
                for(let renglon of renglones[0]){
                  const valor_junta_ejecutiva = renglon.junta_ejecutiva - 1; // Ajuste por opciones en el select de front.
                  let elemento = {
                    idEntidad: renglon.clave_entidad,
                    identificador: local ? (valor_junta_ejecutiva > 0 ? (valor_junta_ejecutiva < 10 ? `0${valor_junta_ejecutiva} JDE` : `${valor_junta_ejecutiva} JDE`) : 'JLE') : renglon.entidad,
                    total: renglon.total,
                  };
                  const getCampoSumaStoreProcedure = (campo, campo_query) => {
                    return new Promise((resolve, reject) => {
                      connection.query(campo_query, function(err, resultados, fields){
                        if(error){
                          connection.release();
                          console.log(`${campo} not found`);
                          console.log(err);
                          reject(err);
                        }else{
                          resultados=JSON.parse(JSON.stringify(resultados));
                          resolve(resultados[0][0].total);
                        }
                      });
                    })
                  }
                  const getCampoStoreProcedure = (campo, campo_query, length) => {
                    return new Promise((resolve, reject) => {
                      connection.query(campo_query, function(err, resultados, fields){
                        if(error){
                          connection.release();
                          console.log(`${campo} not found`);
                          console.log(err);
                          reject(err);
                        }else{
                          resultados=JSON.parse(JSON.stringify(resultados));
                          const array_resultados = new Array(length);
                          array_resultados.fill(0);
                          for(let resultado of resultados[0]){
                            const valor_del_campo = resultado[campo];
                            array_resultados[valor_del_campo] = resultado.total;
                          }
                          resolve(array_resultados)
                        }
                      });
                    })
                  }
                  const getCampoMultipleStoreProcedure = ( campo, campo_query, length) => {
                    return new Promise((resolve, reject) => {
                      connection.query(campo_query, function(err, resultados, fields){
                        if(error){
                          connection.release();
                          console.log("Totales not found");
                          console.log(err);
                          reject(err);
                        }else{
                          resultados=JSON.parse(JSON.stringify(resultados));
                          const array_resultados = new Array(length);
                          array_resultados.fill(0);
                          for(let resultado of resultados[0]){
                            const valor_del_campo = resultado[campo];
                            const array_valores = valor_del_campo.split(';');
                            array_valores.forEach(valor => {
                              array_resultados[valor] += resultado.total;
                            });
                          }
                          resolve(array_resultados)
                        }
                      });
                    })
                  }
                  const campoSumaPromise = (campo) => {
                    const campo_query = `CALL obtenerSumasDelCampo("${campo}","${renglon.formato}",${renglon.clave_entidad},${local},${(local ? renglon.junta_ejecutiva : 0)});`;
                    console.log(campo_query);
                    return getCampoSumaStoreProcedure(campo, campo_query);
                  }
                  const campoPromise = (campo, length) => {
                    const campo_query = `CALL obtenerTotalesDelCampo("${campo}","${renglon.formato}",${renglon.clave_entidad},${local},${(local ? renglon.junta_ejecutiva : 0)});`;
                    console.log(campo_query);
                    return getCampoStoreProcedure(campo, campo_query, length);
                  }
                  const campoMultiplePromise = (campo, length) => {
                    const campo_query = `CALL obtenerTotalesDelCampo("${campo}","${renglon.formato}",${renglon.clave_entidad},${local},${(local ? renglon.junta_ejecutiva : 0)});`;
                    console.log(campo_query);
                    return getCampoMultipleStoreProcedure(campo, campo_query, length);
                  }
                  const campoTablaPromise = (tabla, campo, length) => {
                    const campo_query = `CALL obtenerTotalesDeCampoDeTabla("${tabla}","${campo}","${renglon.formato}",${renglon.clave_entidad},${local},${(local ? renglon.junta_ejecutiva : 0)});`;
                    console.log(campo_query);
                    return getCampoStoreProcedure(campo, campo_query, length);
                  }
                  const campoMultipleValorTablaPromise = (tabla, campo, length) => {
                    const campo_query = `CALL obtenerTotalesDeCampoDeTabla("${tabla}","${campo}","${renglon.formato}",${renglon.clave_entidad},${local},${(local ? renglon.junta_ejecutiva : 0)});`;
                    console.log(campo_query);
                    return getCampoMultipleStoreProcedure(campo, campo_query, length);
                  }
                  const campoAsistenciaPartidos = () => {
                    const campo_partidos = `CALL obtenerTotalesDePartidos(${renglon.clave_entidad},${local},${(local ? renglon.junta_ejecutiva : 0)});`;
                    console.log(campo_partidos);
                    return new Promise((resolve, reject) => {
                      connection.query(campo_partidos, function(err, partidos, fields){
                        if(error){
                          connection.release();
                          console.log("Totales not found");
                          console.log(err);
                          reject(err);
                        }else{
                          const asistencias = {};
                          partidos=JSON.parse(JSON.stringify(partidos));
                          for(let partido of partidos[0]){
                            asistencias[partido.partido] = partido.total;
                          }
                          resolve(asistencias)
                        }
                      });
                    })
                  }
                  try {
                    switch(renglon.formato) {
                      case Formatos.ENTREGAS: {
                        const array_cargos = await campoPromise('cargo_mspen', 7);
                        elemento.cargo_mspen = array_cargos;
                        const array_institucion_entrega = await campoPromise('institucion_entrega', 9);
                        elemento.institucion_entrega = array_institucion_entrega;
                        break;
                      }
                      case Formatos.REUNIONES: {
                        const array_cargos = await campoPromise('cargo_mspen', 7);
                        elemento.cargo_mspen = array_cargos;
                        const partidos = await campoAsistenciaPartidos();
                        elemento.partidos = partidos;
                        break;
                      }
                      case Formatos.DELIBERACION: {
                        const array_cargos = await campoPromise('cargo_mspen', 7);
                        elemento.cargo_mspen = array_cargos;
                        const array_modalidad_mesa = await campoPromise('modalidad_mesa', 3);
                        const array_ambito_competencia = await campoTablaPromise('institucion','ambito_competencia', 8);
                        const array_ambito_competencia_compromiso = await campoTablaPromise('compromisos', 'ambito_competencia_compromiso', 5);
                        const array_tema = await campoMultipleValorTablaPromise('compromisos', 'tema', 4);
                        const array_poblacion = await campoMultipleValorTablaPromise('compromisos', 'poblacion', 33);

                        elemento.modalidad_mesa = array_modalidad_mesa;
                        elemento.instituciones_participantes = {
                          ambito_competencia: array_ambito_competencia
                        };
                        elemento.compromisos = {
                          ambito_competencia_compromiso: array_ambito_competencia_compromiso,
                          tema: array_tema,
                          poblacion: array_poblacion,
                        };
                        break;
                      }
                      case Formatos.DEVOLUCION: {
                        const array_tipo_escuela = await campoPromise('tipo_escuela', 6);
                        elemento.tipo_escuela = array_tipo_escuela;
                        const array_material_didactico = await campoMultiplePromise('material_didactico', 5);
                        elemento.material_didactico = array_material_didactico;
                        break;
                      }
                      case Formatos.TALLERES: {
                        const array_modalidad_taller = await campoPromise('modalidad_taller', 3);
                        elemento.modalidad_taller = array_modalidad_taller;
                        const array_material_didactico = await campoMultiplePromise('material_didactico', 5);
                        elemento.material_didactico = array_material_didactico;
                        break;
                      }
                      case Formatos.AGENDA: {
                        // Solo requiere los totales, sin información extra
                        break;
                      }
                      case Formatos.CUMPLIMIENTO: {
                        if(!local){
                          renglones_con_comp.push(renglon.entidad);
                        }else{
                          renglones_con_comp.push(renglon.junta_ejecutiva);
                        }
                        const array_respuesta_solicitud = await campoPromise('respuesta_solicitud', 2);
                        elemento.respuesta_solicitud = array_respuesta_solicitud;
                        const array_avance = await campoPromise('avance', 5);
                        elemento.avance = array_avance;
                        const compromisos_por_renglon = compromisosTotales.find(renglon => {
                          const identificador = local ? (renglon.valor_junta_ejecutiva-1 > 0 ? (renglon.valor_junta_ejecutiva-1 < 10 ? `0${renglon.valor_junta_ejecutiva-1} JDE` : `${renglon.valor_junta_ejecutiva-1} JDE`) : 'JLE') : renglon.valor_entidad;
                          return elemento.identificador === identificador;
                        });
                        if (compromisos_por_renglon) {
                          const compromisosTotal = compromisos_por_renglon.valor_del_total;
                          elemento.numero_compromisos_registrados = compromisosTotal;
                          if (elemento.numero_compromisos_registrados > 0) {
                            elemento.porcentaje_de_seguimiento = (elemento.total / (elemento.numero_compromisos_registrados * 3)) * 100;
                            elemento.porcentaje_avance = elemento.avance.map(totalRubro => {
                              return (totalRubro / elemento.numero_compromisos_registrados) * 100;
                            });
                          }
                        } else {
                          elemento = null;
                        }
                        break;
                      }
                      case Formatos.IDENTIFICACION: {
                        elemento.numero_acciones_relevantes = await campoSumaPromise('numero_acciones_relevantes');
                        break;
                      }
                      case Formatos.ENTREGA_AGENDAS: {
                        elemento.ambito_competencia = await campoPromise('ambito_competencia', 14);
                      }
                      case Formatos.REGISTRO_ACTOS: {
                        // Solo requiere los totales, sin información extra
                        break;
                      }
                      case Formatos.REGISTRO_LIBRO: {
                        // Solo requiere los totales, sin información extra
                        break;
                      }
                      default:
                        break;
                    }
                    if (renglon.formato === Formatos.DEVOLUCION || renglon.formato === Formatos.TALLERES) {
                      elemento.numero_hombres_14_a_17 = await campoSumaPromise('numero_hombres_14_a_17');
                      elemento.numero_afrodecendientes_3_a_5 = await campoSumaPromise('numero_afrodecendientes_3_a_5');
                      elemento.numero_afrodecendientes_6_a_9 = await campoSumaPromise('numero_afrodecendientes_6_a_9');
                      elemento.numero_afrodecendientes_10_a_13 = await campoSumaPromise('numero_afrodecendientes_10_a_13');
                      elemento.numero_afrodecendientes_14_a_17 = await campoSumaPromise('numero_afrodecendientes_14_a_17');
                      elemento.numero_albergues_3_a_5 = await campoSumaPromise('numero_albergues_3_a_5');
                      elemento.numero_albergues_6_a_9 = await campoSumaPromise('numero_albergues_6_a_9');
                      elemento.numero_albergues_10_a_13 = await campoSumaPromise('numero_albergues_10_a_13');
                      elemento.numero_albergues_14_a_17 = await campoSumaPromise('numero_albergues_14_a_17');
                      elemento.numero_calle_3_a_5 = await campoSumaPromise('numero_calle_3_a_5');
                      elemento.numero_calle_6_a_9 = await campoSumaPromise('numero_calle_6_a_9');
                      elemento.numero_calle_10_a_13 = await campoSumaPromise('numero_calle_10_a_13');
                      elemento.numero_calle_14_a_17 = await campoSumaPromise('numero_calle_14_a_17');
                      elemento.numero_discapacidad_3_a_5 = await campoSumaPromise('numero_discapacidad_3_a_5');
                      elemento.numero_discapacidad_6_a_9 = await campoSumaPromise('numero_discapacidad_6_a_9');
                      elemento.numero_discapacidad_10_a_13 = await campoSumaPromise('numero_discapacidad_10_a_13');
                      elemento.numero_discapacidad_14_a_17 = await campoSumaPromise('numero_discapacidad_14_a_17');
                      elemento.numero_hombres_3_a_5 = await campoSumaPromise('numero_hombres_3_a_5');
                      elemento.numero_hombres_6_a_9 = await campoSumaPromise('numero_hombres_6_a_9');
                      elemento.numero_hombres_10_a_13 = await campoSumaPromise('numero_hombres_10_a_13');
                      elemento.numero_hombres_14_a_17 = await campoSumaPromise('numero_hombres_14_a_17');
                      elemento.numero_indefinido_3_a_5 = await campoSumaPromise('numero_indefinido_3_a_5');
                      elemento.numero_indefinido_6_a_9 = await campoSumaPromise('numero_indefinido_6_a_9');
                      elemento.numero_indefinido_10_a_13 = await campoSumaPromise('numero_indefinido_10_a_13');
                      elemento.numero_indefinido_14_a_17 = await campoSumaPromise('numero_indefinido_14_a_17');
                      elemento.numero_indigenas_3_a_5 = await campoSumaPromise('numero_indigenas_3_a_5');
                      elemento.numero_indigenas_6_a_9 = await campoSumaPromise('numero_indigenas_6_a_9');
                      elemento.numero_indigenas_10_a_13 = await campoSumaPromise('numero_indigenas_10_a_13');
                      elemento.numero_indigenas_14_a_17 = await campoSumaPromise('numero_indigenas_14_a_17');
                      elemento.numero_migrantes_3_a_5 = await campoSumaPromise('numero_migrantes_3_a_5');
                      elemento.numero_migrantes_6_a_9 = await campoSumaPromise('numero_migrantes_6_a_9');
                      elemento.numero_migrantes_10_a_13 = await campoSumaPromise('numero_migrantes_10_a_13');
                      elemento.numero_migrantes_14_a_17 = await campoSumaPromise('numero_migrantes_14_a_17');
                      elemento.numero_mujeres_3_a_5 = await campoSumaPromise('numero_mujeres_3_a_5');
                      elemento.numero_mujeres_6_a_9 = await campoSumaPromise('numero_mujeres_6_a_9');
                      elemento.numero_mujeres_10_a_13 = await campoSumaPromise('numero_mujeres_10_a_13');
                      elemento.numero_mujeres_14_a_17 = await campoSumaPromise('numero_mujeres_14_a_17');
                    }
                    if(elemento){
                      resultado.push(elemento);
                    }
                  } catch (error) {
                    console.log(error);
                    res.status(400);
                    res.send("Data not found");
                  }
                };
                if(formato === 'CUMPLIMIENTO'){
                  compromisosTotales.forEach(element => {
                    if(!renglones_con_comp.includes(element.valor_junta_ejecutiva) && !renglones_con_comp.includes(element.valor_entidad)){
                      let elemento_sin_comp = {
                        idEntidad: element.valor_clave_entidad,
                        identificador: local ? (element.valor_junta_ejecutiva-1 > 0 ? (element.valor_junta_ejecutiva-1 < 10 ? `0${element.valor_junta_ejecutiva-1} JDE` : `${element.valor_junta_ejecutiva-1} JDE`) : 'JLE') : element.valor_entidad,
                        total: 0,
                        respuesta_solicitud : [0,0],
                        avance: [0,0,0,0,0],
                        numero_compromisos_registrados: element.valor_del_total,
                        porcentaje_de_seguimiento: 0,
                        porcentaje_avance: [0,0,0,0,0]
                      };
                      resultado.push(elemento_sin_comp);
                    }
                  })
                }
                if (local) {
                  resultado.sort((a, b) => {
                    return a.identificador.localeCompare(b.identificador);
                  });
                } else {
                  resultado.sort((a, b) => {
                    return a.idEntidad - b.idEntidad;
                  });
                }
                res.status(201).json({
                  result: resultado,
                });
              }
            });
          }
        });
      }
    });
    }catch(error){
      res.status(500).json({
        result: error,
      });
    }
  }
);


const getBases = asyncHandler(async (req, res) => {
  try {
    const { formato } = req.body;

    const pool = mysql.createPool({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });

    pool.getConnection(function(err, connection) {
      const query_get_data = `CALL obtenerBasePorFormato(${connection.escape(formato)});`; 
      connection.query(query_get_data, async function(err, rows, fields){
        if(err){
          connection.release();
          console.log("Bases not found");
          console.log(err);
          res.status(400);
          res.send("Bases not found");
        }else{
          const registros = rows[0];
          const base = [];

          // Solo en caso de registro de libros y registro actos
          const camposAgregados = [];
          const isCampoAgregado = (campo) => {
            return campo.match(/-[0-9]$/g);
          };

          registros.forEach(row => {
            const registro = {
              id_accion: row.id_accion,
              formato: row.formato,
              clave_entidad: row.clave_entidad,
              ruta_evidencias: row.rutas?.split('||'),
            };
            const campos = row.campos.split('||');
            const valores = row.valores.split('|| ');
            for (let i = 0; i < campos.length; i++) {
              const campo = campos[i].trim();
              const valor = valores[i].trim();
              if (formato === Formatos.REGISTRO_ACTOS || formato === Formatos.REGISTRO_LIBRO) {
                if (isCampoAgregado(campo)) {
                  const agregado = campo.split('-');
                  const nombreCampo = agregado[0];
                  const contador = agregado[1];
                  const campoAgregado = camposAgregados.find(elemento => elemento.campo === nombreCampo);
                  if (campoAgregado) {
                    if (campoAgregado.contadorMaximo < contador) {
                      campoAgregado.contadorMaximo = contador;
                    }
                  } else {
                    camposAgregados.push({
                      campo: nombreCampo,
                      contadorMaximo: contador,
                    });
                  }
                }
              }
              registro[campo] = valor;
            }
            base.push(registro);
          });
          // Obtener Instituciones

          const getCompleteData = ( campo_query, length) => {
            return new Promise((resolve, reject) => {
              connection.query(campo_query, function(error, resultados, fields){
                if(error){
                  connection.release();
                  console.log("Totales not found");
                  console.log(error);
                  reject(error);
                }else{
                  resolve(resultados);
                }
              });
            })
          }

          const getInstitucionesData = () => {
            const campo_query = `SELECT * FROM institucion JOIN accion ON institucion.id_accion = accion.id_accion WHERE accion.formato = ${connection.escape(formato)} AND accion.id_usuario < 334;`;
            console.log(campo_query);
            return getCompleteData(campo_query);
          }

          const getCompromisosData = () => {
            const campo_query = `SELECT * FROM compromisos JOIN accion ON compromisos.id_accion = accion.id_accion WHERE accion.formato = ${connection.escape(formato)} AND accion.id_usuario < 334;`;
            console.log(campo_query);
            return getCompleteData(campo_query);
          }

          const getAllCompromisos = () => {
            const campo_query = `SELECT id_compromiso, nombre_accion FROM compromisos;`;
            console.log(campo_query);
            return getCompleteData(campo_query);
          }

          let compromisos, instituciones;
          if (formato === Formatos.DELIBERACION) {
            compromisos = await getCompromisosData();
            instituciones = await getInstitucionesData();
          }
          if (formato === Formatos.CUMPLIMIENTO){
            compromisos = await getAllCompromisos();
          }

          if (formato === Formatos.REGISTRO_ACTOS || formato === Formatos.REGISTRO_LIBRO) {
            base.forEach(registro => {
              camposAgregados.forEach(elemento => {
                console.log(elemento);
                for (let index = 1; index <= elemento.contadorMaximo; index++) {
                  const nombreCampoAgregado = elemento.campo+'-'+index;
                  if (!registro[nombreCampoAgregado]) {
                    registro[nombreCampoAgregado] = '';
                  }
                }
              });
            });
          }

          res.status(201).json({
            result: {
              acciones: base,
              compromisos: compromisos,
              instituciones: instituciones,
            },
          });
        }
      });
    });
  } catch (error) {
    connection.release();
    res.status(500).json({
      result: error,
    });
  }
});

export {
  registerAccion,
  getAccions,
  updateAccion,
  deleteAccion,
  uploadFile,
  uploadMultiFiles,
  //uploadMultiEvidencias,
  getAccionsByEntidad,
  getResumenByFormato,
  bulkUpdate,
  getBases,
};