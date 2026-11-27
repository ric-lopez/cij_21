import React, {createRef, useEffect, useState} from 'react'
import SectionContainer from '../sectionContainer';
import Filtros from './Filtros';
import "./analisis.css";
import {useDispatch, useSelector} from "react-redux";
import {getEstados, getPreguntas, getResult} from "../../../../actions/analisisActions";
import Grafica from "./Grafica";
import Spinner from 'react-bootstrap/Spinner';
import {Col, Container, Row} from 'react-bootstrap';
import {ArrowDownCircle, ArrowLeftCircle, FileText } from "react-bootstrap-icons";
import Popup from '../../structure/popup';
import { Document, Page } from 'react-pdf';
//import TutorialModalContent from './tutorialModal/tutorialModalContent';

const Analisis = () => {
  const printRef = createRef();
  const [showNota, setShowNota] = useState(false);
  const preguntasList = useSelector(state => state.preguntasList);
  const {preguntas, loadingPreguntas, successPreguntas, errorPreguntas} = preguntasList;
  const estadosList = useSelector(state => state.estadosList);
  const {estados, loadingEstados, successEstados, errorEstados} = estadosList;
  const analisisResult = useSelector(state => state.analisisResult);
  const {result, loadingResult, successResult, errorResult} = analisisResult;
  const [showGrafica, setShowGrafica] = useState(false);
  const [currentTipoGrafica, setCurrentTipoGrafica] = useState("bars");
  const [showAdditonalFilters, setShowAdditonalFilters] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [currentPregunta, setCurrentPregunta] = useState(false);
  const [submittedFilters, setSubmittedFilters] = useState(undefined);
  // const [showTutorialModal, setShowTutorialModal] = useState(false);
  const dispatch = useDispatch();

  // useEffect(() => {
  //   if( !localStorage.getItem('ingresoAnalisis') ){
  //     setShowTutorialModal(true);
  //     localStorage.setItem('ingresoAnalisis',1);
  //   } else {
  //     setShowTutorialModal(false);
  //   }
  // }, []);

  useEffect(() => {
    if (!preguntas && !loadingPreguntas && successPreguntas === undefined && errorPreguntas === undefined) {
      dispatch(getPreguntas());
    }
  }, [preguntas, loadingPreguntas, successPreguntas, errorPreguntas]);

  useEffect(() => {
    if (preguntas && !loadingPreguntas && successPreguntas) {
      console.log("Preguntas fetched");
    }
  }, [preguntas, loadingPreguntas, successPreguntas]);

  useEffect(() => {
    if (!preguntas && !loadingPreguntas && errorPreguntas) {
      console.error("Preguntas fetch error", errorPreguntas);
    }
  }, [preguntas, loadingPreguntas, errorPreguntas]);

  useEffect(() => {
    if (!estados && !loadingEstados && successEstados === undefined && errorEstados === undefined) {
      dispatch(getEstados());
    }
  }, [estados, loadingEstados, successEstados, errorEstados]);

  useEffect(() => {
    if (estados && !loadingEstados && successEstados) {
      console.log("Estados fetched");
      estados.forEach(estado => {
        const {distritos} = estado;
        distritos.forEach(distrito => {
          distrito.municipios?.sort(
            (a, b) => {
              if (a.nombre_municipio < b.nombre_municipio) {
                return -1;
              }
              if (a.nombre_municipio > b.nombre_municipio) {
                return 1;
              }
              return 0;
            }
          );
        })
      });
    }
  }, [estados, loadingEstados, successEstados]);

  useEffect(() => {
    if (!estados && !loadingEstados && errorEstados) {
      console.error("Estados fetch error", errorEstados);
    }
  }, [estados, loadingEstados, errorEstados]);

  useEffect(() => {
    if (result && !loadingResult && successResult) {
      setShowGrafica(true);
      setShowAdditonalFilters(true);
      setShowLoading(false);
      setTimeout(() => {
        document.querySelector('#analisis-grafica').scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);
    }
  }, [result, loadingResult, successResult]);

  useEffect(() => {
    if (!result && !loadingResult && errorResult) {
      console.error("Result fetch error", errorResult);
    }
  }, [result, loadingResult, errorResult]);

  const onTipoGraficaChange = (tipoGrafica) => {
    setCurrentTipoGrafica(tipoGrafica);
  }

  const onConsultar = (filters, afterSavingCallback) => {
    setShowAdditonalFilters(false);
    dispatch(getResult(filters));
    const {rangoEdad, idPregunta} = filters;
    const pregunta = preguntas[rangoEdad]?.find((preg) => preg.id_pregunta.toString() === idPregunta.toString());
    setCurrentPregunta(pregunta);
    setShowLoading(true);
    if (typeof afterSavingCallback === 'function') {
      afterSavingCallback();
    }
    setSubmittedFilters(filters);
  }

  const deletePdfTextContent = () => {
    setTimeout(() => {
      let element = document.querySelector('.react-pdf__Page__textContent');
      while (element) {
        element.parentNode.removeChild(element);
        element = document.querySelector('.react-pdf__Page__textContent');
      }
    }, 100);
  }

  const GraficaLoading = () => {
    return (
      <div className='loader-container'>
        <Spinner animation="border" role="status" variant='info' size='lg'>
          <span className="visually-hidden">Cargando...</span>
        </Spinner>
      </div>
    );
  }

  const addPercentage = (data) => {
    const total = data
      .map(resp => resp.score ?? 0)
      .reduce(
        (previous, current) => {
          return previous + current;
        }, 0
      );
    return data.map(resp => {
      const percentage = (((resp.score ?? 0) / total) * 100).toFixed(1);
      return {
        percentage,
        ...resp
      }
    })
  };

  const GraficaContainer = () => {
    const total = result?.respuestas
      .map(resp => resp.score ?? 0)
      .reduce(
        (previous, current) => {
          return previous + current;
        }, 0
      );
    const FilterLabels = () => {
      const labels = Object.keys(submittedFilters).map(key => {
        let value = submittedFilters[key];
        if (value) {
          let label;
          switch (key) {
            case 'rangoEdad':
              label = 'Rango de edad';
              break;
            case 'nameEstado':
              label = 'Estado';
              break;
            case 'nameMunicipio':
              label = 'Municipio';
              break;
            case 'nameDistrito':
              label = 'Distrito';
              break;
            case 'nameSexo':
              label = 'Sexo';
              break;
            case 'edad':
              label = 'Edad';
              break;
            case 'nameGrupoDePoblacion':
              label = 'Grupo de población';
              break;
            case 'nameCasilla':
              label = 'Casilla';
              break;
            default:
              label = undefined;
              break;
          }
          if (label !== undefined) {
            return <div key={key}>{`${label}: ${value}`}</div>;
          }
          return null;
        }
      });
      return (
        <span className='filter-label-summary'>
          {labels}
        </span>
      );
    };

    return (
      <React.Fragment>
        <div ref={printRef}>
          <hr/>
          <Container>
            <Row>
              <Col sm={4} md={4}>
                <FilterLabels/>
              </Col>
              <Col sm={4} md={4}>
                <h5>{submittedFilters?.namePregunta}</h5>
                {
                  !submittedFilters?.idEstado ?
                    <h6>Consulta Nacional</h6> : null
                }
                <span>{(result?.numCasillas ?
                  <>
                    <div>{`Número de Casillas: ${result?.numCasillas.toLocaleString()}`}</div>
                    <div>{`Número de Votantes: ${total?.toLocaleString()}`}</div>
                  </>
                  : null)} </span>
              </Col>
            </Row>
          </Container>
          <Grafica
            printRef={printRef}
            data={addPercentage(result?.respuestas)}
            tipoGrafica={currentTipoGrafica}
            pregunta={currentPregunta}
          />
        </div>
      </React.Fragment>
    );
  };

  return (
    <React.Fragment>
      {
        (!loadingPreguntas && successPreguntas && !loadingEstados && successEstados) ?
        (
          <React.Fragment>
            <div className={`container pt-5 section-introduccion`}>
              <div className='analisis-title'>
                <a href='/' className='link-inicio'>
                  <ArrowLeftCircle/>
                </a>
                <img
                  src={'/assets/images/analisis/analisis_banner_sup.png'}
                  className={'analisis-title-img'}
                  loading='lazy'
                />
              </div>
              <div className='introduccion py-3 text-justify description'>
                <span>
                  Busca las ideas, propuestas y opiniones de las niñas, niños y adolescentes según los datos de tu interés. &nbsp;
                  <button
                    type='button'
                    className='btn btn-purple'
                    onClick={() => {setShowNota(true);}}
                  >
                    <FileText />
                    Ver nota técnica
                  </button>
                </span>
              </div>
              {/* <div className='introduccion py-3 text-justify description'>
                <button
                  type='button'
                  className='btn btn-success'
                  onClick={() => {setShowTutorialModal(true);}}
                >
                  <PlayCircle />
                  Ver tutorial
                </button>
              </div> */}
            </div>
            <Filtros
              preguntas={preguntas}
              estados={estados}
              onConsultar={onConsultar}
              tipoGrafica={currentTipoGrafica}
              onTipoGraficaChange={onTipoGraficaChange}
              showAdditonalFilters={showAdditonalFilters}
              casillas={result?.casillas}
              numCasillas={result?.numCasillas}>
              <div id={"analisis-grafica"} className='px-4 section-graph'>
                {
                  (showLoading || showGrafica) ?
                    (showLoading ?
                      <GraficaLoading/>
                      : (
                        showGrafica ?
                          <GraficaContainer/>
                          : null))
                    : null
                }
              </div>
            </Filtros>
            <Popup
              show={showNota}
              handleClose={()=> {
                setShowNota(false);
              }}
              title='Nota técnica'
            >
              <a href='/assets/ficha_tecnica/NOTA_TECNICA_BD_CIJ_2021_05sep22.pdf' download>
                <span className='textCard nota-tecnica-download'>
                  <ArrowDownCircle/>
                  <div className="px-2">Descarga nota técnica</div>
                </span>
              </a>
              <Document
                file='/assets/ficha_tecnica/NOTA_TECNICA_BD_CIJ_2021_05sep22.pdf'
                onLoadSuccess={() => {
                  deletePdfTextContent();
                }}
                width='200%'
              >
                <Page pageNumber={1} scale={3} />
                <Page pageNumber={2} scale={3} />
              </Document>
            </Popup>
          </React.Fragment>
        ) :
        (
          <SectionContainer>
            <div className={`sectionScroll pt-5 pb-5 section-introduccion-analisis`}>
              <img
                src='/assets/images/urnita/urnita-girando.gif'
                className='urnita-edades'
                loading="eager"
              />
              <h3>Cargando...</h3>
            </div>
          </SectionContainer>
        )
      }
      {/* <Popup
        show={showTutorialModal}
        handleClose={()=>setShowTutorialModal(false)}
        title='Tutorial'
        verticalAlign
      >
        <TutorialModalContent />
      </Popup> */}
    </React.Fragment>
  );
}

export default Analisis;