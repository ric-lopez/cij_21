import asyncHandler from "express-async-handler";
import path from "path";

const getDocumentation = asyncHandler(async(req, res, next) => {
	console.log(req.params);
  try {
    const __dirname = path.resolve();  
		//const formato = req.params.formato;
    const formato = "documentacion";
    const localPath = 'upload/documentacion'

    console.log(__dirname+'/'+localPath+'/'+formato+'.zip');
    res.download(__dirname+'/'+localPath+'/'+formato+'.zip', function(err) {
      if(err) {
        console.log(err);
        res.status(400);
        res.send("Archivo no encontrado");
      }
    });
  } catch (error) {
    res.status(500).json({
      result: error,
    });
  }
});

export { getDocumentation };