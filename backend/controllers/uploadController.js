import multer from "multer";
import asyncHandler from "express-async-handler";
import path from "path";
import fs from "fs";
import mysql from 'mysql';

/**** 
 * Carga de archivos 
*/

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
		//const extension = file.mimetype.split('/')[1];
		callback(null, `${file.originalname}`);
	}
})

const isImage = (req, file, callback) => {
	if (file.mimetype.startsWith('image')){
		callback(null, true);
	}else{
		callback(new Error('Only image is allowed'));
	}
}

const uploadDest = multer({
	storage: multerConfig,
	fileFilter: isImage,
});

const uploadImage = uploadDest.single('imagen');

const upload = asyncHandler(async(req, res) => {
	try {
		const __dirname = path.resolve();
		console.log(req.file);
		const dir = req.body.id;
		const fileName = req.file.filename;
		const extension = req.file.mimetype.split('/')[1];
		
		const localPath = 'upload/users/'+dir;
		const folderName = __dirname+'/'+localPath;
		const folderTmp = __dirname + '/upload/tmp';
		createPath(localPath);
		try {
			if (!fs.existsSync(folderName)) {
				fs.mkdirSync(folderName);
			}
			fs.rename( folderTmp + '/' + fileName, __dirname + '/'+ localPath + `/img-perfil-${req.body.id}.${extension}`, function (err) {
				if (err) {
					return console.error(err);
				}
			});

		} catch (err) {
			console.error(err);
		}

		const connection = mysql.createConnection({
			host     : process.env.DDBB_HOST,
			user     : process.env.DDBB_USER,
			password : process.env.DDBB_PASSWORD,
			database : process.env.DDBB_DATABASE,
			});
		const query = `SELECT * FROM user WHERE id = ${dir}`;
		connection.query(query, function(err, rows, fields){
			if(err){
                connection.end();
				console.log(err);
				res.status(400);
				res.send("User not found");
			}else{
				const pathUserImg = '/upload/users/' + dir + `/img-perfil-${req.body.id}.${extension}`;
				const user = rows[0];
				user.pic = pathUserImg;
				const query_insert = `UPDATE user SET pic = '${pathUserImg}' WHERE id = ${dir}`;
				connection.query(query_insert, function(err, rows, fields){
					if(err){
                        connection.end();
						console.log(err);
						res.status(400);
						res.send("User not updated ");
					}else{
                        connection.end();
						console.log(user);
						res.json({
							id: user.id,
							entidad: user.entidad,
							clave_entidad: user.clave_entidad,
							ip: user.ip,
							email: user.email,
							grado: user.grado,
							nombre: user.nombre,
							primerApellido: user.primer_apellido,
							segundoApellido: user.segundo_apellido,
							lada: user.telefono_lada.lada,
							numero: user.telefono_num.numero,
							extension: user.telefono_ext.extension,
							pic: pathUserImg,
							//token: generateToken(updatedUser._id),
						});
					}
				});
			}
		});
	} catch (error) {
        connection.end();
		res.status(500).json({
			result: error,
		});
	}
});

const getImage = asyncHandler(async(req, res, next) => {
	try {
		console.log(req.params);
		//const user = await User.findById(req.params.id);
		const connection = mysql.createConnection({
			host     : process.env.DDBB_HOST,
			user     : process.env.DDBB_USER,
			password : process.env.DDBB_PASSWORD,
			database : process.env.DDBB_DATABASE,
			});
		const id = parseInt(req.params.id);
		const query = `SELECT * FROM user WHERE id = ${id}`;
		connection.query(query, function(err, rows, fields){
			if(err){
                connection.end();
				console.log("Image Not Found");
				res.status(404);
				res.send(("Image Not Found"));
			}else{
				const user = rows[0];
				const extension = user.pic.split(".")[1];
				const __dirname = path.resolve();
				console.log(path.join(__dirname)+"/upload");
				const user_dir = req.params.id;
				var options = {
					root: path.join(__dirname) + "/upload/users/" + user_dir+"/",
				}

				var fileName = "img-perfil-"+ user_dir + "." + extension;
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
			}
		});
  } catch (error) {
    connection.end();
    res.status(500).json({
      result: error,
    });
  }
	/*
	if (user) {
		const extension = user.pic.split(".")[1];
		const __dirname = path.resolve();
		console.log(path.join(__dirname)+"/upload");
		const user_dir = req.params.id;
		var options = {
			root: path.join(__dirname) + "/upload/users/" + user_dir+"/",
			//root: path.join(__dirname) + "/upload/",
		}

		var fileName = "img-perfil-"+ user_dir + "." + extension;
		res.sendFile(fileName, options, function (err) {
			if (err) {
				next(err);
			}else{
				console.log("Sent: ", fileName);
				next();
			}
		})
	}else{
		res.status(404);
		throw new Error("Image Not Found");
	}
	*/
});

export { upload, uploadImage, getImage };