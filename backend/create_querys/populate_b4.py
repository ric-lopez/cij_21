# -*- coding: utf-8 -*-
import csv

def is_valid(registro):
    nas = 0
    nas_max = len(registro) - 1
    for celda in registro:
        if(celda == 'NA' or celda == '' or celda == 'Sin respuesta'):
            nas += 1
    return nas != nas_max

def set_default_int_values(registro):
    values = [0,1,2,3,4,6,7]
    for x in values:
        if(registro[x] == 'NA' or registro[x] == ''):
            registro[x] = '0'
    return registro


file1 = open("BOLETA4.csv", 'r')
#file1 = open("boleta4_min.csv", 'r')
file2 = open("votante_b4.sql", 'w')
file3 = open("respuestas_b4_planeta.sql", 'w')
file4 = open("respuestas_b4_bienestar.sql", 'w')
file5 = open("respuestas_b4_derechos.sql", 'w')
file6 = open("respuestas_b4_trabajo.sql", 'w')
csvreader = csv.reader(file1, skipinitialspace=True)

'''
headers = next(csvreader)
i = 0
for h in headers:
    print(i, h)
    i+=1

'''
counter = 5213916
count_empty = 0
headers = next(csvreader)
head_valid = ['B4_1_CP_CALGLOB',
'B4_1_CP_TALAARB',
'B4_1_CP_MALANIM',
'B4_1_CP_CONTAGUA',
'B4_1_CP_BASDES',
'B4_1_CP_BASCALLES',
'B4_1_CP_NINGUNA',
'B4_3_CP_TRISTE',
'B4_3_CP_MIEDO',
'B4_3_CP_ABURRIDO',
'B4_3_CP_ENOJO',
'B4_3_CP_PREOCUPADO',
'B4_3_CP_TRANQUILO',
'B4_3_CP_PROTEGIDO',
'B4_3_CP_FELIZ',
'B4_4_CP_HABITOS',
'B4_4_CP_TIEMPO',
'B4_4_CP_AMIGOS',
'B4_4_CP_CASA',
'B4_4_CP_ESCUELA',
'B4_4_CP_DINERO',
'B4_4_CP_EMOCION',
'B4_4_CP_MUERTE',
'B4_4_CP_NINGUNO',
'B4_4_CP_OTRO',
'B4_5_CB_MAMA',
'B4_5_CB_PAPA',
'B4_5_CB_ABUELA',
'B4_5_CB_ABUELO',
'B4_5_CB_HERMANO',
'B4_5_CB_HERMANA',
'B4_5_CB_ALBERGUE',
'B4_5_CB_AMIG',
'B4_5_CB_VECIN',
'B4_5_CB_MASCOTA',
'B4_5_CB_MISMO',
'B4_5_CB_NADIE',
'B4_5_CB_OTRO',
'B4_6_CB_GOLPES',
'B4_6_CB_ENOJO',
'B4_6_CB_GRITOS',
'B4_6_CB_CASTIGO',
'B4_6_CB_RESPOPIN',
'B4_6_CB_ESCUCHAN',
'B4_6_CB_GOLPADUL',
'B4_6_CB_RESP_INT',
'B4_7_CB_VIOLESC',
'B4_7_CB_ACOSESC',
'B4_7_CB_DISCRIMIN',
'B4_7_CB_DESVIOL',
'B4_7_CB_POBREZA',
'B4_7_CB_ABUSOSEX',
'B4_7_CB_EDUCAC',
'B4_7_CB_NINGUNO',
'B4_7_CB_OTRO',
'B4_8_CB_INDIGE',
'B4_8_CB_AFRO',
'B4_8_CB_PIEL',
'B4_8_CB_EDAD',
'B4_8_CB_HABVESTIR',
'B4_8_CB_PESESTA',
'B4_8_CB_DINERO',
'B4_8_CB_RELIG',
'B4_8_CB_SEXUAL',
'B4_8_CB_PENSAR',
'B4_8_CB_DISCAP',
'B4_8_CB_LUGVIVE',
'B4_8_CB_ENFERMO',
'B4_8_CB_NOESCUELA',
'B4_8_CB_MUJER',
'B4_8_CB_HOMBRE',
'B4_8_CB_EMBARAZ',
'B4_8_CB_NINGUNA',
'B4_8_CB_OTRA',
'B4_9_CB_DESAPAR',
'B4_9_CB_INSEGMUJERES',
'B4_9_CB_ROBOCALLES',
'B4_9_CB_PRESDELIT',
'B4_9_CB_ALCODROGAS',
'B4_9_CB_VIOL_ABUSO',
'B4_9_CB_VIOL_ADULT',
'B4_9_CB_NINGUNO',
'B4_9_CB_OTRO',
'B4_10_DH_EJERC',
'B4_10_DH_ACCSERV',
'B4_10_DH_ALIMENT',
'B4_10_DH_CUIDARSE',
'B4_10_DH_VIVIEN',
'B4_10_DH_OTRO',
'B4_11_DH_EMBARAZO',
'B4_11_DH_SALEMOCIN',
'B4_11_DH_ANORBULIM',
'B4_11_DH_EJERCDEP',
'B4_11_DH_ALIMEN',
'B4_11_DH_EDUCSEX',
'B4_11_DH_NINGUNO',
'B4_11_DH_OTRO',
'B4_12_DH_BECAS',
'B4_12_DH_INSTALACIONES',
'B4_12_DH_EMOCION',
'B4_12_DH_OTRAENSENAR',
'B4_12_DH_CONVIVEN',
'B4_12_DH_ENSENOTRO',
'B4_12_DH_TOMARCUENTA',
'B4_12_DH_IGUAL',
'B4_12_DH_SEGESCUEL',
'B4_12_DH_OTRO',
'B4_13_DH_CLASES',
'B4_13_DH_TAREAS',
'B4_13_DH_INTERNET',
'B4_13_DH_LUGEST',
'B4_13_DH_RELAMIG',
'B4_13_DH_RECRDESC',
'B4_13_DH_PERSVIVEN',
'B4_14_DH_ESTUD',
'B4_14_DH_VIOLEN',
'B4_14_DH_SUELDO',
'B4_14_DH_ESTEREOTIPOS',
'B4_14_DH_NADA',
'B4_14_DH_OTRO',
'B4_15_DH_VIDJUEGOS',
'B4_15_DH_REDSOCIAL',
'B4_15_DH_TV',
'B4_15_DH_PARQUE',
'B4_15_DH_CASA',
'B4_15_DH_AMIGOS',
'B4_15_DH_FAMILIA',
'B4_15_DH_MUSLEER',
'B4_15_DH_NADA',
'B4_15_DH_OTRA',
'B4_16_DH_GOBIERNO',
'B4_16_DH_LEYES',
'B4_16_DH_TRABAJO',
'B4_16_DH_PARTICIPAR',
'B4_16_DH_PROBLEMAS',
'B4_16_DH_DENUNCIA',
'B4_16_DH_NINGUNO',
'B4_16_DH_OTRA',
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

claves = ['B4_17_SD',
'B4_18_SD',
'B4_19_SD',
'B4_20_SD',
'B4_21_SD',
'B4_22_SD']

for celdas in csvreader:
    if(is_valid(celdas)):
        celdas = set_default_int_values(celdas)
                                                                                                                                                                                                                                                         #query = 'INSERT INTO votante_b4(id,     id_participante,    id_estado,      distrito,    id_municipio,  municipio_vive,       sexo,          edad,         migrante,      migrante_mex     migrante_otro     afrodesc,       indigena,     lengua_ind,      cond_habitacion,  discapacidad,    id_casilla,       nombre_casilla,      tipo_boleta) VALUES ('+str(counter)+','+str(counter)+','+celdas[3]+', '+celdas[6]+','+celdas[2]+',"'+celdas[13]+'","'+celdas[4]+'",'+celdas[6]+',"'+celdas[38]+'","'+celdas[39]+'","'+celdas[41]+'","'+celdas[37]+'","'+celdas[33]+'","'+celdas[36]+'","'+celdas[11]+'","'+celdas[9]+'", '+celdas[1]+',"'+celdas[len(celdas)-1]+'",'+celdas[0]+');'
        query = 'INSERT INTO votante_b4(id, id_participante, id_estado, distrito, id_municipio, municipio_vive, sexo, edad, migrante, migrante_mex, migrante_otro, afrodesc, indigena, lengua_ind, cond_habitacion, discapacidad, id_casilla, nombre_casilla, tipo_boleta) VALUES ('+str(counter)+','+celdas[0]+','+celdas[4]+', '+celdas[6]+','+celdas[3]+',"'+celdas[14]+'","'+celdas[8]+'",'+celdas[7]+',"'+celdas[39]+'","'+celdas[40]+'","'+celdas[42]+'","'+celdas[38]+'","'+celdas[34]+'","'+celdas[37]+'","'+celdas[12]+'","'+celdas[10]+'",'+celdas[2]+',"'+celdas[len(celdas)-1]+'",'+celdas[1]+');'
        file2.write(query+'\n')
        print(counter, query)
        for clave in head_valid:
            k = headers.index(clave)
            if(celdas[k] != 'NA' and celdas[k] != ''):
                head_separate = headers[k].split('_')
                if head_separate[0] == "B4":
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
                    query_1 = 'INSERT INTO respuesta_b4_CP(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file3.write(query_1+'\n')
                    print(counter, query_1)
                elif(key[-2:] == "CB"):
                    query_1 = 'INSERT INTO respuesta_b4_CB(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file4.write(query_1+'\n')
                    print(counter, query_1)
                elif(key[-2:] == "DH"):
                    query_1 = 'INSERT INTO respuesta_b4_DH(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file5.write(query_1+'\n')
                    print(counter, query_1)
                else:
                    query_1 = 'INSERT INTO respuesta_b4_SD(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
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
