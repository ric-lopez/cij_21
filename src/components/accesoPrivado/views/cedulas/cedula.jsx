import React, { useEffect, useRef, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Card, Row, Container, Form, Button } from 'react-bootstrap';
import { getCedula, cleanErrorCedula, cleanSuccessCedula, updateMasive, getBase } from '../../../../actions/cedulaActions';
import { getBaseFormato } from '../../../../actions/accionActions';
import { formatos, formatosDeForms } from '../creacionAccion/formatos';
import { utils, read } from 'xlsx';
import Alert from '../alert';
import Spinner from 'react-bootstrap/Spinner';

const estados = [
    'Aguascalientes',
    'Baja California',
    'Baja California Sur',
    'Campeche',
    'Coahuila',
    'Colima',
    'Chiapas',
    'Chihuahua',
    'Ciudad de México',
    'Durango',
    'Guanajuato',
    'Guerrero',
    'Hidalgo',
    'Jalisco',
    'Estado de México',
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
    'Zacatecas'
  ];

const tiposCedula = [
    'Nacional',
    'Local'
];

const NO_SELECCIONADO = 'NO_SELECCIONADO';

const Cedula = () => {
    const { userInfo } = useSelector((state) => state.userLogin);
    const dispatch = useDispatch();

    const formatosKeys = Object.keys(formatos);
    formatosKeys.push(...Object.keys(formatosDeForms));
    const [ emptyCampos, setEmptyCampos] = useState(null);
    const [ errores, setErrores ] = useState({});
    const [form, setForm] = useState({});

    const accionCedula = useSelector((state) => state.accionCedula);
    const { error, success,loading } = accionCedula;
    useEffect(() => {
        if (error) {
            setTimeout(() => {
                dispatch(cleanErrorCedula());
            }, 5100);
        }
    }, [error]);

    useEffect(() => {
        if (emptyCampos) {
            setTimeout(() => {
                setEmptyCampos(null)
            }, 5100);
        }
    }, [emptyCampos]);

    useEffect(()=>{
        if (form.clave_entidad !== null) {
          setField('clave_entidad', null);
        }
    }, []);

    const checkForm = () => {
        let emptys = [];
        let new_error = {};
        if(userInfo.prioridad === 'local'){
            if(!form.formato || form.formato === NO_SELECCIONADO){
                emptys.push('formato');
                new_error.formato = 'error_formato';
            }
        }else{
            if(!form.prioridad || form.prioridad === 'Nacional' || form.prioridad === NO_SELECCIONADO){
                if(!form.prioridad || form.prioridad === NO_SELECCIONADO){
                    emptys.push('prioridad');
                    new_error.prioridad = 'error_prioridad';
                }
                if(!form.formato || form.formato === NO_SELECCIONADO){
                    emptys.push('formato');
                    new_error.formato = 'error_formato';
                }
            }
            if(form.prioridad === 'Local'){
                if(!form.formato || form.formato === NO_SELECCIONADO){
                    emptys.push('formato');
                    new_error.formato = 'error_formato';
                }
                if(!form.clave_entidad || form.clave_entidad === NO_SELECCIONADO){
                    emptys.push('clave_entidad');
                    new_error.clave_entidad = 'error_entidad';
                }
            }
        }
        return {vacios: emptys, new_errores: new_error};
    }

    const setField = (field, value) => {
        setForm({
            ...form,
            [field]: value,
        });
        if(!errores[field]){
            setErrores({
                ...errores,
                [field]: null
            })
        }
    }

    const submitHandler = async (e) => {
        const check_result = checkForm();
        if(check_result.vacios.length === 0){
            console.log(check_result);
            e.preventDefault();
            console.log(form);
            setErrores(check_result.new_errores);
            dispatch( getCedula(form) );
        }else{
            console.log(check_result);
            setEmptyCampos('Por favor llena todos los campos');
            setErrores(check_result.new_errores);
        }
    }

    const LoadingFile = () => {
        return (
          <div className='loader-container'>
            Descargando... 
            <br/> <br/>
            <Spinner animation="border" role="status" variant='info' size='lg'>
              <span className="visually-hidden">Descargando...</span>
            </Spinner>
          </div>
        );
      }

      const modulosNacionales = ['identificacion', 'registro_actos', 'registro_libro'];
  return (
    <Container fluid>
        <Row>
            <Card className='strpied-tabled-with-hover'>
                <Card.Header>
                    <Card.Title as='h4'>Descarga de cédulas</Card.Title>
                    <p className='card-category'>
                        Cédula de {userInfo.entidad}
                    </p>
                </Card.Header>
                <br/>
                {success && (
                <Alert variant="success">
                  ¡Cédula creada con exito!
                </Alert>
                )}
                { error && <Alert variant='danger'>{error}</Alert> }
                { emptyCampos && <Alert variant='danger'>{emptyCampos}</Alert>}

                {( loading ? <LoadingFile/> :
                <Form onSubmit={submitHandler}>
                { 
                    (userInfo.prioridad === 'admin' || userInfo.prioridad === 'ine' ?
                        <Form.Select
                            aria-label='Seleccina un tipo'
                            onChange={(event) => setField('prioridad', event.target.value)}
                            isInvalid={errores?.prioridad }
                        >
                            <option value={NO_SELECCIONADO}>
                            Selecciona un tipo
                            </option>
                            {
                            tiposCedula.map((opcion, index) => {
                                return (<option key={index} value={opcion}>
                                {opcion}
                                </option>)
                            })
                            }
                        </Form.Select>
                        : 
                        null
                    )
                }   
                    <br />
                    <Form.Select
                        aria-label='Seleccina un módulo'
                        onChange={(event) => setField('formato', event.target.value)}
                        isInvalid={errores?.formato}
                    >
                        <option value={NO_SELECCIONADO}>
                        Selecciona un módulo
                        </option>
                        {
                        formatosKeys.map((key, index) => {
                            const modulo = formatos[key] || formatosDeForms[key];
                            console.log(modulo.id);
                            // (modulo.id === 'identificacion' ?  : console.log('OTRO'))
                            return (modulosNacionales.includes(modulo.id) &&  (form.prioridad === 'Local' ||  userInfo.prioridad === 'local' )? null :
                            <option key={index} value={key}>
                                {modulo.nombre}
                            </option>)
                        })
                        }
                    </Form.Select>
                    <br />
                {
                    (userInfo.prioridad !== 'local' && form.prioridad === 'Local' ?
                    <Form.Select
                        aria-label='Selecciona el estado'
                        onChange={(event) => setField('clave_entidad', event.target.value)}
                        isInvalid={errores?.clave_entidad}
                    >
                    <option value={NO_SELECCIONADO}>
                        Selecciona un estado
                    </option>
                    {
                    estados.map((opcion, index) => {
                        return (<option key={index+1} value={index+1}>
                        {opcion}
                        </option>)
                    })
                    }
                    </Form.Select>
                    :
                        null
                    )
                }
                    <br />
                    <Button
                        onClick={(e) => submitHandler(e)}
                        color='primary'
                    >
                        Descarga Cédula
                    </Button>
                </Form>
                )}
                <br />
            </Card>
        </Row>
            {
                (userInfo.prioridad === 'admin' || userInfo.prioridad === 'ine') &&
                <div>
                    <CedulaBulkUploader />
                    <DescargaBase />
                </div>
            }
    </Container>
  )
}

const CedulaBulkUploader = () => {
    const formatosDeFormsKeys = Object.keys(formatosDeForms);
    const [formBulkUpdate, setFormBulkUpdate] = useState({});
    const [tipoSelected, setTipoSelected] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isExcelCorrect, setIsExcelCorrect] = useState(false);
    const [showError, setShowError] = useState(true);
    const fileRef = useRef(null);
    const [wbForms, setWbForms] = useState(null);
    const [excelFile, setExcelFile] = useState(false);
    const dispatch = useDispatch();

    const uploadedCedula = useSelector((state) => state.bulkUpdateCedula);
    const { error, success, loading } = uploadedCedula;

    const setBulkUpdateField = (field, value) => {
        setFormBulkUpdate({
            ...formBulkUpdate,
            [field]: value,
        });
        setTipoSelected(value !== NO_SELECCIONADO);
        // Reloading when selecting a new option
        if (fileRef?.current?.value) {
            fileRef.current.value = null;
        }
        setIsExcelCorrect(false);
    }

    const submitHandler = async (e) => {
        // TODO enviar los datos al backend con dispatch a una API del BackEnd.
        e.preventDefault();
        dispatch( updateMasive({formBulkUpdate, excelFile}));
    }

    const analyzeExcelFormat = async (excelFile) => {
        console.log(excelFile);
        const fileData = await excelFile.arrayBuffer();
        const workbook = read(fileData, {cellDates: true, dateNF:"dd/mm/yy"});
        const sheetnames = Object.keys(workbook.Sheets);

        let i = sheetnames.length;
        let data = {};
        while (i--) {
            const sheetname = sheetnames[i];
            data[sheetname] = utils.sheet_to_json(workbook.Sheets[sheetname],{header:1});
        }
        const cabecera = data[sheetnames[0]][1];
        const tipo = formBulkUpdate['tipo'];

        let indexCabeceraExcel = 0;
        let isValidFile = true;
        setIsUploading(true);
        const cedula = formatosDeForms[tipo];
        cedula?.secciones?.forEach(seccion => {
            seccion?.campos?.forEach(campo => {
                isValidFile = isValidFile && campo.nombre === cabecera[indexCabeceraExcel];
                indexCabeceraExcel+=1;
            });
        });
        setWbForms(workbook);
        setIsExcelCorrect(isValidFile);
        setShowError(isValidFile);
        setExcelFile(excelFile);
        //console.log(isValidFile);
    }

    useEffect(() => {
        if (success) {
            setIsExcelCorrect(false);
            setTimeout(() => {
                dispatch(cleanSuccessCedula());
            }, 5100);
        }
    }, [success]);

    useEffect(() => {
        if (error) {
            setTimeout(() => {
                dispatch(cleanSuccessCedula());
            }, 5100);
        }
    }, [error]);

    useEffect(() => {
        if (!showError) {
            setTimeout(() => {
                setShowError(true);
            }, 5100);
        }
    }, [showError]);

    useEffect(() => {
        if (isExcelCorrect) {
            // leer el excel para obtener la información.
            const sheetnames = Object.keys(wbForms.Sheets);
            let data = {};
            const sheetname = sheetnames[0];
            data[sheetname] = utils.sheet_to_json(wbForms.Sheets[sheetname],{header:1});
            // crear el paquete y guardarlo en el formBulkUpdate para enviarlo al backend cuando se haga el submit
            const cabeceras = data[sheetname][1];
            const tipo = formBulkUpdate['tipo'];
            const cedula = formatosDeForms[tipo];
            let ids = {};
            let values = {};
            cedula?.secciones?.forEach(seccion => {
                seccion?.campos?.forEach(campo => {
                    ids[campo.nombre] = campo.id;
                    values[campo.nombre] = {
                        multiple: campo.multiple,
                        opciones: campo.opciones
                    };
                });
            });
            //console.log(ids);
            let formList = [];
            for(let j=2; j<data[sheetname].length; j++){
                let rowForm = {}
                let row = data[sheetname][j];
                for(let i=0; i<row.length; i++){
                    let cabecera = cabeceras[i];
                    if (values[cabecera].opciones) {
                        if (values[cabecera].multiple) {
                            let multipleValuesArray = row[i].split(';');
                            multipleValuesArray = multipleValuesArray.filter(value => value !== '');
                            multipleValuesArray = multipleValuesArray.map(value => {
                                let index = values[cabecera].opciones.findIndex(option => option === value);
                                if (index < 0) {
                                    index = values[cabecera].opciones.length-1;
                                }
                                return index;
                            });
                            rowForm[ids[cabecera]] = multipleValuesArray.join(';');
                        } else {
                            rowForm[ids[cabecera]] = values[cabecera].opciones.findIndex(option => option === row[i].trim());
                        }
                    } else {
                        rowForm[ids[cabecera]] = row[i];
                    }
                }
                //console.log(rowForm);
                if(Object.keys(rowForm).length != 0){
                    formList.push(rowForm);
                }
                
            }
            formBulkUpdate.acciones = formList;
        }
        setIsUploading(false);

    }, [isExcelCorrect]);
    
    const UploadingFile = () => {
        return (
          <div className='loader-container'>
            <Spinner animation="border" role="status" variant='info' size='lg'>
              <span className="visually-hidden">Cargando...</span>
            </Spinner>
          </div>
        );
      }

    return (
        <Row>
            <Card className='strpied-tabled-with-hover'>
                <Card.Header>
                    <Card.Title as='h4'>Actualización de cédulas en masa</Card.Title>
                </Card.Header>
                <br/>
                {success && (
                <Alert variant="success">
                  ¡Cédula actualizada con exito!
                </Alert>
              )}
                {error && (<Alert variant="error">{error}</Alert>)}
                { !showError && <Alert variant='danger'>{"Archivo con formato invalido"}</Alert> }
                <Form onSubmit={submitHandler}>
                    <Form.Select
                        aria-label='Selecciona el tipo'
                        onChange={(event) => setBulkUpdateField('tipo', event.target.value)}
                        // isInvalid={}
                    >
                        <option value={NO_SELECCIONADO}>
                            Selecciona el tipo
                        </option>
                        {
                            formatosDeFormsKeys.map((opcion, index) => {
                                return (<option key={index+1} value={opcion}>
                                {formatosDeForms[opcion].nombre}
                                </option>)
                            })
                        }
                    </Form.Select>
                    <br />
                    {
                        tipoSelected && (
                            <Form.Group>
                                { (loading ? <UploadingFile/> :
                                <div>
                                <Form.Label>Agrega el archivo Excel con el formato correcto al tipo seleccionado.</Form.Label>
                                <Form.Control
                                    ref={fileRef}
                                    placeholder='Formato de excel .xlsx'
                                    type='file'
                                    accept='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                                    onChange={(event) => analyzeExcelFormat(event.target.files[0])}
                                    // isInvalid={}
                                />
                                <br />
                                <Button
                                    onClick={(e) => submitHandler(e)}
                                    color='primary'
                                    disabled={!isExcelCorrect || isUploading || loading}
                                >
                                    Actualizar Cédulas
                                </Button>
                                </div>
                                )}
                            </Form.Group>
                        )
                    }
                </Form>
                <br />
            </Card>
        </Row>
    );
}

const DescargaBase = () => {
    const formatosDeFormsKeys = Object.keys(formatosDeForms);
    const formatosKeys = Object.keys(formatos);
    const [formBase, setFormBase] = useState({});
    const [tipoSelected, setTipoSelected] = useState(false);
    const [ emptyCampos, setEmptyCampos] = useState(null);
    const [ errores, setErrores ] = useState({});
    const fileRef = useRef(null);
    const dispatch = useDispatch();

    const baseDescargada = useSelector((state) => state.downloadBase);
    const { error, success, loading } = baseDescargada;
    const baseFormatoDescargada = useSelector((state) => state.downloadBaseFormato);
    const { errorFormato, successFormato, loadingFormato } = baseFormatoDescargada;

    const setBaseField = (field, value) => {
        setFormBase({
            ...formBase,
            [field]: value,
        });
        if(!errores[field]){
            setErrores({
                ...errores,
                [field]: null
            })
        }else{
            setErrores({});
        }
        setTipoSelected(value !== NO_SELECCIONADO);
        // Reloading when selecting a new option
        if (fileRef?.current?.value) {
            fileRef.current.value = null;
        }
    }

    const submitHandler = async (e) => {
        // TODO enviar los datos al backend con dispatch a una API del BackEnd.
        console.log(tipoSelected);
        if(tipoSelected){
            e.preventDefault();
            console.log(formBase);
            setErrores({});
            if(formBase.formato === 'DEVOLUCION' || formBase.formato === 'TALLERES'){
                dispatch( getBase(formBase) );
            }else{
                dispatch( getBaseFormato(formBase) );
            }
        }else{
            setEmptyCampos('Por favor selecciona un tipo');
            setErrores({'formato': 'error_formato'});
        }
    }

    useEffect(() => {
        if (success) {
            setTimeout(() => {
                dispatch(cleanSuccessCedula());
            }, 5100);
        }
    }, [success]);

    useEffect(() => {
        if (error) {
            setTimeout(() => {
                dispatch(cleanSuccessCedula());
            }, 5100);
        }
    }, [error]);
    useEffect(() => {
        if (errorFormato) {
            setTimeout(() => {
                dispatch(cleanSuccessCedula());
            }, 5100);
        }
    }, [errorFormato]);

    
    const LoadingFile = () => {
        return (
          <div className='loader-container'>
            <Spinner animation="border" role="status" variant='info' size='lg'>
              <span className="visually-hidden">Cargando...</span>
            </Spinner>
          </div>
        );
      }

    const primeras_opciones = ['deliberacion', 'entregas', 'reuniones'];
    return (
        <Row>
            <Card className='strpied-tabled-with-hover'>
                <Card.Header>
                    <Card.Title as='h4'>Descarga de bases</Card.Title>
                </Card.Header>
                <br/>
                {success && (
                <Alert variant="success">
                  ¡Archivo descargado con exito!
                </Alert>
              )}
                {successFormato && (
                <Alert variant="success">
                  ¡Archivo descargado con exito!
                </Alert>
              )}
                {error && <Alert variant="danger">{error}</Alert>}
                {errorFormato && <Alert variant="danger">{errorFormato}</Alert>}
                { emptyCampos && <Alert variant='danger'>{emptyCampos}</Alert>}
                {( loading || loadingFormato ? <LoadingFile/> :
                <Form onSubmit={submitHandler}>
                    <Form.Select
                        aria-label='Selecciona el tipo'
                        onChange={(event) => setBaseField('formato', event.target.value)}
                        isInvalid={errores?.formato}
                    >
                        <option value={NO_SELECCIONADO}>
                            Selecciona el tipo
                        </option>
                        {
                            formatosKeys.map((opcion, index) => {
                                if(primeras_opciones.includes(formatos[opcion].id)){
                                    return (<option key={index+1} value={opcion}>
                                        {formatos[opcion].nombre}
                                        </option>)
                                }
                            })
                        }
                        {
                            formatosDeFormsKeys.map((opcion, index) => {
                                return (<option key={index+1} value={opcion}>
                                {formatosDeForms[opcion].nombre}
                                </option>)
                            })
                        }
                        {
                            formatosKeys.map((opcion, index) => {
                                if(!primeras_opciones.includes(formatos[opcion].id)){
                                    return (<option key={index+1} value={opcion}>
                                    {formatos[opcion].nombre}
                                    </option>)
                                }
                            })
                        }
                    </Form.Select>
                    <br />
                    <Button
                        onClick={(e) => submitHandler(e)}
                        color='primary'
                    >
                        Descarga Base
                    </Button>
                </Form>
                )}
                <br />
            </Card>
        </Row>
    );
}


export default Cedula