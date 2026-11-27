import React, {forwardRef, useEffect, useState} from 'react';
import {Button, Col, Dropdown, Form, Row} from 'react-bootstrap';
import DropdownToggle from "react-bootstrap/DropdownToggle";
import DropdownMenu from "react-bootstrap/DropdownMenu";
import DropdownItem from "react-bootstrap/DropdownItem";

const Filtros = (props) => {
  const {
    preguntas,
    estados,
    onConsultar,
    tipoGrafica,
    onTipoGraficaChange,
    casillas,
    showAdditonalFilters,
    children,
  } = props;
  const [currentRangoEdad, setCurrentRangoEdad] = useState(undefined);
  const [currentPregunta, setCurrentPregunta] = useState(undefined);
  const [currentListPreguntas, setCurrentListPreguntas] = useState(undefined);
  const [currentEstado, setCurrentEstado] = useState(undefined);
  const [currentMunicipio, setCurrentMunicipio] = useState(undefined);
  const [currentDistrito, setCurrentDistrito] = useState(undefined);
  const [currentSexo, setCurrentSexo] = useState(undefined);
  const [edadesFiltros, setEdadesFiltros] = useState(undefined);
  const [currentEdad, setCurrentEdad] = useState(undefined);
  const [currentGrupoDePoblacion, setCurrentGrupoDePoblacion] = useState(undefined);
  const [currentCasilla, setCurrentCasilla] = useState(undefined);
  const [buttonLabel, setButtonLabel] = useState("Consultar");
  const [isSubmittedOnce, setIsSubmittedOnce] = useState(false);
  const [additionalFiltersUpdated, setAdditionalFiltersUpdated] = useState(false);
  const invalidOption = -1;

  const rangosEdad = [
    '3-a-5',
    '6-a-9',
    '10-a-13',
    '14-a-17',
  ];
  const edadesImg = {
    '3-a-5': '/assets/images/analisis/analisis_boton3-5.png',
    '6-a-9': '/assets/images/analisis/analisis_boton6-9.png',
    '10-a-13': '/assets/images/analisis/analisis_boton10-13.png',
    '14-a-17': '/assets/images/analisis/analisis_boton14-17.png',
  };
  const sexos = [
    {
      "id_sexo": "nina",
      "nombre_sexo": "Niña",
    },
    {
      "id_sexo": "nino",
      "nombre_sexo": "Niño",
    },
    {
      "id_sexo": "no_me_identifico",
      "nombre_sexo": "No me identifico con ninguno de los dos",
    },
    {
      "id_sexo": "otro",
      "nombre_sexo": "Otro",
    },
  ];
  const gruposDePoblacion = [
    {
      "id_grupo": "migrante",
      "nombre_grupo": "Migrante"
    },
    {
      "id_grupo": "afrodescendiente",
      "nombre_grupo": "Afrodescendiente"
    },
    {
      "id_grupo": "indigena",
      "nombre_grupo": "Indígena"
    },
    {
      "id_grupo": "discapacidad",
      "nombre_grupo": "Con discapacidad"
    },
    {
      "id_grupo": "casa_departamento",
      "nombre_grupo": "Viven en casa o departamento"
    },
    {
      "id_grupo": "calle",
      "nombre_grupo": "En situación de calle"
    },
    {
      "id_grupo": "albergue",
      "nombre_grupo": "Viven en albergues o instituciones"
    },
  ];
  const graficas = [
    {
      "id_grafica": "bars",
      "nombre_grafica": "Barras",
    },
    {
      "id_grafica": "pie",
      "nombre_grafica": "Pastel",
    },
    {
      "id_grafica": "table",
      "nombre_grafica": "Tabla",
    }
  ];

  const updateButtonLabel = () => {
    if (isSubmittedOnce && buttonLabel === "Consultar") {
      setButtonLabel("Actualizar");
    }
  };

  const edadesFiltrosOptions = (edad) => {
    const numberRange = (start, end) => {
      return new Array(end - start + 1).fill().map((d, i) => i + start);
    }
    switch (edad) {
      case '3-a-5':
        return numberRange(3, 5);
      case '6-a-9':
        return numberRange(6, 9);
      case '10-a-13':
        return numberRange(10, 13);
      case '14-a-17':
        return numberRange(14, 17);
    }
  };
  const selectRangoEdad = (rangoEdad) => {
    setCurrentPregunta(undefined);
    setCurrentListPreguntas(preguntas[rangoEdad]);
    setCurrentEdad(undefined);
    setEdadesFiltros(edadesFiltrosOptions(rangoEdad));
    setCurrentRangoEdad(rangoEdad);
    updateButtonLabel();
  }
  const selectPregunta = (idPregunta) => {
    const pregunta = currentListPreguntas?.find((preg) => preg.id_pregunta.toString() === idPregunta.toString());
    setCurrentPregunta(pregunta);
    updateButtonLabel();
  }
  const selectEstado = (idEstado) => {
    const estado = estados?.find((estado) => estado.id_estado.toString() === idEstado.toString());
    setCurrentDistrito(undefined);
    setCurrentMunicipio(undefined);
    setCurrentCasilla(undefined);
    setCurrentEstado(estado);
    updateButtonLabel();
  };
  const selectMunicipio = (idMunicipio) => {
    const municipio = currentDistrito?.municipios?.find((municipio) => municipio.id_municipio.toString() === idMunicipio.toString());
    setCurrentCasilla(undefined);
    setCurrentMunicipio(municipio);
    updateButtonLabel();
  };
  const selectDistrito = (idDistrito) => {
    const distrito = currentEstado?.distritos?.find((dist) => dist.id_distrito.toString() === idDistrito.toString());
    setCurrentMunicipio(undefined);
    setCurrentCasilla(undefined);
    setCurrentDistrito(distrito);
    updateButtonLabel();
  };
  const selectSexo = (idSexo) => {
    const sexo = sexos?.find((sex) => sex.id_sexo.toString() === idSexo.toString());
    setCurrentSexo(sexo);
    setAdditionalFiltersUpdated(true);
  };
  const selectEdad = (edad) => {
    setCurrentEdad(edad);
    setAdditionalFiltersUpdated(true);
  };
  const selectTipoGrafica = (tipoGrafica) => {
    onTipoGraficaChange(tipoGrafica);
  };
  const selectGrupoDePoblacion = (idGrupoDePoblacion) => {
    const grupoDePoblacion = gruposDePoblacion?.find((gpo) => gpo.id_grupo.toString() === idGrupoDePoblacion.toString());
    setCurrentGrupoDePoblacion(grupoDePoblacion);
    setAdditionalFiltersUpdated(true);
  };
  const selectCasilla = (idCasilla) => {
    const casilla = casillas?.find((cen) => cen.id_casilla.toString() === idCasilla.toString());
    setCurrentCasilla(casilla);
    setAdditionalFiltersUpdated(true);
  };

  const handleSubmit = () => {
    const filters = {
      rangoEdad: currentRangoEdad,
      idPregunta: currentPregunta?.id_pregunta,
      namePregunta: currentPregunta?.pregunta,
      idEstado: currentEstado?.id_estado,
      nameEstado: currentEstado?.nombre_estado,
      idMunicipio: currentMunicipio?.id_municipio,
      nameMunicipio: currentMunicipio?.nombre_municipio,
      idDistrito: currentDistrito?.id_distrito,
      nameDistrito: currentDistrito?.cabecera,
      idSexo: currentSexo?.id_sexo,
      nameSexo: currentSexo?.nombre_sexo,
      edad: currentEdad,
      idGrupoDePoblacion: currentGrupoDePoblacion?.id_grupo,
      nameGrupoDePoblacion: currentGrupoDePoblacion?.nombre_grupo,
      idCasilla: currentCasilla?.id_casilla,
      nameCasilla: currentCasilla?.nombre_casilla,
    };
    Object.keys(filters).forEach(key =>
      filters[key] =
        filters[key]?.toString() === invalidOption.toString() ?
          filters[key] = undefined :
          filters[key]);
    setIsSubmittedOnce(true);
    const callback = additionalFiltersUpdated ? undefined : cleanAdditionalFilters;
    onConsultar(filters, callback);
  };

  const cleanAdditionalFilters = () => { // TODO check why this is needed
    setCurrentSexo(undefined);
    setCurrentEdad(undefined);
    setCurrentGrupoDePoblacion(undefined);
    setCurrentCasilla(undefined);
    onTipoGraficaChange('bars');
  };

  const isConsultaDisabled = () => {
    return [undefined, invalidOption.toString()].includes(currentRangoEdad?.toString()) ||
      [undefined, invalidOption.toString()].includes(currentPregunta?.toString())
  };

  useEffect(() => {
    if (additionalFiltersUpdated && currentRangoEdad && currentPregunta) {
      handleSubmit();
      setAdditionalFiltersUpdated(false);
    }
  }, [additionalFiltersUpdated, currentRangoEdad, currentPregunta]);

  const DropdownTemplate = ({id, onSelect, label, items, withFilter}) => {
    const CustomMenu = forwardRef(
      ({children, style, className, 'aria-labelledby': labeledBy}, ref) => {
        const [value, setValue] = useState('');
        return (
          <div
            ref={ref}
            style={style}
            className={className}
            aria-labelledby={labeledBy}
          >
            <Form.Control
              autoFocus
              className="mx-3 my-2 w-auto"
              placeholder="Escribe para filtrar.."
              onChange={(e) => setValue(e.target.value)}
              value={value}
            />
            <ul className="list-unstyled">
              {React.Children.toArray(children).filter(
                (child) =>
                  !value || child.props.children.toLowerCase().includes(value.toLowerCase()),
              )}
            </ul>
          </div>
        );
      },
    );
    CustomMenu.displayName = "CustomDropdownMenu";
    return (
      <Dropdown id={id} onSelect={onSelect}>
        <div className="d-grid gap-2">
          <DropdownToggle className='btn btn-purple'>
            {label}
          </DropdownToggle>
        </div>
        {withFilter ?
          <DropdownMenu as={CustomMenu}>
            {items}
          </DropdownMenu> :
          <DropdownMenu>
            {items}
          </DropdownMenu>
        }
      </Dropdown>
    );
  }

  const Preguntas = () => (
    <DropdownTemplate
      id={"dropdown-preguntas"}
      onSelect={selectPregunta}
      label={currentPregunta ? currentPregunta.pregunta : "Selecciona una pregunta"}
      items={
        currentListPreguntas?.map((pregunta, index) => {
          return (
            <DropdownItem key={index} eventKey={pregunta.id_pregunta}>
              {pregunta.pregunta}
            </DropdownItem>
          );
        })
      }
      withFilter/>
  );

  const Estados = () => (
    <DropdownTemplate
      id={"dropdown-estados"}
      onSelect={selectEstado}
      label={currentEstado ? currentEstado.nombre_estado : "Selecciona un estado"}
      items={
        estados?.map((estado, index) => {
          return (
            <DropdownItem key={index} eventKey={estado.id_estado}>
              {estado.nombre_estado}
            </DropdownItem>
          );
        })
      }
      withFilter/>
  );

  const Municipios = () => (
    <DropdownTemplate
      id={"dropdown-municipios"}
      onSelect={selectMunicipio}
      label={currentMunicipio ? currentMunicipio.nombre_municipio : "Selecciona un municipio"}
      items={
        currentDistrito?.municipios?.map((municipio, index) => {
          return (
            <DropdownItem key={index} eventKey={municipio.id_municipio}>
              {municipio.nombre_municipio}
            </DropdownItem>
          );
        })
      }/>
  );

  const Distritos = () => (
    <DropdownTemplate
      id={"dropdown-distritos"}
      onSelect={selectDistrito}
      label={currentDistrito ?
        `Distrito ${currentDistrito.id_distrito}: ${currentDistrito.cabecera || ''}` :
        "Selecciona un distrito"}
      items={
        currentEstado?.distritos?.map((distrito, index) => {
          const itemLabel = `Distrito ${distrito.id_distrito}: ${distrito.cabecera || ''}`;
          return (
            <DropdownItem key={index} eventKey={distrito.id_distrito}>
              {itemLabel}
            </DropdownItem>
          );
        })
      }
      withFilter/>
  );

  const Casillas = () => (
    <DropdownTemplate
      id={"dropdown-casillas"}
      onSelect={selectCasilla}
      label={currentCasilla ? currentCasilla.nombre_casilla : "Selecciona una casilla"}
      items={
        casillas?.map((casilla, index) => {
          return (
            <DropdownItem key={index} eventKey={casilla.id_casilla}>
              {casilla.nombre_casilla}
            </DropdownItem>
          );
        })
      }
      withFilter/>
  );

  const Sexos = () => (
    <DropdownTemplate
      id={"dropdown-sexos"}
      onSelect={selectSexo}
      label={currentSexo ? currentSexo.nombre_sexo : "Filtrar por sexo"}
      items={
        sexos?.map((sexo, index) => {
          return (
            <DropdownItem key={index} eventKey={sexo.id_sexo}>
              {(currentRangoEdad === "14-a-17" ? (sexo.nombre_sexo === "Niño" ? sexo.nombre_sexo + '-Hombre' : (sexo.nombre_sexo === "Niña" ? sexo.nombre_sexo + '-Mujer' : sexo.nombre_sexo)) : sexo.nombre_sexo)}
            </DropdownItem>
          );
        })
      }/>
  );

  const Edades = () => (
    <DropdownTemplate
      id={"dropdown-edades"}
      onSelect={selectEdad}
      label={currentEdad || "Filtrar por edad"}
      items={
        edadesFiltros?.map((edadFiltro, index) => {
          return (
            <DropdownItem key={index} eventKey={edadFiltro}>
              {edadFiltro}
            </DropdownItem>
          );
        })
      }/>
  );

  const Graficas = () => {
    let label = "Tipo de gráfica";
    if (tipoGrafica) {
      const grafica = graficas.find(gra => gra.id_grafica === tipoGrafica);
      if (grafica) {
        label = grafica.nombre_grafica;
      }
    }
    return (
      <DropdownTemplate
        id={"dropdown-graficas"}
        onSelect={selectTipoGrafica}
        label={label}
        items={
          graficas?.map((grafica, index) => {
            return (
              <DropdownItem key={index} eventKey={grafica.id_grafica}>
                {grafica.nombre_grafica}
              </DropdownItem>
            );
          })
        }/>
    );
  };

  const GruposDePoblacion = () => (
    <DropdownTemplate
      id={"dropdown-grupos-de-poblacion"}
      onSelect={selectGrupoDePoblacion}
      label={currentGrupoDePoblacion ? currentGrupoDePoblacion.nombre_grupo : "Grupo de población"}
      items={
        gruposDePoblacion?.map((grupoDePoblacion, index) => {
          return (
            <DropdownItem key={index} eventKey={grupoDePoblacion.id_grupo}>
              {grupoDePoblacion.nombre_grupo}
            </DropdownItem>
          );
        })
      }/>
  );

  return (
    <div id='analisis-filtros' className={`container pt-3 section-introduccion`}>
      <Row>
        <Col xs={12} className='label-rango text-justify '>
          <p className='text-justify fw-bolder'>
            Selecciona el rango de edad
          </p>
        </Col>
      </Row>
      <Row className='vertical-children analisis'>
        {
          rangosEdad.map((rangoEdad, index) =>
            <Col key={index} className={`py-2 ${rangoEdad === currentRangoEdad ? 'selected' : ''}`} xs={6} sm={3}>
              <a onClick={() => {
                selectRangoEdad(rangoEdad)
              }}>
                <img
                  src={edadesImg[rangoEdad]}
                  className={`img-edades d-inline-block align-top img-fluid shadow-4 `}
                  loading='lazy'
                  alt={rangoEdad}/>
              </a>
            </Col>
          )
        }
      </Row>
      {currentRangoEdad ?
        (
          <React.Fragment>
            <Row className='vertical-children analisis'>
              <Col className='py-2' xs={12}>
                <Preguntas/>
              </Col>
            </Row>
            <Row className='vertical-children analisis'>
              <Col xs={12} md={4} className={'py-4'}>
                <Estados/>
              </Col>
              <Col xs={12} md={4} className={'py-4'}>
                <Distritos/>
              </Col>
              <Col xs={12} md={4} className={'py-4'}>
                <Municipios/>
              </Col>
            </Row>
            <Row className='px-3 vertical-children analisis'>
              <Col xs={0} md={3}/>
              <Col xs={12} md={6} className='d-grid gap-2'>
                <Button type='button' disabled={isConsultaDisabled()}
                        onClick={() => handleSubmit()}>
                  {buttonLabel}
                </Button>
              </Col>
              <Col xs={0} md={3}/>
            </Row>
          </React.Fragment>
        ) : null
      }
      {children}
      {showAdditonalFilters ?
        (
          <React.Fragment>
            <Row className='vertical-children analisis'>
              <Col xs={6} md={4} className={'py-4'}>
                <Sexos/>
              </Col>
              <Col xs={6} md={4} className={'py-4'}>
                <Edades/>
              </Col>
              <Col xs={6} md={4} className={'py-4'}>
                <Graficas/>
              </Col>
              <Col xs={6} md={4} className={'py-4'}>
                <GruposDePoblacion/>
              </Col>
              <Col xs={12} md={4} className={'py-4'}>
                <Casillas/>
              </Col>
            </Row>
          </React.Fragment>
        ) : null
      }
    </div>
  );
};

export default Filtros;