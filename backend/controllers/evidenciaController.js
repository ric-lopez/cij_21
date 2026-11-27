import asyncHandler from "express-async-handler";
import path from "path";
import mysql from 'mysql';
import AdmZip from "adm-zip";

const getAllEvidencias = asyncHandler(async(req, res, next) => {
	try {
		console.log(req.query);
    const connection = mysql.createConnection({
			host     : process.env.DDBB_HOST,
			user     : process.env.DDBB_USER,
			password : process.env.DDBB_PASSWORD,
			database : process.env.DDBB_DATABASE,
			});
        
		const id_accion = parseInt(req.query.id_accion);
		const query = `SELECT * FROM evidencia WHERE id_accion = ${connection.escape(id_accion)}`;
		connection.query(query, function(err, rows, fields){
			if(err){
        connection.end();
				console.log("Evidencia Not Found");
				res.status(404);
				res.send(("Evidencia Not Found"));
			}else{
        console.log(rows);
        const __dirname = path.resolve();
        if (rows.length === 0){
          connection.end();
          console.log("Accion whitout evidencia");
          res.status(201);
          res.send(("Accion whitout evidencia"));
        }
        if(rows.length === 1){
          const pathSeparated = rows[0].ruta.split("/");
          const nameFile = pathSeparated.pop();
          const pathFile = rows[0].ruta.replace(nameFile, '');
          console.log(pathFile, nameFile);
          
          //descargar archivo
          res.download(__dirname+'/'+rows[0].ruta, function(err) {
            if(err) {
                console.log(err);
                res.status(400);
                res.send("Evidencia not found");
            }
            connection.end();
          });
          /*
          //mostrar archivo en el navegador
          var options = {
            root: __dirname+'/'+pathFile,
          }
  
          var fileName = nameFile;
          res.sendFile(fileName, options, function (err) {
            if (err) {
              connection.end();
              next(err);
            }else{
              connection.end();
              console.log("Sent: ", fileName);
              next();
            }
          })
          */
        }
        if(rows.length >= 2){
          const zip = new AdmZip();
          for (let evidencia of rows){
            zip.addLocalFile(__dirname+'/'+evidencia.ruta);
          }
          connection.end();
          const downloadName = `accion-${id_accion}-evidencia.zip`;
          const data = zip.toBuffer();
          res.set('Content-Type','application/octet-stream');
          res.set('Content-Disposition',`attachment; filename=${downloadName}`);
          res.set('Content-Length',data.length);
          res.send(data);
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

const getEvidencia = asyncHandler(async(req, res, next) => {
	try {
		console.log(req.query);
    const connection = mysql.createConnection({
			host     : process.env.DDBB_HOST,
			user     : process.env.DDBB_USER,
			password : process.env.DDBB_PASSWORD,
			database : process.env.DDBB_DATABASE,
			});
        
    const __dirname = path.resolve();  
		const id_accion = parseInt(req.query.id_accion);
    const name = `%${req.query.name}`;
		const query = `SELECT * FROM evidencia WHERE id_accion = ${connection.escape(id_accion)} AND ruta LIKE ${connection.escape(name)}`;
    connection.query(query, function(err, rows, fields){
      if(err){
        connection.end();
				console.log("Evidencia Not Found");
				res.status(404);
				res.send(("Evidencia Not Found"));
			}else{
        if(rows.length > 0){
          const file = rows[0];
          console.log(__dirname+'/'+file.ruta);
          res.download(__dirname+'/'+file.ruta, function(err) {
            if(err) {
              connection.end();
              console.log(err);
              res.status(400);
              res.send("Evidencia not found");
            }
            connection.end();
          });
        }else{
          connection.end();
          console.log("Evidencia not found");
          res.status(400);
          res.send("Evidencia not found");
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      result: error,
    });
  }
});

export { getEvidencia, getAllEvidencias };