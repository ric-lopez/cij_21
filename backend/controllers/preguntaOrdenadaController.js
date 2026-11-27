import asyncHandler from "express-async-handler";
import mysql from 'mysql';

const ordenaPreguntas = (preguntas) => {

    preguntas.sort((a, b) => {
        let fa = parseInt(a.orden);
        let fb = parseInt(b.orden);
        if (fa < fb) {
            return -1;
        }
        if (fa > fb) {
            return 1;
        }
        return 0;
    });
    //return preguntas;
}

const getPreguntas = asyncHandler(async(req, res, next) => {
	try {
		//console.log(req.params);
        //console.log(req.query);
		const pool = mysql.createPool({
			host     : process.env.DDBB_HOST,
			user     : process.env.DDBB_USER,
			password : process.env.DDBB_PASSWORD,
			database : process.env.DDBB_DATABASE,
			});
        //const rango = req.params.rango;
        //const rango = req.query.rango;
        const query = 'SELECT * FROM pregunta;';
        pool.getConnection(function(err, connection) {
        connection.query(query, function(err, rows, fields){
            if(err){
                //connection.end();
                connection.release();
                console.log(err);
                console.log("Preguntas not found");
                res.status(404);
                res.send(("Preguntas Not Found"));
            }else{
                const rango1 = [];
                const rango2 = [];
                const rango3 = [];
                const rango4 = [];
                for(let row of rows){
                    //console.log(row);
                    if(row['rango'] === '3-a-5'){
                        rango1.push({
                            pregunta: row['enunciado'],
                            id_pregunta: row['id'],
                            orden: row['orden']
                        });
                    }
                    if(row['rango'] === '6-a-9'){
                        rango2.push({
                            pregunta: row['enunciado'],
                            id_pregunta: row['id'],
                            orden: row['orden']
                        });
                    }
                    if(row['rango'] === '10-a-13'){
                        rango3.push({
                            pregunta: row['enunciado'],
                            id_pregunta: row['id'],
                            orden: row['orden']
                        });
                    }
                    if(row['rango'] === '14-a-17'){
                        rango4.push({
                            pregunta: row['enunciado'],
                            id_pregunta: row['id'],
                            orden: row['orden']
                        });
                    }
                }
                //const list_preguntas = rows;
                console.log(query);
                connection.release();
                ordenaPreguntas(rango1);
                ordenaPreguntas(rango2);
                ordenaPreguntas(rango3);
                ordenaPreguntas(rango4);
                res.json({
                    "3-a-5": rango1,
                    "6-a-9": rango2,
                    "10-a-13": rango3,
                    "14-a-17": rango4
                });
            }
        });
    });
    }catch(error){
        //connection.end();
        console.log("Preguntas no encontradas");
        res.status(500).json({
            result: error,
        });
    }
});

export { getPreguntas };