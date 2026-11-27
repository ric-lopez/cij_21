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


file1 = open("BOLETA1.csv", 'r')
#file1 = open("boleta1_min.csv", 'r')
file2 = open("votante_b1.sql", 'w')
file3 = open("respuestas_b1.sql", 'w')
csvreader = csv.reader(file1, skipinitialspace=True)
counter = 1
count_empty = 0
headers = next(csvreader)
head_valid = ['B1_1_CP', 'B1_3_CP_SOLO','B1_3_CP_TRISTE','B1_3_CP_FELIZ','B1_3_CP_CANS','B1_3_CP_ENOJ','B1_3_CP_MIEDO','B1_3_CP_ABURR','B1_4_CP','B1_5_CB','B1_6_CB','B1_7_CB','B1_8_CB','B1_9_DH','B1_11_DH_CASA_M','B1_11_DH_CASA_P','B1_11_DH_CASA_N','B1_11_DH_PARQ_M','B1_11_DH_PARQ_P','B1_11_DH_PARQ_N','B1_11_DH_CEL_M','B1_11_DH_CEL_P','B1_11_DH_CEL_N','B1_11_DH_CALLE_M','B1_11_DH_CALLE_P','B1_11_DH_CALLE_N','B1_11_DH_OTRO_M','B1_11_DH_OTRO_P','B1_11_DH_OTRO_N', 'CON_TRABAJO', 'SI_PAGO_TRAB', 'OBLIG_TRAB', 'ASIST_ESCUELA', 'CLASES_TEL', 'CLASES_RADIO', 'CLASES_TV', 'CLASES_CEL', 'CLASES_PRESC', 'CLASES_CUADER', 'CLASES_OTRO', 'ACT_DOMES']
#head_valid = ['CON_TRABAJO', 'SI_PAGO_TRAB', 'OBLIG_TRAB', 'ASIST_ESCUELA', 'CLASES_TEL', 'CLASES_RADIO', 'CLASES_TV', 'CLASES_CEL', 'CLASES_PRESC', 'CLASES_CUADER', 'CLASES_OTRO']
claves = ['B1_12_SD',
'B1_13_SD',
'B1_14_SD',
'B1_15_SD',
'B1_16_SD',
'B1_17_SD'
]

for celdas in csvreader:
    if(is_valid(celdas)):
        celdas = set_default_int_values(celdas)
        query = 'INSERT INTO votante_b1(id, id_participante, id_estado, distrito, id_municipio, municipio_vive, sexo, edad, migrante, migrante_mex, migrante_otro, afrodesc, indigena, lengua_ind, cond_habitacion, discapacidad, id_casilla, nombre_casilla, tipo_boleta) VALUES ('+str(counter)+','+celdas[0]+','+celdas[4]+', '+celdas[6]+','+celdas[3]+',"'+celdas[15]+'","'+celdas[8]+'",'+celdas[7]+',"'+celdas[38]+'","'+celdas[40]+'","'+celdas[42]+'","'+celdas[37]+'","'+celdas[34]+'","'+celdas[36]+'","'+celdas[12]+'","'+celdas[10]+'", '+celdas[2]+',"'+celdas[87]+'",'+celdas[1]+');'
        file2.write(query+'\n')
        print(counter, query)
        for clave in head_valid:
            k = headers.index(clave)
            if(celdas[k] != 'NA' and celdas[k] != ''):
                head_separate = headers[k].split('_')
                if head_separate[0] == "CLASES":
                    key = claves[1]
                elif head_separate[0] == "B1":
                    key = head_separate[0]+'_'+head_separate[1]+'_'+head_separate[2]
                elif head_separate[0] == "ASIST":
                    key = claves[0]
                elif head_separate[0] == "CON":
                    key = claves[2]
                elif head_separate[0] == "OBLIG":
                    key = claves[3]
                elif head_separate[0] == "SI":
                    key = claves[4]
                elif head_separate[0] == "ACT":
                    key = claves[5]
                    
                query_1 = 'INSERT INTO respuesta_b1(respuesta, id_pregunta, id_votante) VALUES ("'+celdas[k]+'", "'+key+'",'+str(counter)+');'
                file3.write(query_1+'\n')
                print(counter, query_1)

        counter += 1
    else:
        count_empty +=1
        #print(count_empty)

file1.close()
file2.close()
file3.close()