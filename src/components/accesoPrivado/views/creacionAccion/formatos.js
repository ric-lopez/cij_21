export const formatos = {
	DELIBERACION: {
		id: 'deliberacion',
		nombre: 'Mesas de deliberación',
		nombre_lista: 'MESAS DE DELIBERACIÓN',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'Aguascalientes',
							'Baja California',
							'Baja California Sur',
							'Campeche',
							'Chiapas',
							'Chihuahua',
							'Ciudad de México',
							'Coahuila',
							'Colima',
							'Durango',
							'Estado de México',
							'Guanajuato',
							'Guerrero',
							'Hidalgo',
							'Jalisco',
							'Michoacán',
							'Morelos',
							'Nayarit',
							'Nuevo León',
							'Oaxaca',
							'Puebla',
							'Querétaro',
							'Quintana Roo',
							'San Luis Potosí',
							'Sinaloa',
							'Sonora',
							'Tabasco',
							'Tamaulipas',
							'Tlaxcala',
							'Veracruz',
							'Yucatán',
							'Zacatecas',
							'DECEyEC',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Junta Ejecutiva',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'JLE',
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
							'DECEyEC',
						]
					},
					{
						id:'nombre_mspen',
						nombre: 'Nombre de MSPEN responsable de la Mesa',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'cargo_mspen',
						nombre: 'Cargo de MSPEN responsable de la Mesa',
						obligatorio: true,
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'VE',
							'VS',
							'VOE',
							'VRFE',
							'VCEYEC' ,
							'JOSA',
							'Otras',
						]
					},
					{
						id:'fecha_reunion',
						nombre: 'Fecha de la reunión de presentación',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id: 'modalidad_mesa',
						nombre: 'Modalidad de la Mesa',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Virtual',
							'Presencial',
							'Híbrida',
						]
					},
				]
			}, {
				id: 'instituciones_participantes',
				nombre: 'Instituciones participantes',
				multiple: true,
				singular: 'Institución',
				campos: [
					{
						id:'nombre_institucion',
						nombre: 'Nombre de institución',
						tipo: 'OPEN',
					},
					{
						id:'ambito_competencia',
						nombre: 'Ámbito de competencia',
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Gobierno federal',
							'Gobierno estatal',
							'Gobierno municipal',
							'Organización de la sociedad civil',
							'Academia/investigación' ,
							'Persona experta',
							'Partidos políticos',
							'Otras',
						]
					}
				]
			}, {
				id: 'compromisos',
				nombre: 'Compromisos',
				multiple: true,
				singular: 'Compromiso',
				campos: [
					{
						id: 'nombre_institucion_compromiso',
						nombre: 'Institución u organización que asume el compromiso',
						tipo: 'OPEN',
					},
					{
						id: 'ambito_competencia_compromiso',
						nombre: 'Ámbito de competencia de la institución u organización que asume el compromiso',
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Federal',
							'Local',
							'Municipal',
							'Regional',
							'Otras',
						]
					},
					{
						id: 'nombre_funcionario',
						nombre: 'Nombre de la funcionaria o funcionario que representa la institución u organización',
						tipo: 'OPEN',
					},
					{
						id: 'cargo_funcionario',
						nombre: 'Cargo de la funcionaria o el funcionario que representa la institución u organización',
						tipo: 'OPEN',
					},
					{
						id: 'tema',
						nombre: 'Tema de la acción comprometida 1 (en correspondencia con las boletas de la CIJ 2021)',
						tipo: 'ONE_CHECK_LAST_OPEN',
						multiple: true,
						opciones: [
							'Cuidado del planeta',
							'Cuidado y bienestar',
							'Derechos humanos',
							'Otras',
						]
					},
					{
						id: 'descripcion',
						nombre: 'Descripción de la acción comprometida',
						tipo: 'OPEN',
					},
					{
						id: 'nombre_accion',
						nombre: 'Nombre corto para identificación y seguimiento de la acción comprometida',
						tipo: 'OPEN',
					},
					{
						id: 'plazo_accion',
						nombre: 'Plazo de ejecución de la acción comprometida (especifique inicio y fin del plazo)',
						tipo: 'OPEN',
					},
					{
						id: 'poblacion',
						nombre: 'Población a la que se dirige la acción comprometida',
						tipo: 'ONE_CHECK_LAST_OPEN',
						multiple: true,
						opciones: [
							'Niñas de 3 a 5 años',
							'Niños de 3 a 5 años',
							'No me identifico con ninguno de los dos de 3 a 5 años',
							'Niñas de 6 a 9 años',
							'Niños de 6 a 9 años',
							'No me identifico con ninguno de los dos de 6 a 9 años',
							'Niñas/mujeres de 10 a 13 años',
							'Niños/hombres de 10 a 13 años',
							'No me identifico con ninguno de los dos de 10 a 13 años',
							'Mujeres de 14 a 17 años',
							'Hombres de 14 a 17 años',
							'No me identifico con ninguno de los dos de 14 a 17 años',
							'Personas con discapacidad de 3 a 5 años',
							'Personas con discapacidad de 6 a 9 años',
							'Personas con discapacidad de 10 a 13 años',
							'Personas con discapacidad de 14 a 17 años',
							'Personas indígenas de 3 a 5 años',
							'Personas indígenas de 6 a 9 años',
							'Personas indígenas de 10 a 13 años',
							'Personas indígenas de 14 a 17 años',
							'Personas migrantes de 3 a 5 años',
							'Personas migrantes de 6 a 9 años',
							'Personas migrantes de 10 a 13 años',
							'Personas migrantes de 14 a 17 años',
							'Personas afrodescendientes de 3 a 5 años',
							'Personas afrodescendientes de 6 a 9 años',
							'Personas afrodescendientes de 10 a 13 años',
							'Personas afrodescendientes de 14 a 17 años',
							'Personas en situación de calle de 3 a 5 años',
							'Personas en situación de calle de 6 a 9 años',
							'Personas en situación de calle de 10 a 13 años',
							'Personas en situación de calle de 14 a 17 años',
							'Otras',
						]
					}, 
				]
			}, {
				id: 'evidencia_documental',
				nombre: 'Evidencia Documental',
				campos: [
					{
						id: 'archivo',
						nombre: 'Archivos de evidencia documental (fotografías, videos cortos, oficios de gestión, agenda final)',
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf, image/jpeg, image/png',
						tipo: 'FILE',
					},
					{
						id: 'comentarios',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN',
					},
				]
			}
		],
	},
	ENTREGAS: {
		id: 'entregas',
		nombre: 'Entregas de resultados',
		nombre_lista: 'ENTREGAS DE RESULTADOS',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'Aguascalientes',
							'Baja California',
							'Baja California Sur',
							'Campeche',
							'Chiapas',
							'Chihuahua',
							'Ciudad de México',
							'Coahuila',
							'Colima',
							'Durango',
							'Estado de México',
							'Guanajuato',
							'Guerrero',
							'Hidalgo',
							'Jalisco',
							'Michoacán',
							'Morelos',
							'Nayarit',
							'Nuevo León',
							'Oaxaca',
							'Puebla',
							'Querétaro',
							'Quintana Roo',
							'San Luis Potosí',
							'Sinaloa',
							'Sonora',
							'Tabasco',
							'Tamaulipas',
							'Tlaxcala',
							'Veracruz',
							'Yucatán',
							'Zacatecas',
							'DECEyEC',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Junta Ejecutiva',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'JLE',
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
							'DECEyEC',
						]
					},
					{
						id:'fecha_reunion',
						nombre: 'Fecha de la entrega',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id:'nombre_mspen',
						nombre: 'MSPEN responsable (nombre)',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'cargo_mspen',
						nombre: 'Cargo de MSPEN responsable',
						obligatorio: true,
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'VE',
							'VS',
							'VOE',
							'VRFE',
							'VCEYEC' ,
							'JOSA',
							'Otras',
						]
					},
					{
						id: 'institucion_entrega',
						nombre: 'Institución a la que se entrega',
						obligatorio: true,
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Grupo Coordinador Institucional',
							'Congreso local',
							'Diputada o diputado del distrito',
							'Poder Ejecutivo local',
							'SIPINNA local',
							'Presidencia Municipal',
							'DIF Municipal',
							'Organización de la sociedad civil',
							'Otras',
						]
					},
					{
						id:'nombre_receptor',
						nombre: 'Nombre de quién recibe',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'cargo_receptor',
						nombre: 'Cargo de quién recibe',
						obligatorio: true,
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'evidencia_documental',
				nombre: 'Evidencia Documental',
				campos: [
					{
						id: 'archivo',
						nombre: 'Archivos de evidencia documental (acuse de oficio y/o carta compromiso firmada)',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document',
						tipo: 'FILE', 
					},
					{
						id: 'comentarios',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN',
					},
				]
			}
		],
	},
	REUNIONES: {
		id: 'reuniones',
		nombre: 'Reuniones con partidos políticos',
		nombre_lista: 'REUNIONES CON PARTIDOS POLÍTICOS',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'Aguascalientes',
							'Baja California',
							'Baja California Sur',
							'Campeche',
							'Chiapas',
							'Chihuahua',
							'Ciudad de México',
							'Coahuila',
							'Colima',
							'Durango',
							'Estado de México',
							'Guanajuato',
							'Guerrero',
							'Hidalgo',
							'Jalisco',
							'Michoacán',
							'Morelos',
							'Nayarit',
							'Nuevo León',
							'Oaxaca',
							'Puebla',
							'Querétaro',
							'Quintana Roo',
							'San Luis Potosí',
							'Sinaloa',
							'Sonora',
							'Tabasco',
							'Tamaulipas',
							'Tlaxcala',
							'Veracruz',
							'Yucatán',
							'Zacatecas',
							'DECEyEC',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Junta Ejecutiva',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'JLE',
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
							'DECEyEC',
						]
					},
					{
						id:'fecha_reunion',
						nombre: 'Fecha de la reunión de presentación',
						obligatorio: true,
						tipo: 'DATE',
					}, 
					{
						id:'nombre_mspen',
						nombre: 'MSPEN responsable (nombre)',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'cargo_mspen',
						nombre: 'MSPEN responsable (cargo)',
						obligatorio: true,
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'VE',
							'VS',
							'VOE',
							'VRFE',
							'VCEYEC' ,
							'JOSA',
							'Otras',
						]
					},
				]
			},  {
				id: 'pan',
				nombre: 'Partido Acción Nacional',
				campos: [
					{
						id: 'pan_asistencia',
						nombre: 'Asistió Partido Acción Nacional',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'pan_nombre_asistente',
						dependencia: 'pan_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por el Partido Acción Nacional',
						tipo: 'OPEN',
					},
					{
						id:'pan_cargo_asistente',
						dependencia: 'pan_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por el Partido Acción Nacional',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'pri',
				nombre: 'Partido Revolucionario Institucional',
				campos: [
					{
						id: 'pri_asistencia',
						nombre: 'Asistió Partido Revolucionario Institucional',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'pri_nombre_asistente',
						dependencia: 'pri_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por el Partido Revolucionario Institucional',
						tipo: 'OPEN',
					},
					{
						id:'pri_cargo_asistente',
						dependencia: 'pri_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por el Partido Revolucionario Institucional',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'prd',
				nombre: 'Partido de la Revolución Democrática',
				campos: [
					{
						id: 'prd_asistencia',
						nombre: 'Asistió Partido de la Revolución Democrática',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'prd_nombre_asistente',

						dependencia: 'prd_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por el Partido de la Revolución Democrática',
						tipo: 'OPEN',
					},
					{
						id:'prd_cargo_asistente',

						dependencia: 'prd_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por el Partido de la Revolución Democrática',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'pt',
				nombre: 'Partido del Trabajo',
				campos: [
					{
						id: 'pt_asistencia',
						nombre: 'Asistió Partido del Trabajo',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'pt_nombre_asistente',

						dependencia: 'pt_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por el Partido del Trabajo',
						tipo: 'OPEN',
					},
					{
						id:'pt_cargo_asistente',

						dependencia: 'pt_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por el Partido del Trabajo',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'pvem',
				nombre: 'Partido Verde Ecologista de México',
				campos: [
					{
						id: 'pvem_asistencia',
						nombre: 'Asistió Partido Verde Ecologista de México',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'pvem_nombre_asistente',

						dependencia: 'pvem_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por el Partido Verde Ecologista de México',
						tipo: 'OPEN',
					},
					{
						id:'pvem_cargo_asistente',

						dependencia: 'pvem_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por el Partido Verde Ecologista de México',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'mc',
				nombre: 'Movimiento Ciudadano',
				campos: [
					{
						id: 'mc_asistencia',
						nombre: 'Asistió Movimiento Ciudadano',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'mc_nombre_asistente',

						dependencia: 'mc_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por Movimiento Ciudadano',
						tipo: 'OPEN',
					},
					{
						id:'mc_cargo_asistente',

						dependencia: 'mc_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por Movimiento Ciudadano',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'morena',
				nombre: 'Morena',
				campos: [
					{
						id: 'morena_asistencia',
						nombre: 'Asistió Morena',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Sí',
							'No', 
						]
					},
					{
						id:'morena_nombre_asistente',

						dependencia: 'morena_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Nombre de la persona asistente por Morena',
						tipo: 'OPEN',
					},
					{
						id:'morena_cargo_asistente',

						dependencia: 'morena_asistencia',
						dependencia_respuesta: '0',
						nombre: 'Cargo de la persona asistente por Morena',
						tipo: 'OPEN',
					},
				]
			},  {
				id: 'evidencia_documental',
				nombre: 'Evidencia Documental',
				campos: [
					{
						id: 'archivo',
						nombre: 'Espacio para evidencia documental',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						tipo: 'FILE', 
					},
				]
			}
		],
	},
	AGENDA: {
		id: 'agenda',
		nombre: 'Registro de agendas de atención establecidas en las mesas de deliberación', //'Agendas de atención en las mesas de deliberación'
		nombre_lista: 'REGISTRO DE AGENDAS DE ATENCIÓN',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
							'33. DECEyEC',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Órgano responsable',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'JLE',// Para hacer mantener el formato como los demás registros
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
							'DECEyEC',
						]
					},
					{
						id:'fecha_reunion',
						nombre: 'Fecha de registro de la Agenda de Atención',
						obligatorio: true,
						tipo: 'DATE',
					},
					// {
					// 	id:'mesas_deliberacion',
					// 	nombre: 'Mesas de deliberación',
					// 	obligatorio: true,
					// 	tipo: 'SELECT',
					// 	dinamico: true,
					// 	opciones: 'mesas',
					// },
				]
			},
			{
				id: 'agenda_validada',
				nombre: 'Agenda validada por todas las instituciones involucradas',
				campos: [
					{
						id:'evidencia_agenda',
						nombre: 'Adjuntar archivos de evidencia',
						mensaje: 'Adjuntar aquí la agenda de atención validada por las instituciones involucradas y, en su caso, los archivos anexos debidamente identificados.',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						tipo: 'FILE',
					},{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN',
						limit: 500, // Limite de 500 palabras
					},
				]
			}
		],
	},
	CUMPLIMIENTO: {
		id: 'agenda',
		nombre: 'Registro del cumplimiento de compromisos establecidos en las agendas de atención', //'Cumplimiento de compromisos establecidos en las agendas de atención'
		nombre_lista: 'REGISTRO DEL CUMPLIMIENTO DE COMPROMISOS',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
							'33. DECEyEC',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Órgano responsable',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'JLE',// Para hacer mantener el formato como los demás registros
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
							'DECEyEC',
						]
					}
				]
			},
			{
				id: 'compromisos',
				nombre: 'Compromisos',
				campos: [
					{
						id:'compromiso',
						nombre: 'Compromisos',
						obligatorio: true,
						tipo: 'SELECT',
						dinamico: true,
						opciones: 'compromisos',
						mensaje_warning: 'No se tienen compromisos registrados. Para crear un registro, primero debe haber creado un registro de mesa de deliberación y añadir compromisos a la misma'
					},
					{
						id:'fecha_reunion',
						nombre: 'Fecha de envío de comunicación escrita (oficio o correo electrónico) en la que se solicita conocer el grado de avance de la acción comprometida.',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id:'evidencia_comunicacion',
						nombre: 'Evidencia documental (Comunicación de la Junta Ejecutiva a la institución u organización).',
						mensaje: 'Adjuntar aquí evidencia en formato PDF, debidamente identificada, de la comunicación escrita (oficio o correo electrónico) en la que se solicita conocer el grado de avance de la acción comprometida',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf',
						tipo: 'FILE',
					},{
						id: 'respuesta_solicitud',
						nombre: '¿Se recibió respuesta respecto a la solicitud de información?',
						tipo: 'ONE_CHECK',
						obligatorio: true,
						opciones: [
							'Sí',
							'No',
						]
					},
				]
			},{
				id: 'estatus',
				nombre: 'Estatus',
				campos: [
					{
						id: 'avance',
						nombre: 'Estatus de avance de la acción comprometida.',
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Pendiente de iniciar',
							'En proceso',
							'Cancelado',
							'Finalizado',
							'Otros',  //Me parece que estos se manejan distinto en el formulario
						],
						dependencia: 'respuesta_solicitud',
						dependencia_respuesta: '0',
					},{
						id:'descripcion',
						nombre: 'Descripción del avance de la acción comprometida.',
						tipo: 'OPEN',
						dependencia: 'respuesta_solicitud',
						dependencia_respuesta: '0',
						limit: 1000, // Limite de 1000 palabras
					},{
						id:'evidencia_respuesta',
						nombre: 'Evidencia documental de respuesta de las instituciones u organizaciones.',
						mensaje: 'Adjuntar aquí evidencia en formato PDF de la comunicación recibida de la institución u organización, debidamente identificada, en la que se señala el avance en la acción comprometida (oficio, documento de Word, correo electrónico; en su caso, anexos).',
						dependencia: 'respuesta_solicitud',
						dependencia_respuesta: '0',
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						tipo: 'FILE',
					},{
						id:'cuatrimestre',
						nombre: 'Cuatrimestre',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'Primer cuatrimestre',
							'Segundo cuatrimestre',
							'Tercer cuatrimestre',
						]
					},{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN', 
						limit: 500, // Limite de 500 palabras
					}
				]
			}
		],
	},
	IDENTIFICACION: {
		id: 'identificacion',
		nombre: 'Identificación de acciones relevantes establecidas como compromisos en las agendas de atención',
		nombre_lista: 'IDENTIFICACIÓN DE ACCIONES RELEVANTES ESTABLECIDAS COMO COMPROMISOS',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
							'33. DECEyEC',
						]
					}
				],
			},{
				id: 'acciones_relevantes_y_evidencia',
				nombre: 'Acciones relevantes',
				campos: [
					{
						id: 'numero_acciones_relevantes',
						nombre: 'Número de acciones identificadas como relevantes',
						obligatorio: true,
						tipo: 'OPEN',
						validacion: 'solo_numeros',
					},{
						id:'evidencia_documental',
						nombre: 'Evidencia documental',
						mensaje: 'Adjuntar aquí el documento de selección de acciones relevantes, debidamente identificado por entidad, en versión PDF (en su caso, anexos).',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf o .png',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						tipo: 'FILE',
					},{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN', 
						limit: 500, // Limite de 500 palabras
					}
				],
			}
		]
	},
	ENTREGA_AGENDAS: {
		id: 'entrega_agendas',
		nombre: 'Registro de entrega de las agendas de atención',
		nombre_lista: 'REGISTRO DE ENTREGA DE LAS AGENDAS DE ATENCIÓN',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
							'33. DECEyEC',
						]
					},{
						id:'junta_ejecutiva',
						nombre: 'Órgano responsable',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'JLE',
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
							'DECEyEC',
						]
					},{
						id:'fecha_reunion',
						nombre: 'Fecha de la entrega',
						obligatorio: true,
						tipo: 'DATE',
					},
				],
			},{
				id: 'institucion_entrega',
				nombre: 'Institución u organización',
				campos: [
					{
						id:'nombre_institucion',
						nombre: 'Institución u organización a la que se entrega la agenda',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'ambito_competencia',
						nombre: 'Ámbito de competencia de la institución u organización a la que se entrega la agenda',
						obligatorio: true,
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Gobierno federal',
							'Gobierno estatal',
							'Gobierno municipal',
							'Poder Legislativo federal',
							'Poder Legislativo local',
							'Poder Judicial federal',
							'Poder Judicial local',
							'Otra instancia federal',
							'Otra instancia estatal',
							'Otra instancia municipal',
							'Organización de la Sociedad Civil',
							'Academia/Investigación',
							'Partido Político',
							'Otro',
						]
					}
				],
			},{
				id: 'evidencia_documental',
				nombre: 'Evidencia Documental',
				campos: [
					{
						id: 'archivo',
						nombre: 'Nombre(s) del documento o los documentos en que se adjuntan las evidencias de la entrega',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf, .docx, .xlsx',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						mensaje: 'Adjuntar aquí el documento o los documentos que aporten evidencia de la entrega, debidamente identificados por cada institución u organización que recibe.',
						tipo: 'FILE',
					},{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN', 
						limit: 500, // Limite de 500 palabras
					}
				]
			}

		]
	},
	REGISTRO_ACTOS: {
		id: 'registro_actos',
		nombre: 'Registro de los actos de presentación de las agendas de atención',
		nombre_lista: 'REGISTRO DE LOS ACTOS DE PRESENTACIÓN DE LAS AGENDAS DE ATENCIÓN',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',	
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
							'33. DECEyEC',
						]
					},{
						id:'fecha_reunion',
						nombre: 'Fecha de la presentación',
						obligatorio: true,
						tipo: 'DATE',
					},{
						id:'lugar_presentacion',
						nombre: 'Lugar de la presentación',
						tipo: 'OPEN', 
					}
				],
				
			},{
				id: 'presidium',	
				nombre: 'Integrantes del presídium',
				campos: [
					{
						id:'presentador_agenda',
						nombre: 'Nombre de quien presenta la agenda',
						obligatorio: true,
						tipo: 'OPEN',
					},{
						id:'cargo_presentados',
						nombre: 'Cargo e institución a la que pertenece quien presenta la agenda',
						obligatorio: true,
						tipo: 'OPEN',
					},{
						id:'nombre_comentador',
						nombre: 'Nombre de quien comenta la agenda',
						agregable: true,
						obligatorio: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'cargo_comentador',
						nombre: 'Cargo e institución a la que pertenece quien comenta la agenda',
						agregable: true,
						obligatorio: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'otro_interventor',
						nombre: 'Nombre de otra persona que interviene en la presentación',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'cargo_interventor',
						nombre: 'Cargo e institución a que pertenece la otra persona que interviene en la presentación',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'mujer_adolescente',
						nombre: 'Nombre de adolescente mujer que comparte un mensaje.',
						tipo: 'OPEN',
					},{
						id:'hombre_adolescente',
						nombre: 'Nombre de adolescente hombre que comparte un mensaje.',
						tipo: 'OPEN',
					},{
						id:'otra_persona',
						nombre: 'Nombre de otras personas en el presídium.',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'cargo_otrapersona',
						nombre: 'Cargo e institución a que pertenecen otras personas en el presídium',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					}
				]
			},{
				id: 'instituciones_invitadas',	
				nombre: 'Instituciones o personas invitadas',
				campos: [
					{
						id:'institucion_invitada',
						nombre: 'Institución / persona invitada',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'representante_inst_invitada',
						nombre: 'Nombre de quien representa la institución invitada',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'mujeres_adolescentes',
						nombre: 'Número de adolescentes mujeres asistentes a la presentación',
						tipo: 'OPEN',
						obligatorio: true,
						validacion: 'solo_numeros',
					},{
						id:'hombres_adolescentes',
						nombre: 'Número de adolescentes hombres asistentes a la presentación',
						tipo: 'OPEN',
						obligatorio: true,
						validacion: 'solo_numeros',
					},{
						id:'no_identifican_adolescentes',
						nombre: 'Número de adolescentes asistentes a la presentación que no se identifican con ninguno de los dos',
						tipo: 'OPEN',
						obligatorio: true,
						validacion: 'solo_numeros',
					}
				]
			},{
				id: 'evidencia_documental',
				nombre: 'Evidencia Documental',
				campos: [
					{
						id: 'archivo',
						nombre: 'Nombre(s) del documento o los documentos en que se adjuntan las evidencias del registro',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf, .docx, .xlsx',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						mensaje: 'Adjuntar aquí el documento o los documentos que aporten evidencia de la presentación, debidamente identificados.',
						tipo: 'FILE',
					},{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN', 
						limit: 500, // Limite de 500 palabras
					}
				]
			}
		]
	},REGISTRO_LIBRO: {
		id: 'registro_libro',
		nombre: 'Registro de los actos de presentación del libro de análisis especializado de los resultados de la CIJ 2021',
		nombre_lista: 'REGISTRO DE LOS ACTOS DE PRESENTACIÓN DEL LIBRO DE ANÁLISIS ESPECIALIZADO DE LOS RESULTADOS DE LA CIJ 2021',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',	
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
							'33. DECEyEC',
						]
					},{
						id:'fecha_reunion',
						nombre: 'Fecha de la presentación',
						obligatorio: true,
						tipo: 'DATE',
					},{
						id:'lugar_presentacion',
						obligatorio: true,
						nombre: 'Lugar de la presentación',
						tipo: 'OPEN', 
					}
				],
				
			},{
				id: 'presidium',	
				nombre: 'Integrantes del presídium',
				campos: [
					{
						id:'presentador_libro',
						nombre: 'Nombre de quien presenta el libro por parte de la UAM-X',
						obligatorio: true,
						tipo: 'OPEN',
					},{
						id:'nombrecargo_presentador',
						nombre: 'Nombre y cargo de quien presenta el libro por parte del INE',
						obligatorio: true,
						tipo: 'OPEN',
					},{
						id:'nombre_comentador',
						nombre: 'Nombre de quien comenta el libro',
						agregable: true,
						obligatorio: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'cargo_comentador',
						nombre: 'Cargo e institución a la que pertenece quien comenta el libro',
						agregable: true,
						obligatorio: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'otro_interventor',
						nombre: 'Nombre de otra persona que interviene en la presentación',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'cargo_interventor',
						nombre: 'Cargo e institución a que pertenece la otra persona que interviene en la presentación',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'mujer_adolescente',
						nombre: 'Nombre de adolescente mujer que comparte un mensaje',
						tipo: 'OPEN',
					},{
						id:'hombre_adolescente',
						nombre: 'Nombre de adolescente hombre que comparte un mensaje',
						tipo: 'OPEN',
					},{
						id:'otra_persona',
						nombre: 'Nombre de otras personas en el presídium',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'cargo_otrapersona',
						nombre: 'Cargo e institución a que pertenecen otras personas en el presídium',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					}
				]
			},{
				id: 'instituciones_invitadas',	
				nombre: 'Instituciones o personas invitadas',
				campos: [
					{
						id:'institucion_invitada',
						nombre: 'Institución / persona invitada',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'representante_inst_invitada',
						nombre: 'Nombre de quien representa la institución invitada',
						agregable: true,
						tipo: 'OPEN',
						// aumentar renglones
					},{
						id:'mujeres_adolescentes',
						nombre: 'Número de adolescentes mujeres asistentes a la presentación',
						tipo: 'OPEN',
						obligatorio: true,
						validacion: 'solo_numeros',
					},{
						id:'hombres_adolescentes',
						nombre: 'Número de adolescentes hombres asistentes a la presentación',
						tipo: 'OPEN',
						obligatorio: true,
						validacion: 'solo_numeros',
					}
					,{
						id:'no_identifican_adolescentes',
						nombre: 'Número de adolescentes asistentes a la presentación que no se identifican con ninguno de los dos',
						tipo: 'OPEN',
						obligatorio: true,
						validacion: 'solo_numeros',
					}
				]
			},{
				id: 'evidencia_documental',
				nombre: 'Evidencia Documental',
				campos: [
					{
						id: 'archivo',
						nombre: 'Nombre(s) del documento o los documentos en que se adjuntan las evidencias del registro',
						obligatorio: true,
						formatos_placeholder: 'Formatos .pdf, .docx, .xlsx',
						formatos: 'application/pdf, image/jpeg, image/png, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel',
						mensaje: 'Adjuntar aquí el documento o los documentos que aporten evidencia de la presentación, debidamente identificados.',
						tipo: 'FILE',
					},{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN', 
						limit: 500, // Limite de 500 palabras
					}
				]
			}
		]
	}
};

export const formatosDeForms = {
	DEVOLUCION: {
		id: 'devolucion',
		nombre: 'Devolución concentrado nacional',
		nombre_lista: 'DEVOLUCIÓN',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Distrito Electoral Federal',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'',// Para hacer mantener el formato como los demás registros
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
						]
					},
					// No vienen en el excel, pero si en el FORMS
					// {
					// 	id:'nombre_mspen',
					// 	nombre: 'Nombre de MSPEN responsable de la Mesa',
					// 	obligatorio: true,
					// 	tipo: 'OPEN',
					// },
					// {
					// 	id:'cargo_mspen',
					// 	nombre: 'Cargo de MSPEN responsable de la Mesa',
					// 	obligatorio: true,
					// 	tipo: 'ONE_CHECK_LAST_OPEN',
					// 	opciones: [
					// 		'VE',
					// 		'VS',
					// 		'VOE',
					// 		'VRFE',
					// 		'VCEYEC' ,
					// 		'JOSA',
					// 		'Otras',
					// 	]
					// },
					{
						id:'hora_finalizacion',
						nombre: 'Hora de finalización',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id:'fecha_devolucion',
						nombre: 'Fecha de la acción de devolución',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id: 'nombre_escuela',
						nombre: 'Nombre de la escuela/institución',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id: 'ubicacion_escuela',
						nombre: 'Ubicación de la escuela/institución',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'tipo_escuela',
						nombre: 'Tipo de escuela/institución',
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Educación inicial o preescolar',
							'Escuela primaria',
							'Escuela secundaria',
							'Nivel medio superior',
							'Institución que atiende niñas, niños y adolescentes (especificar)',
							'Otras',
						]
					},
					{
						id: 'grupo_etario',
						nombre: 'Grupo etario participante',
						tipo: 'ONE_CHECK',
						multiple: true,
						opciones: [
							'3 a 5 años',
							'6 a 9 años',
							'10 a 13 años',
							'14 a 17 años',
						]
					}
				]
			}, {
				id: 'de_3_a_5',
				nombre: 'De 3 a 5 años',
				campos: [
					{
						id:'numero_mujeres_3_a_5',
						nombre: 'Número de niñas/mujeres participantes de 3 a 5 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_3_a_5',
						nombre: 'Número de niños/hombres participantes de 3 a 5 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_3_a_5',
						nombre: 'Número de personas de 3 a 5 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_3_a_5',
						nombre: 'Número de personas con discapacidad',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_3_a_5',
						nombre: 'Número de personas indígenas',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_3_a_5',
						nombre: 'Número de personas afrodescendientes',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_3_a_5',
						nombre: 'Número de personas migrantes',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_3_a_5',
						nombre: 'Número de personas en situación de calle',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_3_a_5',
						nombre: 'Número de personas que viven en albergues o instituciones',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'de_6_a_9',
				nombre: 'De 6 a 9 años',
				campos: [
					{
						id:'numero_mujeres_6_a_9',
						nombre: 'Número de niñas/mujeres participantes de 6 a 9 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_6_a_9',
						nombre: 'Número de niños/hombres participantes de 6 a 9 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_6_a_9',
						nombre: 'Número de personas de 6 a 9 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_6_a_9',
						nombre: 'Número de personas con discapacidad2',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_6_a_9',
						nombre: 'Número de personas indígenas2',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_6_a_9',
						nombre: 'Número de personas afrodescendientes2',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_6_a_9',
						nombre: 'Número de personas migrantes2',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_6_a_9',
						nombre: 'Número de personas en situación de calle2',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_6_a_9',
						nombre: 'Número de personas que viven en albergues o instituciones2',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'de_10_a_13',
				nombre: 'De 10 a 13 años',
				campos: [
					{
						id:'numero_mujeres_10_a_13',
						nombre: 'Número de niñas/mujeres participantes de 10 a 13 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_10_a_13',
						nombre: 'Número de niños/hombres participantes de 10 a 13 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_10_a_13',
						nombre: 'Número de personas de 10 a 13 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_10_a_13',
						nombre: 'Número de personas con discapacidad3',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_10_a_13',
						nombre: 'Número de personas indígenas3',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_10_a_13',
						nombre: 'Número de personas afrodescendientes3',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_10_a_13',
						nombre: 'Número de personas migrantes3',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_10_a_13',
						nombre: 'Número de personas en situación de calle3',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_10_a_13',
						nombre: 'Número de personas que viven en albergues o instituciones3',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'de_14_a_17',
				nombre: 'De 14 a 17 años',
				campos: [
					{
						id:'numero_mujeres_14_a_17',
						nombre: 'Número de niñas/mujeres participantes de 14 a 17 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_14_a_17',
						nombre: 'Número de niños/hombres participantes de 14 a 17 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_14_a_17',
						nombre: 'Número de personas de 14 a 17 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_14_a_17',
						nombre: 'Número de personas con discapacidad4',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_14_a_17',
						nombre: 'Número de personas indígenas4',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_14_a_17',
						nombre: 'Número de personas afrodescendientes4',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_14_a_17',
						nombre: 'Número de personas migrantes4',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_14_a_17',
						nombre: 'Número de personas en situación de calle4',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_14_a_17',
						nombre: 'Número de personas que viven en albergues o instituciones4',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'material_y_evidencia',
				nombre: 'Material y evidencia documental',
				campos: [
					{
						id:'material_didactico',
						nombre: 'Material didáctico o de apoyo empleado',
						tipo: 'ONE_CHECK_LAST_OPEN',
						multiple: true,
						opciones: [
							'Cartel infografía',
							'Presentación elaborada en la JDE',
							'Presentación elaborada en la JLE',
							'Presentación elaborada en DECEyEC',
							'Otras',
						]
					},
					{
						id:'archivos_evidencia',
						nombre: 'Adjuntar archivos de evidencia',
						tipo: 'OPEN',
					},
					{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN',
					}
				]
			}
		],
	},
	TALLERES: {
		id: 'talleres',
		nombre: 'Talleres concentrado nacional',
		nombre_lista: 'TALLERES',
		imagen: '',
		secciones: [
			{
				id: 'datos_generales',
				nombre: 'Datos generales',
				campos: [
					{
						id:'entidad',
						nombre: 'Entidad',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta ',
							'01. Aguascalientes',
							'02. Baja California',
							'03. Baja California Sur',
							'04. Campeche',
							'05. Coahuila de Zaragoza',
							'06. Colima',
							'07. Chiapas',
							'08. Chihuahua',
							'09. Ciudad de México',
							'10. Durango',
							'12. Guanajuato',
							'13. Guerrero',
							'14. Hidalgo',
							'15. Jalisco',
							'11. Estado de México',
							'16. Michoacán',
							'17. Morelos',
							'18. Nayarit',
							'19. Nuevo León',
							'20. Oaxaca',
							'21. Puebla',
							'22. Querétaro',
							'23. Quintana Roo',
							'24. San Luis Potosí',
							'25. Sinaloa',
							'26. Sonora',
							'27. Tabasco',
							'28. Tamaulipas',
							'29. Tlaxcala',
							'30. Veracruz',
							'31. Yucatán',
							'32. Zacatecas',
						]
					},
					{
						id:'junta_ejecutiva',
						nombre: 'Distrito Electoral Federal',
						obligatorio: true,
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'',// Para hacer mantener el formato como los demás registros
							'JDE01',
							'JDE02',
							'JDE03',
							'JDE04',
							'JDE05',
							'JDE06',
							'JDE07',
							'JDE08',
							'JDE09',
							'JDE10',
							'JDE11',
							'JDE12',
							'JDE13',
							'JDE14',
							'JDE15',
							'JDE16',
							'JDE17',
							'JDE18',
							'JDE19',
							'JDE20',
							'JDE21',
							'JDE22',
							'JDE23',
							'JDE24',
							'JDE25',
							'JDE26',
							'JDE27',
							'JDE28',
							'JDE29',
							'JDE30',
							'JDE31',
							'JDE32',
							'JDE33',
							'JDE34',
							'JDE35',
							'JDE36',
							'JDE37',
							'JDE38',
							'JDE39',
							'JDE40',
							'JDE41',
						]
					},
					// No vienen en el excel, pero si en el FORMS
					// {
					// 	id:'nombre_mspen',
					// 	nombre: 'Nombre de MSPEN responsable de la Mesa',
					// 	obligatorio: true,
					// 	tipo: 'OPEN',
					// },
					// {
					// 	id:'cargo_mspen',
					// 	nombre: 'Cargo de MSPEN responsable de la Mesa',
					// 	obligatorio: true,
					// 	tipo: 'ONE_CHECK_LAST_OPEN',
					// 	opciones: [
					// 		'VE',
					// 		'VS',
					// 		'VOE',
					// 		'VRFE',
					// 		'VCEYEC' ,
					// 		'JOSA',
					// 		'Otras',
					// 	]
					// },
					{
						id:'hora_finalizacion',
						nombre: 'Hora de finalización',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id:'fecha_taller',
						nombre: 'Fecha en la que se impartio el taller',
						obligatorio: true,
						tipo: 'DATE',
					},
					{
						id:'modalidad_taller',
						nombre: 'Modalidad del taller',
						obligatorio: true,
						tipo: 'ONE_CHECK',
						opciones: [
							'Virtual',
							'Presencial',
							'Híbrida',
						]
					},
					{
						id: 'nombre_escuela',
						nombre: 'Nombre de la escuela/institución',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id: 'ubicacion_escuela',
						nombre: 'Ubicación de la escuela/institución',
						obligatorio: true,
						tipo: 'OPEN',
					},
					{
						id:'tipo_escuela',
						nombre: 'Tipo de escuela/institución',
						tipo: 'ONE_CHECK_LAST_OPEN',
						opciones: [
							'Educación inicial o preescolar',
							'Escuela primaria',
							'Escuela secundaria',
							'Nivel medio superior',
							'Institución que atiende niñas, niños y adolescentes (especificar)',
							'Otras',
						]
					},
					{
						id: 'grupo_etario',
						nombre: 'Grupo etario participante en el taller',
						tipo: 'SELECT',
						opciones: [
							'Selecciona la respuesta',
							'3 a 5 años',
							'6 a 9 años',
							'10 a 13 años',
							'14 a 17 años',
						]
					}
				]
			}, {
				id: 'de_3_a_5',
				nombre: 'De 3 a 5 años',
				campos: [
					{
						id:'numero_mujeres_3_a_5',
						nombre: 'Número de niñas/mujeres participantes de 3 a 5 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_3_a_5',
						nombre: 'Número de niños/hombres participantes de 3 a 5 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_3_a_5',
						nombre: 'Número de personas de 3 a 5 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_3_a_5',
						nombre: 'Número de personas con discapacidad',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_3_a_5',
						nombre: 'Número de personas indígenas',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_3_a_5',
						nombre: 'Número de personas afrodescendientes',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_3_a_5',
						nombre: 'Número de personas migrantes',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_3_a_5',
						nombre: 'Número de personas en situación de calle',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_3_a_5',
						nombre: 'Número de personas que viven en albergues o instituciones',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'de_6_a_9',
				nombre: 'De 6 a 9 años',
				campos: [
					{
						id:'numero_mujeres_6_a_9',
						nombre: 'Número de niñas/mujeres participantes de 6 a 9 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_6_a_9',
						nombre: 'Número de niños/hombres participantes de 6 a 9 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_6_a_9',
						nombre: 'Número de personas de 6 a 9 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_6_a_9',
						nombre: 'Número de personas con discapacidad2',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_6_a_9',
						nombre: 'Número de personas indígenas2',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_6_a_9',
						nombre: 'Número de personas afrodescendientes2',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_6_a_9',
						nombre: 'Número de personas migrantes2',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_6_a_9',
						nombre: 'Número de personas en situación de calle2',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_6_a_9',
						nombre: 'Número de personas que viven en albergues o instituciones2',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'de_10_a_13',
				nombre: 'De 10 a 13 años',
				campos: [
					{
						id:'numero_mujeres_10_a_13',
						nombre: 'Número de niñas/mujeres participantes de 10 a 13 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_10_a_13',
						nombre: 'Número de niños/hombres participantes de 10 a 13 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_10_a_13',
						nombre: 'Número de personas de 10 a 13 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_10_a_13',
						nombre: 'Número de personas con discapacidad3',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_10_a_13',
						nombre: 'Número de personas indígenas3',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_10_a_13',
						nombre: 'Número de personas afrodescendientes3',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_10_a_13',
						nombre: 'Número de personas migrantes3',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_10_a_13',
						nombre: 'Número de personas en situación de calle3',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_10_a_13',
						nombre: 'Número de personas que viven en albergues o instituciones3',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'de_14_a_17',
				nombre: 'De 14 a 17 años',
				campos: [
					{
						id:'numero_mujeres_14_a_17',
						nombre: 'Número de niñas/mujeres participantes de 14 a 17 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_hombres_14_a_17',
						nombre: 'Número de niños/hombres participantes de 14 a 17 años',
						tipo: 'OPEN',
					},
					{
						id:'numero_indefinido_14_a_17',
						nombre: 'Número de personas de 14 a 17 años que respondieron "No me identifico con ninguno de los dos"',
						tipo: 'OPEN',
					},
					{
						id:'numero_discapacidad_14_a_17',
						nombre: 'Número de personas con discapacidad4',
						tipo: 'OPEN',
					},
					{
						id:'numero_indigenas_14_a_17',
						nombre: 'Número de personas indígenas4',
						tipo: 'OPEN',
					},
					{
						id:'numero_afrodecendientes_14_a_17',
						nombre: 'Número de personas afrodescendientes4',
						//nombre: 'Número de personas afrodescendientes4',
						tipo: 'OPEN',
					},
					{
						id:'numero_migrantes_14_a_17',
						nombre: 'Número de personas migrantes4',
						tipo: 'OPEN',
					},
					{
						id:'numero_calle_14_a_17',
						nombre: 'Número de personas en situación de calle4',
						tipo: 'OPEN',
					},
					{
						id:'numero_albergues_14_a_17',
						nombre: 'Número de personas que viven en albergues o instituciones4',
						tipo: 'OPEN',
					}
				]
			}, {
				id: 'material_y_evidencia',
				nombre: 'Material y evidencia documental',
				campos: [
					{
						id:'material_didactico',
						nombre: 'Material didáctico o de apoyo empleado',
						tipo: 'ONE_CHECK_LAST_OPEN',
						multiple: true,
						opciones: [
							'Cartel infografía',
							'Presentación elaborada en la JDE',
							'Presentación elaborada en la JLE',
							'Presentación elaborada en DECEyEC',
							'Otras',
						]
					},
					{
						id:'temas_abordados',
						nombre: 'Temas abordados en el taller',
						tipo: 'OPEN',
					},
					{
						id:'propuestas_de_formulacion',
						nombre: 'Propuestas de formulación de agendas',
						tipo: 'OPEN',
					},
					{
						id:'archivos_evidencia',
						nombre: 'Adjuntar archivos de evidencia',
						tipo: 'OPEN',
					},
					{
						id:'comentarios_observaciones',
						nombre: 'Comentarios y observaciones',
						tipo: 'OPEN',
					}
				]
			}
		],
	},
	
};
