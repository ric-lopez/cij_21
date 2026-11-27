DROP PROCEDURE IF EXISTS obtenerTotalesDelCampo;

DELIMITER $$
  CREATE PROCEDURE obtenerTotalesDelCampo(
    IN nombre_campo VARCHAR(50),
    IN nombre_formato VARCHAR(30),
    IN id_entidad INT,
    IN local BOOLEAN,
    IN junta_ejecutiva INT)
  BEGIN
	  SET @junta = CONCAT(' AND accion_con_junta_ejecutiva.junta_ejecutiva = ',junta_ejecutiva, ' ');
    SET @query = CONCAT('
    SELECT campo_accion.valor AS ', nombre_campo, ', COUNT(*) AS total
    FROM user JOIN (SELECT accion.id_accion as id_accion, id_usuario, formato, (campo_accion.valor * 1) AS junta_ejecutiva
    FROM accion JOIN campo_accion ON accion.id_accion = campo_accion.id_accion
    WHERE campo_accion.campo = "junta_ejecutiva") AS accion_con_junta_ejecutiva ON user.id = accion_con_junta_ejecutiva.id_usuario JOIN campo_accion ON accion_con_junta_ejecutiva.id_accion = campo_accion.id_accion
    WHERE formato = "', nombre_formato, '" AND user.clave_entidad > 0
    AND campo_accion.campo = "', nombre_campo, '" AND clave_entidad = "', id_entidad,'"',
    IF(local=1, @junta , ''),
    ' GROUP BY campo_accion.valor;');
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;




-- CALL obtenerTotalesDelFormato('ENTREGAS',0,0);
-- CALL obtenerTotalesDelFormato('ENTREGAS',1,2);

DROP PROCEDURE IF EXISTS obtenerTotalesDelFormato;

DELIMITER $$
  CREATE PROCEDURE obtenerTotalesDelFormato(
    IN nombre_formato VARCHAR(30),
    IN local BOOLEAN,
    IN id_entidad INT)
  BEGIN
    SET @select_junta = CONCAT('accion_con_junta_ejecutiva.junta_ejecutiva as junta_ejecutiva, ');
	  SET @local = CONCAT(' AND clave_entidad = ',id_entidad, ' GROUP BY clave_entidad, entidad, junta_ejecutiva');
    SET @query = CONCAT('
    SELECT clave_entidad, entidad, formato, ', IF(local=1, @select_junta, ''),'COUNT(*) AS total
    FROM user LEFT JOIN (SELECT accion.id_accion as id_accion, id_usuario, formato, (campo_accion.valor * 1) AS junta_ejecutiva
    FROM accion JOIN campo_accion ON accion.id_accion = campo_accion.id_accion
    WHERE campo_accion.campo = "junta_ejecutiva") AS accion_con_junta_ejecutiva ON user.id = accion_con_junta_ejecutiva.id_usuario
    WHERE formato = "', nombre_formato, '" AND user.clave_entidad > 0',
    IF(local=1, @local, ' GROUP BY clave_entidad, entidad'),';');
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;








-- CALL obtenerTotalesDePartidos(27,0,0);
-- CALL obtenerTotalesDePartidos(27,1,1);

DROP PROCEDURE IF EXISTS obtenerTotalesDePartidos;

DELIMITER $$
  CREATE PROCEDURE obtenerTotalesDePartidos(
    IN id_entidad INT,
    IN local BOOLEAN,
    IN junta_ejecutiva INT)
  BEGIN
	  SET @junta = CONCAT(' AND accion_con_junta_ejecutiva.junta_ejecutiva = ',junta_ejecutiva, '  GROUP BY campo_accion.campo, junta_ejecutiva');
    SET @query = CONCAT('
    SELECT campo_accion.campo AS partido, COUNT(*) AS total
    FROM user JOIN (SELECT accion.id_accion as id_accion, id_usuario, formato, (campo_accion.valor * 1) AS junta_ejecutiva
    FROM accion JOIN campo_accion ON accion.id_accion = campo_accion.id_accion
    WHERE campo_accion.campo = "junta_ejecutiva") AS accion_con_junta_ejecutiva ON user.id = accion_con_junta_ejecutiva.id_usuario JOIN campo_accion ON accion_con_junta_ejecutiva.id_accion = campo_accion.id_accion
    WHERE formato = "REUNIONES" AND user.clave_entidad > 0
    AND campo_accion.campo LIKE "%_asistencia" AND campo_accion.valor = 0 AND clave_entidad = "', id_entidad,'"',
    IF(local=1, @junta , ' GROUP BY campo_accion.campo'),';');

    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;





-- CALL obtenerTotalesDeCampoDeTabla('institucion','ambito_competencia','DELIBERACION',1,0,0);
-- CALL obtenerTotalesDeCampoDeTabla('institucion','ambito_competencia','DELIBERACION',1,1,6);

DROP PROCEDURE IF EXISTS obtenerTotalesDeCampoDeTabla;

DELIMITER $$
  CREATE PROCEDURE obtenerTotalesDeCampoDeTabla(
    IN tabla VARCHAR(30),
    IN campo VARCHAR(30),
    IN nombre_formato VARCHAR(30),
    IN id_entidad INT,
    IN local BOOLEAN,
    IN junta_ejecutiva INT)
  BEGIN
	  SET @junta = CONCAT(' AND accion_con_junta_ejecutiva.junta_ejecutiva = ',junta_ejecutiva);
    SET @query = CONCAT('
      SELECT ', campo, ', COUNT(*) as total
      FROM user JOIN (SELECT accion.id_accion as id_accion, id_usuario, formato, (campo_accion.valor * 1) AS junta_ejecutiva
      FROM accion JOIN campo_accion ON accion.id_accion = campo_accion.id_accion
      WHERE campo_accion.campo = "junta_ejecutiva") AS accion_con_junta_ejecutiva 
      ON user.id = accion_con_junta_ejecutiva.id_usuario
      JOIN ', tabla,' ON ', tabla,'.id_accion = accion_con_junta_ejecutiva.id_accion
      WHERE formato = "', nombre_formato,'" AND user.clave_entidad > 0
      AND clave_entidad = "', id_entidad,'"',
      IF(local=1, @junta , ''),
      ' GROUP BY ', campo,';');
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;




-- Tomar la suma de los totales

DROP PROCEDURE IF EXISTS obtenerSumasDelCampo;

DELIMITER $$
  CREATE PROCEDURE obtenerSumasDelCampo(
    IN nombre_campo VARCHAR(50),
    IN nombre_formato VARCHAR(30),
    IN id_entidad INT,
    IN local BOOLEAN,
    IN junta_ejecutiva INT)
  BEGIN
	  SET @junta = CONCAT(' AND accion_con_junta_ejecutiva.junta_ejecutiva = ',junta_ejecutiva, ' ');
    SET @query = CONCAT('
    SELECT SUM(campo_accion.valor) AS total
    FROM user JOIN (SELECT accion.id_accion as id_accion, id_usuario, formato, (campo_accion.valor * 1) AS junta_ejecutiva
    FROM accion JOIN campo_accion ON accion.id_accion = campo_accion.id_accion
    WHERE campo_accion.campo = "junta_ejecutiva") AS accion_con_junta_ejecutiva ON user.id = accion_con_junta_ejecutiva.id_usuario JOIN campo_accion ON accion_con_junta_ejecutiva.id_accion = campo_accion.id_accion
    WHERE formato = "', nombre_formato, '" AND user.clave_entidad > 0
    AND campo_accion.campo = "', nombre_campo, '" AND clave_entidad = "', id_entidad,'"',
    IF(local=1, @junta , ''));
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;

-- CALL obtenerTotalesDeCompromisos(0,0);
-- CALL obtenerTotalesDeCompromisos(1,2);

DROP PROCEDURE IF EXISTS obtenerTotalesDeCompromisos;

DELIMITER $$
  CREATE PROCEDURE obtenerTotalesDeCompromisos(
    IN local BOOLEAN,
    IN id_entidad INT)
  BEGIN
    SET @select_junta = CONCAT('accion_con_junta_ejecutiva.junta_ejecutiva as junta_ejecutiva, ');
	  SET @local = CONCAT(' AND clave_entidad = ',id_entidad, ' GROUP BY clave_entidad, entidad, junta_ejecutiva');
    SET @query = CONCAT('
    SELECT clave_entidad, entidad, ', IF(local=1, @select_junta, ''),'COUNT(*) AS total
    FROM compromisos LEFT JOIN (SELECT accion.id_accion as id_accion, id_usuario, formato, (campo_accion.valor * 1) AS junta_ejecutiva
    FROM accion JOIN campo_accion ON accion.id_accion = campo_accion.id_accion
    WHERE campo_accion.campo = "junta_ejecutiva") AS accion_con_junta_ejecutiva ON compromisos.id_accion = accion_con_junta_ejecutiva.id_accion
    LEFT JOIN user ON user.id = accion_con_junta_ejecutiva.id_usuario
    WHERE user.clave_entidad > 0',
    IF(local=1, @local, ' GROUP BY clave_entidad, entidad'),';');
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;

-- CALL obtenerBasePorFormato('ENTREGAS');
DROP PROCEDURE IF EXISTS obtenerBasePorFormato;

DELIMITER $$
  CREATE PROCEDURE obtenerBasePorFormato(
    IN nombre_formato VARCHAR(30))
  BEGIN
    SET @query = CONCAT('
    SELECT `accion`.`id_accion`, `accion`.`id_usuario`, `accion`.`formato`, `user`.`clave_entidad`, evidencias.rutas, campos, valores
    FROM accion JOIN (SELECT id_accion, GROUP_CONCAT(`campo` SEPARATOR "|| ") AS campos, GROUP_CONCAT(`valor` SEPARATOR "|| ") AS valores
    FROM `campo_accion` GROUP BY id_accion) AS valores ON accion.id_accion = valores.id_accion JOIN `user` ON `user`.`id` = `accion`.`id_usuario`
    LEFT JOIN (SELECT id_accion, GROUP_CONCAT(`ruta` SEPARATOR "|| ") AS rutas
    FROM `evidencia` GROUP BY id_accion) AS evidencias ON evidencias.id_accion = accion.id_accion
    WHERE `user`.`clave_entidad` > 0 AND `accion`.`formato` = "',
    nombre_formato,'";');
    PREPARE stmt FROM @query;
    EXECUTE stmt;
    DEALLOCATE PREPARE stmt;
  END$$
DELIMITER ;