import asyncHandler from "express-async-handler";
import mysql from 'mysql';


const valid_answer = ['Que tengan las mismas oportunidades de estudiar',
'Eliminar la violencia en contra de las mujeres',
'Que ganen lo mismo en su trabajo',
'Eliminar los estereotipos de género',
'No hacer nada',
'Otra cosa'
];
const valid_ans_escuela = ['Hubiera más becas',
  'Tener mejores instalaciones',
  'Tomaran en cuenta mis emociones',
  'Maestras y maestros aprendieran otras formas de enseñar',
  'Hubiera mejor convivencia',
  'Enseñaran otras cosas, como oficios, artes y tecnología',
  'Tomaran en cuenta mis propuestas y sugerencias',
  'Siguiera igual y sin cambios',
  'Mayor seguridad dentro de la escuela',
  'Otro'
]
const filterBadAnswer = (answers) => {
  let resp_valid = []
  let i = 0;
  for(let answer of answers){
    if(valid_answer.includes(answer['respuesta'])){
      resp_valid.push(answer);
    }
    else{
      if(answer['respuesta'] !== 'NA'){
        i+=1;
      }
    }
  }
  resp_valid.push({
    respuesta: 'Otra cosa',
    'count(nombre_casilla)': i
  })
  return resp_valid;
}

//@description     Auth the user
//@route           POST /api/users/login
//@access          Public
const getRespuestaCV = asyncHandler(async (req, res) => {
    try {
      const pool = mysql.createPool({
        host     : process.env.DDBB_HOST,
        user     : process.env.DDBB_USER,
        password : process.env.DDBB_PASSWORD,
        database : process.env.DDBB_DATABASE,
      });
      console.log(req.body);
      const { rangoEdad } = req.body;
      const { idPregunta } = req.body;
      const { idEstado } = req.body;
      const { idMunicipio } = req.body;
      const { nameMunicipio } = req.body;
      const { idDistrito } = req.body;
      // datos para los filtro de abajo
      const { idSexo } = req.body;
      const { edad } = req.body;
      const { idGrupoDePoblacion } = req.body;
      const { idCasilla } = req.body;

      const preg_array = idPregunta.split("_");
      const grupo_pregunta = preg_array[2];
      let tipo_boleta = '';
      //let query = `SELECT respuesta.respuesta, count(*) FROM votante, respuesta WHERE votante.id = respuesta.id_votante AND id_pregunta = "${idPregunta}" `;
      // mysql> SELECT count(*) FROM votante_b1, respuesta_b1 WHERE votante_b1.id = respuesta_b1.id_votante AND id_pregunta = "B1_1_CP" AND id_estado = 1 AND distrito = 0 AND (id_municipio = 1 OR municipio_vive = "AGUASCALIENTES") group by respuesta_b1.respuesta;

      let query = ``;
      if(rangoEdad === "3-a-5"){
        //query += `SELECT respuesta_b1.respuesta, count(*) FROM votante_b1, respuesta_b1 WHERE votante_b1.id = respuesta_b1.id_votante AND id_pregunta = "${idPregunta}" `;
        query += `SELECT respuesta_b1.respuesta, count(nombre_casilla) FROM votante_b1 INNER JOIN respuesta_b1 ON votante_b1.id = respuesta_b1.id_votante WHERE id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b1';
      }
      if(rangoEdad === "6-a-9"){
        query += `SELECT respuesta_b2_${grupo_pregunta}.respuesta, count(nombre_casilla) FROM votante_b2 INNER JOIN respuesta_b2_${grupo_pregunta} ON votante_b2.id = respuesta_b2_${grupo_pregunta}.id_votante WHERE id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b2';
      }
      if(rangoEdad === "10-a-13"){
        query += `SELECT respuesta_b3_${grupo_pregunta}.respuesta, count(nombre_casilla) FROM votante_b3 INNER JOIN respuesta_b3_${grupo_pregunta} ON votante_b3.id = respuesta_b3_${grupo_pregunta}.id_votante WHERE id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b3';
      }
      if(rangoEdad === "14-a-17"){
        query += `SELECT respuesta_b4_${grupo_pregunta}.respuesta, count(nombre_casilla) FROM votante_b4 INNER JOIN respuesta_b4_${grupo_pregunta} ON votante_b4.id = respuesta_b4_${grupo_pregunta}.id_votante WHERE id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b4';
      }
      
      //let query = `SELECT respuesta.respuesta, count(*) FROM votante, respuesta WHERE votante.id = respuesta.id_votante AND id_pregunta = "${idPregunta}" `;
      //if (idEstado !== '') {
      if (idEstado) {
        query += ` AND id_estado = ${idEstado}`;
      }
      if(idMunicipio){
        query += ` AND id_municipio = ${idMunicipio}`;
      }
      if(idDistrito){
        query += ` AND distrito = ${idDistrito}`;
      }
      
      let query_filter = query;
      let isFilter = false;
      if (idSexo !== '') {
        if(idSexo === 'nina'){
            query_filter += ` AND sexo = "Niña"`;    
        }
        if(idSexo === 'nino'){
            query_filter += ` AND sexo = "Niño"`;    
        }
        if(idSexo === 'no_me_identifico'){
          query_filter += ` AND sexo = "Ninguno"`;    
        }
        if(idSexo === 'otro'){
            query_filter += ` AND sexo = "Sin respuesta"`;    
        }
        isFilter = true;
      }
      if (edad) {
        query_filter += ` AND edad = ${edad}`;
        isFilter = true;
      }
      if (idGrupoDePoblacion) {
        if(idGrupoDePoblacion === 'migrante'){
            query_filter += ` AND migrante = "Si"`;
        }
        if(idGrupoDePoblacion === 'afrodescendiente'){
            query_filter += ` AND afrodesc = "Si"`;
        }
        if(idGrupoDePoblacion === 'indigena'){
            query_filter += ` AND indigena = "Si"`;
        }
        if(idGrupoDePoblacion === 'discapacidad'){
          query_filter += ` AND discapacidad = "Si"`;
        }
        if(idGrupoDePoblacion === 'casa_departamento'){
          query_filter += ` AND cond_habitacion = "En una casa o departamento"`;
        }
        if(idGrupoDePoblacion === 'calle'){
            query_filter += ` AND cond_habitacion = "En la calle"`;
        }
        if(idGrupoDePoblacion === 'albergue'){
            query_filter += ` AND cond_habitacion = "En una institución o albergue"`;
        }
        isFilter = true;
      }
      if (idCasilla) {
        query_filter += ` AND id_casilla = ${idCasilla}`;
        isFilter = true;
      }

      if(isFilter === true){
        query = query_filter;
      }

      if(rangoEdad === "3-a-5"){
        query += ` GROUP BY respuesta_b1.respuesta;`;  
      }
      if(rangoEdad === "6-a-9"){
        query += ` GROUP BY respuesta_b2_${grupo_pregunta}.respuesta;`;  
      }
      if(rangoEdad === "10-a-13"){
        query += ` GROUP BY respuesta_b3_${grupo_pregunta}.respuesta;`;  
      }
      if(rangoEdad === "14-a-17"){
        query += ` GROUP BY respuesta_b4_${grupo_pregunta}.respuesta;`;  
      }
      console.log(query);
      pool.getConnection(function(err, connection) {
      connection.query(query, function(err, rows, fields) {
      //connection.query(`SELECT respuesta.respuesta, count(*) FROM votante, respuesta WHERE votante.id = respuesta.id_votante AND clave_pregunta = "${idPregunta}" GROUP BY respuesta.respuesta;`, function(err, rows, fields) {
        if (err) {
          connection.release();
          console.log(err);
        }else{
            console.log(rows);
            const list_respuestas = [];
            if(idPregunta === "B4_14_DH"){
              const getRespuestas = filterBadAnswer(rows);
              let i = 1;
              for(let row of getRespuestas){
                list_respuestas.push({
                    id_respuesta: i,
                    respuesta: row['respuesta'],
                    score: row['count(nombre_casilla)']
                });
                i += 1;
              }
            }else{
              if(idPregunta === "B3_3_CP"){
                let i = 1;
                for(let row of rows){
                  if(row['respuesta'] !== '1'){
                    list_respuestas.push({
                      id_respuesta: i,
                      respuesta: row['respuesta'],
                      score: row['count(nombre_casilla)']
                    });
                    i += 1;
                  }
                }
              }else{
                if(idPregunta === "B4_12_DH"){
                  let i = 1;
                  for(let row of rows){
                    if(valid_ans_escuela.includes(row['respuesta'])){
                      list_respuestas.push({
                        id_respuesta: i,
                        respuesta: row['respuesta'],
                        score: row['count(nombre_casilla)']
                      });
                      i += 1;
                    }
                  }
                }else{
                  let i = 1;
                  for(let row of rows){
                    list_respuestas.push({
                        id_respuesta: i,
                        respuesta: row['respuesta'],
                        score: row['count(nombre_casilla)']
                    });
                    i += 1;
                  }
                }
              }
            }
            let query_1 = `SELECT DISTINCT id_casilla, nombre_casilla FROM votante_${tipo_boleta}`;
            
              if(idEstado){
                query_1 +=  ` WHERE id_estado = ${idEstado}`;
              }
              if(idDistrito){
                query_1 += ` AND distrito = ${idDistrito}`;
              }  
              if(idMunicipio){
                query_1 += ` AND id_municipio = ${idMunicipio}`;
              }
              query_1 += `;`;
              //if(idEstado && idDistrito && idMunicipio){
                //const query_1 = `SELECT DISTINCT id_casilla, nombre_casilla FROM votante_${tipo_boleta} WHERE id_estado = ${idEstado} AND (distrito = ${idDistrito} OR distrito = 0) AND (id_municipio = ${idMunicipio} OR municipio_vive = "${nameMunicipio}");`;
              connection.query(query_1, function(error, result, fields) {
              if (error) {
                  //connection.release();
                  console.log(error);
              }else{
                if(idMunicipio){
                  console.log(query_1);
                  connection.release();
                  res.json({
                  respuestas: list_respuestas,
                  centros: result,
                  numCasillas: result.length
                  });  
                }else{
                  console.log(query_1);
                  connection.release();
                  res.json({
                  respuestas: list_respuestas,
                  //centros: result,
                  numCasillas: result.length
                  });
                }
              }
              });
            /*
              }else{
                connection.release();
                res.json({
                    respuestas: list_respuestas,
                });
            }
            */
        }
      });
    });
    } catch (error) {
      //connection.end();
      //connection.release();
      res.status(500).json({
        respuestas: [],
      });
    }
  });


  export { getRespuestaCV };
