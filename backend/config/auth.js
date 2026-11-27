import jwt from "jsonwebtoken";

export const SECRET = "urnita-consulta-secret-key";

const auth = (idUser) => {
  var token = jwt.sign({ id: idUser }, SECRET, {
    expiresIn: 86400 // 24 hours
  });
  return token;
};

export default auth