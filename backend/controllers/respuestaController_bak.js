import asyncHandler from "express-async-handler";
import mysql from 'mysql';

//@description     Auth the user
//@route           POST /api/users/login
//@access          Public
const getRespuestaCV = asyncHandler(async (req, res) => {
    try {
      const connection = mysql.createConnection({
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
      const { idDistrito } = req.body;
      // datos para los filtro de abajo
      const { idSexo } = req.body;
      const { edad } = req.body;
      const { grupoVulnerable } = req.body;
      const { centroVotacion } = req.body;

      const preg_array = idPregunta.split("_");
      let grupo_pregunta = preg_array[2];
      let tipo_boleta = '';
      //let query = `SELECT respuesta.respuesta, count(*) FROM votante, respuesta WHERE votante.id = respuesta.id_votante AND id_pregunta = "${idPregunta}" `;
      let query = ``;
      if(rangoEdad === "3-a-5"){
        query += `SELECT respuesta_b1.respuesta, count(*) FROM votante_b1, respuesta_b1 WHERE votante_b1.id = respuesta_b1.id_votante AND id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b1';
      }
      if(rangoEdad === "6-a-9"){
        query += `SELECT respuesta_b2.respuesta, count(*) FROM votante_b2, respuesta_b2 WHERE votante_b2.id = respuesta_b2.id_votante AND id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b2';
      }
      if(rangoEdad === "10-a-13"){
        query += `SELECT respuesta_b3_${grupo_pregunta}.respuesta, count(*) FROM votante_b3, respuesta_b3_${grupo_pregunta} WHERE votante_b3.id = respuesta_b3_${grupo_pregunta}.id_votante AND id_pregunta = "${idPregunta}" `;
        tipo_boleta = 'b3';
      }
      if(rangoEdad === "14-a-17"){
        query += `SELECT respuesta_b4_${grupo_pregunta}.respuesta, count(*) FROM votante_b4, respuesta_b4_${grupo_pregunta} WHERE votante_b4.id = respuesta_b4_${grupo_pregunta}.id_votante AND id_pregunta = "${idPregunta}" `;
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
        if(idSexo === 'otro'){
            query_filter += ` AND sexo = "Sin respuesta"`;    
        }
        isFilter = true;
      }
      if (edad) {
        query_filter += ` AND edad = ${edad}`;
        isFilter = true;
      }
      if (grupoVulnerable !== '') {
        if(grupoVulnerable === 'migrante'){
            query_filter += ` AND migrante = "Si"`;
        }
        if(grupoVulnerable === 'afrodescendiente'){
            query_filter += ` AND afrodesc = "Si"`;
        }
        if(grupoVulnerable === 'indigena'){
            query_filter += ` AND indigena = "Si"`;
        }
        if(grupoVulnerable === 'calle'){
            query_filter += ` AND cond_habitacion = "En la calle"`;
        }
        if(grupoVulnerable === 'albergue'){
            query_filter += ` AND cond_habitacion = "En una institución o albergue"`;
        }
        isFilter = true;
      }
      if (centroVotacion) {
        query_filter += ` AND id_casilla = ${centroVotacion}`;
        isFilter = true;
      }

      if(isFilter === true){
        query = query_filter;
      }

      if(rangoEdad === "3-a-5"){
        query += ` GROUP BY respuesta_b1.respuesta;`;  
      }
      if(rangoEdad === "6-a-9"){
        query += ` GROUP BY respuesta_b2.respuesta;`;  
      }
      if(rangoEdad === "10-a-13"){
        query += ` GROUP BY respuesta_b3_${grupo_pregunta}.respuesta;`;  
      }
      if(rangoEdad === "14-a-17"){
        query += ` GROUP BY respuesta_b4_${grupo_pregunta}.respuesta;`;  
      }
      console.log(query);
    
      connection.query(query, function(err, rows, fields) {
      //connection.query(`SELECT respuesta.respuesta, count(*) FROM votante, respuesta WHERE votante.id = respuesta.id_votante AND clave_pregunta = "${idPregunta}" GROUP BY respuesta.respuesta;`, function(err, rows, fields) {
        if (err) {
          connection.end();
          console.log(err);
        }else{
            console.log(query);
            console.log(rows);
            const list_respuestas = [];
            let i = 1;
            for(let row of rows){
                list_respuestas.push({
                    id_respuesta: i,
                    respuesta: row['respuesta'],
                    score: row['count(*)']
                });
                i += 1;
            }
            if(idEstado && idDistrito && idMunicipio){
                const query_1 = `SELECT DISTINCT id_casilla, nombre_casilla FROM votante_${tipo_boleta} WHERE id_estado = ${idEstado} AND distrito = ${idDistrito} AND id_municipio = ${idMunicipio};`;
                connection.query(query_1, function(error, result, fields) {
                if (error) {
                    connection.end();
                    console.log(error);
                }else{
                    console.log(query_1);
                    res.json({
                    respuestas: list_respuestas,
                    centros: result
                    });  
                }
                });
            }else{
                res.json({
                    respuestas: list_respuestas,
                });
            }
        }
      });
    } catch (error) {
      //connection.end();
      res.status(500).json({
        result: error,
      });
    }
  });


  export { getRespuestaCV };
