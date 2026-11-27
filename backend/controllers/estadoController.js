import asyncHandler from "express-async-handler";
import mysql from 'mysql';

const getEstados = asyncHandler(async(req, res, next) => {
	try {
		console.log(req.params);
		const pool = mysql.createPool({
			host     : process.env.DDBB_HOST,
			user     : process.env.DDBB_USER,
			password : process.env.DDBB_PASSWORD,
			database : process.env.DDBB_DATABASE,
			});
        const query = `SELECT * FROM estado, municipio_distrito mun WHERE estado.id = mun.id_estado;`;
        pool.getConnection(function(err, connection) {
        connection.query(query, function(err, rows, fields){
			if(err){
                //connection.end();
                connection.release();
                console.log(err);
				console.log("Estados not found");
				res.status(404);
				res.send(("Estados Not Found"));
			}else{
                const list_estados = [];
                let distritos = [];
                let municipios = [];
                let dist_anterior = 1;
                let dist = 1;
                let count = 0;
                for(let i=0; i<rows.length; i++){
                    if(dist === rows[i]['distrito']){
                        municipios.push({
                            nombre_municipio: rows[i]['nombre'],
                            id_municipio: rows[i]['id_municipio']
                        });
                    }else{
                        distritos.push({
                            id_distrito: dist,
                            cabecera: rows[i-1]['cabecera_distrital'],
                            municipios: municipios
                        });
                        dist += 1;
                        municipios = [];
                        municipios.push({
                            nombre_municipio: rows[i]['nombre'],
                            id_municipio: rows[i]['id_municipio']
                        });
                    }
                    if(dist_anterior > rows[i]['distrito']){
                        list_estados.push({
                            id_estado: rows[i-1]['id_estado'],
                            nombre_estado: rows[i-1]['nombre_est'],
                            distritos: distritos
                        });
                        dist = 1;
                        distritos = [];
                    }
                    dist_anterior = rows[i]['distrito'];
                    count += 1;
                }
                distritos.push({
                    id_distrito: dist,
                    cabecera: rows[rows.length-1]['cabecera_distrital'],
                    municipios: municipios
                });
                list_estados.push({
                    id_estado: rows[count-1]['id_estado'],
                    nombre_estado: rows[count-1]['nombre_est'],
                    distritos: distritos
                });

                console.log(query);
                connection.release();
                res.json({
                    estados : list_estados,  
                });
            }
        });
    });
    }catch(error){
        //connection.end();
        console.log("no lista de estados");
        res.status(500).json({
            result: error,
        });
    }
});

export { getEstados };