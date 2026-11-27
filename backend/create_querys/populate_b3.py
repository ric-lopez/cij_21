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


file1 = open("BOLETA3.csv", 'r')
#file1 = open("boleta3_min.csv", 'r')
file2 = open("votante_b3.sql", 'w')
file3 = open("respuestas_b3_planeta.sql", 'w')
file4 = open("respuestas_b3_bienestar.sql", 'w')
file5 = open("respuestas_b3_derechos.sql", 'w')
file6 = open("respuestas_b3_sociodemo.sql", 'w')
csvreader = csv.reader(file1, skipinitialspace=True)
counter = 2631810
count_empty = 0
headers = next(csvreader)

head_valid = ['B3_1_CP_CALGLOB',
        'B3_1_CP_TALAARB',
        'B3_1_CP_MALANIM',
        'B3_1_CP_CONTAGUA',
        'B3_1_CP_BASDES',
        'B3_1_CP_NINGUNA',
        'B3_3_CP_TRISTE',
        'B3_3_CP_MIEDO',
        'B3_3_CP_ABURRIDO',
        'B3_3_CP_ENOJO',
        'B3_3_CP_PREOCUPADO',
        'B3_3_CP_TRANQUILO',
        'B3_3_CP_PROTEGIDO',
        'B3_3_CP_FELIZ',
        'B3_3_CP_OTRA',
        'B3_4_CP_HABITO',
        'B3_4_CP_TIEMPO',
        'B3_4_CP_AMIGOS',
        'B3_4_CP_CASA',
        'B3_4_CP_ESCUELA',
        'B3_4_CP_DINERO',
        'B3_4_CP_EMOCION',
        'B3_4_CP_MUERTE',
        'B3_4_CP_NO_CAMBIOS',
        'B3_4_CP_OTRO',
        'B3_5_CB_MAMA',
        'B3_5_CB_PAPA',
        'B3_5_CB_ABUELA',
        'B3_5_CB_ABUELO',
        'B3_5_CB_HERMANO',
        'B3_5_CB_HERMANA',
        'B3_5_CB_ALBERGUE',
        'B3_5_CB_AMIG',
        'B3_5_CB_VECIN',
        'B3_5_CB_MASCOTA',
        'B3_5_CB_MISMO',
        'B3_5_CB_NADIE',
        'B3_5_CB_OTRO',
        'B3_6_CB_GOLPES',
        'B3_6_CB_ENOJO',
        'B3_6_CB_GRITOS',
        'B3_6_CB_CASTIGO',
        'B3_6_CB_RESPOPIN',
        'B3_6_CB_AMOR',
        'B3_6_CB_ESCUCHAN',
        'B3_6_CB_GOLPADUL',
        'B3_6_CB_RESP_INT',
        'B3_7_CB_VIOLESC',
        'B3_7_CB_ACOSESC',
        'B3_7_CB_DISCRIMIN',
        'B3_7_CB_DESVIOL',
        'B3_7_CB_POBREZA',
        'B3_7_CB_ABUSOSEX',
        'B3_7_CB_NINGUNO',
        'B3_7_CB_OTRO',
        'B3_8_CB_INDIGE',
        'B3_8_CB_AFRO',
        'B3_8_CB_PIEL',
        'B3_8_CB_EDAD',
        'B3_8_CB_HABVESTIR',
        'B3_8_CB_PESESTA',
        'B3_8_CB_DINERO',
        'B3_8_CB_ENFER',
        'B3_8_CB_RELIG',
        'B3_8_CB_PENSAR',
        'B3_8_CB_DISCAP',
        'B3_8_CB_LUGVIVE',
        'B3_8_CB_NINMUJER',
        'B3_8_CB_NINHOMBRE',
        'B3_8_CB_SEXUAL',
        'B3_8_CB_EMBARAZ',
        'B3_8_CB_NINGUNA',
        'B3_8_CB_OTRA',
        'B3_9_CB_ROBONI',
        'B3_9_CB_INSEGMUJERES',
        'B3_9_CB_ROBOINSEG',
        'B3_9_CB_ALCODROGAS', 
        'B3_9_CB_PRESIONDEL', 
        'B3_9_CB_VIOL_ABUSO',
        'B3_9_CB_VIOL_ADULT', 
        'B3_9_CB_NINGUNO', 
        'B3_9_CB_OTRO',
        'B3_10_DH_EJERC',
        'B3_10_DH_ACCSERV',
        'B3_10_DH_ALIMENT',
        'B3_10_DH_CUIDARSE',
        'B3_10_DH_VIVIEN',
        'B3_10_DH_NINGUNO',
        'B3_10_DH_OTRO',
        'B3_11_DH_EMBARAZO',
        'B3_11_DH_SALEMOCIN',
        'B3_11_DH_ANORBULIM', 
        'B3_11_DH_EJERCDEP',
        'B3_11_DH_HIGIENE',
        'B3_11_DH_EDUCSEX',
        'B3_11_DH_ALIMEN',
        'B3_11_DH_NINGUNO',
        'B3_11_DH_OTRO',
        'B3_12_DH_BECAS',
        'B3_12_DH_EMOCION',
        'B3_12_DH_EDCSEX',
        'B3_12_DH_OTRAENSENAR',
        'B3_12_DH_CONVIVEN',
        'B3_12_DH_ENSENOTRO',
        'B3_12_DH_TOMARCUENTA',
        'B3_12_DH_SINCAMBIO',
        'B3_13_DH_CLASES',
        'B3_13_DH_TAREAS',
        'B3_13_DH_INTERNET',
        'B3_13_DH_LUGEST',
        'B3_13_DH_RELAMIG',
        'B3_13_DH_RECRDESC',
        'B3_13_DH_PERSVIVEN',
        'B3_14_DH_ESTUD',
        'B3_14_DH_SUELDO',
        'B3_14_DH_JUGAR',
        'B3_14_DH_VIOLEN',
        'B3_14_DH_NADA',
        'B3_14_DH_OTRO',
        'B3_14_DH_RESPET',
        'B3_15_DH_VIDJUEGOS',
        'B3_15_DH_REDSOCIAL',
        'B3_15_DH_TV',
        'B3_15_DH_PARQUE',
        'B3_15_DH_CASA',
        'B3_15_DH_AMIGOS',
        'B3_15_DH_FAMILIA',
        'B3_15_DH_MUSLEER',
        'B3_15_DH_NADA',
        'B3_15_DH_OTRA',
        'B3_16_DH_GOBIERNO',
        'B3_16_DH_LEYES',
        'B3_16_DH_TRABAJO',
        'B3_16_DH_PARTICIPAR',
        'B3_16_DH_PROBLEMAS',
        'B3_16_DH_DENUNCIA',
        'B3_16_DH_NINGUNO',
        'B3_16_DH_OTRO',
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
        'ACT_DOMES']

claves = ['B3_17_SD',
'B3_18_SD',
'B3_19_SD',
'B3_20_SD',
'B3_21_SD',
'B3_22_SD']

for celdas in csvreader:
    if(is_valid(celdas)):
        celdas = set_default_int_values(celdas)
                                                                                                                                                                                                                                                                     #        id,      id_participante, id_estado,      distrito,   id_municipio, municipio_vive,        sexo,         edad,           migrante,     migrante_mex   migrante_otro     afrodesc,       indigena,         lengua_ind     cond_habitacion,  discapacidad,     id_casilla,      nombre_casilla,        tipo_boleta                             
        query = 'INSERT INTO votante_b3(id, id_participante, id_estado, distrito, id_municipio, municipio_vive, sexo, edad, migrante, migrante_mex, migrante_otro, afrodesc, indigena, lengua_ind, cond_habitacion, discapacidad, id_casilla, nombre_casilla, tipo_boleta) VALUES ('+str(counter)+','+celdas[0]+','+celdas[4]+', '+celdas[7]+','+celdas[3]+',"'+ celdas[14]+'","'+celdas[8]+'",'+celdas[5]+',"'+celdas[38]+'","'+celdas[39]+'","'+celdas[41]+'","'+celdas[37]+'","'+celdas[34]+'","'+celdas[36]+'","'+celdas[12]+'","'+celdas[10]+'", '+celdas[2]+',"'+celdas[len(celdas)-1]+'",'+celdas[1]+');'
        file2.write(query+'\n')
        print(counter, query)
        for clave in head_valid:
            k = headers.index(clave)
            if(celdas[k] != 'NA' and celdas[k] != ''):
                head_separate = headers[k].split('_')
                if head_separate[0] == "B3":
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
                    query_1 = 'INSERT INTO respuesta_b3_CP(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file3.write(query_1+'\n')
                    print(counter, query_1)
                elif(key[-2:] == "CB"):
                    query_1 = 'INSERT INTO respuesta_b3_CB(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file4.write(query_1+'\n')
                    print(counter, query_1)
                elif(key[-2:] == "DH"):
                    query_1 = 'INSERT INTO respuesta_b3_DH(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                    file5.write(query_1+'\n')
                    print(counter, query_1)
                else:
                    query_1 = 'INSERT INTO respuesta_b3_SD(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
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