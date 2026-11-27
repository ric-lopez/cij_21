import fs from "fs";
import bcrypt from "bcryptjs";

const users = [
{correo: 'alejandro.solis@ine.mx', pass: 'hj5XmQY9#'},
{correo: 'vanessa.martinez@ine.mx', pass: '4HL9Gty#z'},
{correo: 'glenda.orozco@ine.mx', pass: 'yhD@Od43X'},
{correo: 'isabel.cruz@ine.mx', pass: 'Jz9m1#KxE'},
{correo: 'itzel.aguilar@ine.mx', pass: 'LkcZ0D@4x'},
{correo: 'hector.ramirez@ine.mx', pass: 'u#X2Nq0Nk'},
{correo: 'hector.aguilera@ine.mx', pass: 'h0T#7UyyO'},
{correo: 'lilia.flores@ine.mx', pass: '#OkH1sG9j'},
{correo: 'gustavo.barcenas@ine.mx', pass: 'K6#3uAClf'},
{correo: 'fabiola.morales@ine.mx', pass: 'Br#CT1q8m'},
{correo: 'felipe.ruiz@ine.mx', pass: 'oV@CxB9d5'},
{correo: 'esteban.gonzalez@ine.mx', pass: '9A4Sh#nsW'},
{correo: 'magdalena.gonzalez@ine.mx', pass: 'ZQz@Mh35l'},
{correo: 'antonio.sanchez@ine.mx', pass: '64BG$ePtq'},
{correo: 'ivan.alvarez@ine.mx', pass: 'A@OS2xa1i'},
{correo: 'edgar.perezme@ine.mx', pass: '2E2NnbT#s'},
{correo: 'elizabeth.hernandezl@ine.mx', pass: 'JOLto19$i'},
{correo: 'alicia.tzontecomani@ine.mx', pass: 'fAMzpN22@'},
{correo: 'martin.gonzalezmu@ine.mx', pass: '#1N4HtgvC'},
{correo: 'jorge.alejos@ine.mx', pass: 'yZ02Y@Moe'},
{correo: 'janett.guzman@ine.mx', pass: '4EjGz@8Ni'},
{correo: 'jorge.vazquezm@ine.mx', pass: '9HD@qCwp8'},
{correo: 'guadalupe.esquivel@ine.mx', pass: '2SOb6g@Ps'},
{correo: 'juanmanuel.sanchez@ine.mx', pass: 'hBO#e65qR'},
{correo: 'alberto.padilla@ine.mx', pass: 'B7AexQ$z4'},
{correo: 'jannet.piteros@ine.mx', pass: 'O7iN7Qm$k'},
{correo: 'paulina.ceballos@ine.mx', pass: 'j3A7#ONok'},
{correo: 'salvador.gomezc@ine.mx', pass: '@3SyhW8vJ'},
{correo: 'miguel.pacheco@ine.mx', pass: 'J56kWHs$a'},
{correo: 'asdrubal.guillen@ine.mx', pass: '@4WriDSq8'},
{correo: 'irma.moreno@ine.mx', pass: 'I@5RaG1uv'},
{correo: 'samuel.esparza@ine.mx', pass: 'z9Oa8KP$p'},
{correo: 'usuario-ine@ine.mx', pass: '#hEf73hCV'},
{correo: 'voto-informado@ine.mx', pass: '74nLAXoc@'},
{correo: 'isael191@gmail.com', pass: 'sKl@96KcM'},
{correo: 'riclopez@ciencias.unam.mx', pass: 'z35dIlJF#'}
]

let user_data = '';
for(let user of users){
    const salt = await bcrypt.genSalt(10);
    const new_password = await bcrypt.hash(user.pass, salt);
    const query = `UPDATE user SET password = '${new_password}' WHERE email = '${user.correo}';`;
    console.log(query);
    user_data += query+"\n"
}

fs.writeFile("update_user.sql", user_data, function(err) {
    if(err) {
      console.log(err);
    } else {
      console.log("Updates creados en update_user.sql");
    }
  }); 