import asyncHandler from "express-async-handler";
import mysql from 'mysql';

//@description     Register new user
//@route           POST /api/users/
//@access          Public
const registerEmail = asyncHandler(async (req, res) => {
  try {
    const connection = mysql.createConnection({
      host     : process.env.DDBB_HOST,
      user     : process.env.DDBB_USER,
      password : process.env.DDBB_PASSWORD,
      database : process.env.DDBB_DATABASE,
    });

    console.log(req.body);
    const { email } = req.body;
    console.log(email);
    const validEmail = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
    if (!validEmail) {
      connection.end();
      res.status(404).json({myError: "Email inválido.",});
    } else {
      connection.query(`SELECT * FROM email WHERE email = ${connection.escape(email)};`, function(err, rows, fields) {
        if (err) {
          connection.end();
          console.log(err);
        }else{
          console.log(rows);
          if ( rows[0] ){
            connection.end();
            res.status(404).json({myError: "Email registrado con anterioridad.",});
            console.log("Email already registred");
          }else{
            connection.query(`INSERT INTO email (email) VALUES(${connection.escape(email)});`, function(err, rowsInsert, fields) {
              if (err) {
                connection.end();
                res.status(400);
                console.log("Email not found");
              }else{
                //console.log(rowsInsert);
                connection.end();
                console.log("Email registred with success");
                res.status(201).json({
                  email: email,
                });
              }
            })
          }
        }
      });
    }
  } catch (error) {
    connection.end();
    res.status(500).json({
      result: error,
    });
  }
});

export { registerEmail };