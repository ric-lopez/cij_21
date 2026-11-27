# -*- coding: utf-8 -*-
import csv

def is_valid(registro):
    nas = 0
    nas_max = len(registro) - 1
    for celda in registro:
        if(celda == 'NA' or celda == ''):
            nas += 1
    return nas != nas_max

def set_default_int_values(registro):
    values = [0,1,2,3,5,6]
    for x in values:
        if(registro[x] == 'NA' or registro[x] == ''):
            registro[x] = '0'
    return registro

#file1 = open("boleta2_min.csv", 'r')
file1 = open("BOLETA2.csv", 'r')
file2 = open("demo_votante_b2.sql", 'w')
file3 = open("demo_respuestas_b2_planeta.sql", 'w')
file4 = open("demo_respuestas_b2_bienestar.sql", 'w')
file5 = open("demo_respuestas_b2_derechos.sql", 'w')
file6 = open("demo_respuestas_b2_sociodemo.sql", 'w')
csvreader = csv.reader(file1, skipinitialspace=True)
counter = 1
count_empty = 0
headers = next(csvreader)
head_valid = ['B2_1_CP_ADULT',
        'B2_1_CP_AUTORI',
        'B2_1_CP_MTROS',
        'B2_1_CP_NINS',
        'B2_1_CP_CIENTIF',
        'B2_1_CP_OTR',
        'B2_2_CP_PLANTAS',
        'B2_2_CP_ANIMALES',
        'B2_2_CP_AGUA',
        'B2_2_CP_REDUCIR',
        'B2_2_CP_SEPARAR',
        'B2_2_CP_OTRO',
        'B2_4_CP_TRISTE',
        'B2_4_CP_MIEDO',
        'B2_4_CP_ABURRID',
        'B2_4_CP_ENOJO',
        'B2_4_CP_PREOCUPAD',
        'B2_4_CP_TRANQUIL',
        'B2_4_CP_PROTEGID',
        'B2_4_CP_FELIZ',
        'B2_4_CP_SOLO',
        'B2_5_CB_MAMA',
        'B2_5_CB_PAPA',
        'B2_5_CB_ABUELA',
        'B2_5_CB_ABUELO',
        'B2_5_CB_HERMANA',
        'B2_5_CB_HERMANO',
        'B2_5_CB_OTRO',
        'B2_6_CB_NO_PEGAR',
        'B2_6_CB_NO_GRITAR',
        'B2_6_CB_PLATICA',
        'B2_6_CB_RESPET',
        'B2_6_CB_NO_PELEA',
        'B2_6_CB_QUIERAN',
        'B2_6_CB_OTRO',
        'B2_7_CB_PIEL',
        'B2_7_CB_PESEST',
        'B2_7_CB_INDIGENA',
        'B2_7_CB_AFRO',
        'B2_7_CB_EDAD',
        'B2_7_CB_DISCAP',
        'B2_7_CB_CALLE',
        'B2_7_CB_MIGRAN',
        'B2_7_CB_RELIG',
        'B2_7_CB_ALBER',
        'B2_7_CB_POBRE',
        'B2_7_CB_NINGUNA',
        'B2_7_CB_OTRA',
        'B2_8_CB_ROBONI',
        'B2_8_CB_DROGA',
        'B2_8_CB_CONTRALEY',
        'B2_8_CB_ROBOCALLE',
        'B2_8_CB_DESCUIDO',
        'B2_8_CB_NINGUNO',
        'B2_8_CB_OTRO',
        'B2_9_DH_SANO',
        'B2_9_DH_EJERC',
        'B2_9_DH_DOCTOR',
        'B2_9_DH_CUBREBOCAS',
        'B2_9_DH_OTRO',
        'B2_10_DH_APRENDER',
        'B2_10_DH_TAREA',
        'B2_10_DH_BECAS',
        'B2_10_DH_CONVDISCAP',
        'B2_10_DH_OPINAR',
        'B2_10_DH_TRANQ',
        'B2_10_DH_COMPU',
        'B2_10_DH_DEPOR',
        'B2_10_DH_ABURRIDO',
        'B2_10_DH_AMIGOS',
        'B2_10_DH_RECREO',
        'B2_11_DH_RESPCOST',
        'B2_11_DH_VIOLEN',
        'B2_11_DH_SALUD',
        'B2_11_DH_CONVIVIR',
        'B2_11_DH_ESCUELOA',
        'B2_11_DH_JUGAR',
        'B2_11_DH_ESCUCHEN',
        'B2_11_DH_PROTEC',
        'B2_11_DH_INTER',
        'B2_11_DH_NINGUNO',
        'B2_12_DH_CASA',
        'B2_12_DH_PARQUE',
        'B2_12_DH_PATIO',
        'B2_12_DH_CELULAR',
        'B2_12_DH_CALLE',
        'B2_12_DH_OTRO',
        'B2_13_DH_DERECHOS',
        'B2_13_DH_PROBLEM',
        'B2_13_DH_CONSEJO',
        'B2_13_DH_AUTORI',
        'ASIST_ESCUELA',
        'CLASES_TEL',
        'CLASES_TV',
        'CLASES_PRESC',
        'CLASES_RADIO',
        'CLASES_CEL',
        'CLASES_CUADER',
        'CLASES_OTRO',
        'CON_TRABAJO',
        'SI_PAGO_TRAB',
        'OBLIG_TRAB',
        'ACT_DOMES'
        ]
claves = ['B2_14_SD',
'B2_15_SD',
'B2_16_SD',
'B2_17_SD',
'B2_18_SD',
'B2_19_SD'
]
for celdas in csvreader:
    if(is_valid(celdas)):
        celdas = set_default_int_values(celdas)
                                                                                                                                                                                                                                                                        #                 id,     id_participante,  id_estado,      distrito, id_municipio,  municipio_vive,       sexo,         edad,         migrante,       migrante_mex,  migrante_otro,       afrodesc,       indigena,      lengua_ind,    cond_habitacion,   discapacidad,    id_casilla,    nombre_casilla,     tipo_boleta)
        query = 'INSERT INTO votante_b2(id, id_participante, id_estado, distrito, id_municipio, municipio_vive, sexo, edad, migrante, migrante_mex, migrante_otro, afrodesc, indigena, lengua_ind, cond_habitacion, discapacidad, id_casilla, nombre_casilla, tipo_boleta) VALUES ('+str(counter)+','+celdas[0]+','+celdas[3]+', '+celdas[5]+','+celdas[2]+',"'+celdas[14]+'","'+celdas[7]+'",'+celdas[6]+',"'+celdas[37]+'","'+celdas[39]+'","'+celdas[41]+'","'+celdas[36]+'","'+celdas[33]+'","'+celdas[35]+'","'+celdas[11]+'","'+celdas[9]+'",'+celdas[2]+',"'+celdas[len(celdas)-1]+'",2);'
        file2.write(query+'\n')
        print(counter, query)
        
        for clave in head_valid:
            k = headers.index(clave)
            if(celdas[k] != 'NA'):
                head_separate = headers[k].split('_')
                if head_separate[0] == "B2":
                    key = head_separate[0]+'_'+head_separate[1]+'_'+head_separate[2]
                elif head_separate[0] == "ASIST":
                    key = claves[0]
                elif head_separate[0] == "CLASES":
                    key = claves[1]
                elif head_separate[0] == "CON":
                    key = claves[2]
                elif head_separate[0] == "OBLIG":
                    key = claves[3]
                elif head_separate[0] == "SI":
                    key = claves[4]
                elif head_separate[0] == "ACT":
                    key = claves[5]

                if(key[-2:] == "CP"):
                    query_1 = 'INSERT INTO respuesta_b2_CP(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file3.write(query_1+'\n')
                    print(counter, query_1)
                elif(key[-2:] == "CB"):
                    query_1 = 'INSERT INTO respuesta_b2_CB(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file4.write(query_1+'\n')
                    print(counter, query_1)
                elif(key[-2:] == "DH"):
                    query_1 = 'INSERT INTO respuesta_b2_DH(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file5.write(query_1+'\n')
                    print(counter, query_1)
                else:
                    query_1 = 'INSERT INTO respuesta_b2_TR(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file6.write(query_1+'\n')
                    print(counter, query_1)

        counter += 1
    else:
        count_empty +=1
        #print(count_empty)

file1.close()
file2.close()
file3.close()
file4.close()
file5.close()
file6.close()