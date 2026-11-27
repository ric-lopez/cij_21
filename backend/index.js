import express from "express";
import colors from 'colors'
import userRoutes from "./routes/userRoutes.js";
import newsletterRoutes from "./routes/newsletterRoutes.js";
import accionRoutes from "./routes/accionRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import analisisRoutes from "./routes/analisisRoutes.js";
import documentationRoutes from "./routes/documentationRoutes.js";
import path from "path";
import cors from "cors";
import bodyParser from "body-parser";

import dotenv  from 'dotenv';
dotenv.config();
const app = express();
app.use(express.json({limit: '500mb'}));
app.use(express.urlencoded({limit: '500mb'}));

const allowedOrigins = ['http://localhost:3000',
                      'http://localhost',
                      'https://consultainfantilyjuvenil.mx',
                      'https://www.consultainfantilyjuvenil.mx'];
app.use(cors({
  origin: function(origin, callback){
    if(!origin) return callback(null, true);
    if(allowedOrigins.indexOf(origin) === -1){
      var msg = 'The CORS policy for this site does not ' +
                'allow access from the specified Origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  }
}));
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

app.use("/consulta/", userRoutes);
app.use("/newsletter/", newsletterRoutes);
app.use("/accion/", accionRoutes);
app.use("/img/", uploadRoutes);
app.use("/analisis/", analisisRoutes);
app.use("/documentation/", documentationRoutes);



const PORT = process.env.PORT || 5000;

app.listen(
  PORT,
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}..`.yellow
      .bold
  )
);