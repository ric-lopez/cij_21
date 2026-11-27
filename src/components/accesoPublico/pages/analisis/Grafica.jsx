import React from 'react';
import {Button, Col, Row, Table} from "react-bootstrap";
import Chart from "react-apexcharts";
import idsNominalesGraduales from "../../../../actions/nominales-graduales.json"
import {createFileName, useScreenshot} from "use-react-screenshot";
import {Download} from 'react-bootstrap-icons'

const Grafica = (props) => {
  const {printRef, data, tipoGrafica, pregunta} = props;

  const getColors = () => {
    const apexPalettes = {
      'palette1': ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'],
      'palette2': ['#3f51b5', '#03a9f4', '#4caf50', '#f9ce1d', '#FF9800'],
      'palette3': ['#33b2df', '#546E7A', '#d4526e', '#13d8aa', '#A5978B'],
      'palette4': ['#4ecdc4', '#c7f464', '#81D4FA', '#546E7A', '#fd6a6a'],
      'palette5': ['#2b908f', '#f9a3a4', '#90ee7e', '#fa4443', '#69d2e7'],
      'palette6': ['#449DD1', '#F86624', '#EA3546', '#662E9B', '#C5D86D'],
      'palette7': ['#D7263D', '#1B998B', '#2E294E', '#F46036', '#E2C044'],
      'palette8': ['#662E9B', '#F86624', '#F9C80E', '#EA3546', '#43BCCD'],
      'palette9': ['#5C4742', '#A5978B', '#8D5B4C', '#5A2A27', '#C4BBAF'],
      'palette10': ['#A300D6', '#7D02EB', '#5653FE', '#2983FF', '#00B1F2'],
    };
    return Object.keys(apexPalettes)
      .map(paletteName => apexPalettes[paletteName])
      .reduce(
        (previous, current) => {
          return previous.concat(current);
        }
      );
  };

  const splitPhraseToRows = (phrase) => {
    let result;
    const words = phrase.split(" ");
    if (words.length > 2) {
      let rows = [];
      let row = [];
      for (let i = 0; i <= words.length; i++) {
        if (i === words.length) {
          rows.push(row);
        } else {
          if (row.length < 2) {
            row.push(words[i]);
          } else {
            rows.push(row);
            row = [words[i]];
          }
        }
      }
      result = rows.map(row => row.join(" "));
    } else {
      result = phrase;
    }
    return result;
  }

  const getScoreForPercentage = (percentage) =>
    data.find(resp => parseFloat(resp.percentage) === parseFloat(percentage))?.score ?? 0;

  const getPercentageForScore = (score) =>
    data.find(resp => resp.score === score)?.percentage ?? 0;

  const StackedBars = () => {
    const splitted = data.map(resp => {
      const char = resp.respuesta.includes("-") ? "-" : "_";
      return ({
        respuestaSplitted: resp.respuesta.split(char),
        ...resp
      })
    });
    const trimmed = splitted.map(split => ({
      respuestaSplittedTrimmed: split.respuestaSplitted.map(word => word.trim()),
      ...split
    }));
    const categoryDegree = trimmed.map(trim => ({
      category: trim.respuestaSplittedTrimmed[0],
      degree: trim.respuestaSplittedTrimmed[1],
      ...trim
    }));

    const categories = categoryDegree.map(catDeg => catDeg.category).filter((value, index, self) => {
      return self.indexOf(value) === index;
    });
    const seriesNames = categoryDegree.map(catDeg => catDeg.degree).filter((value, index, self) => {
      return self.indexOf(value) === index;
    });

    let series = [];
    seriesNames.forEach(seriesName => {
      const obj = {name: seriesName, data: []};
      categories.forEach(category => {
        const catDeg = categoryDegree.find(cd => cd.degree === seriesName && cd.category === category);
        obj.data.push(catDeg?.score ? catDeg.score : 0);
      });
      series.push(obj);
    });
    const categoriesDisplay = categories.map(cat => cat.split(" "));

    const config = {
      series,
      options: {
        chart: {
          type: 'bar',
          height: 350,
          stacked: true,
          stackType: '100%',
          toolbar: {
            show: false
          },
          zoom: {
            enabled: true
          },
        },
        responsive: [{
          breakpoint: 480,
          options: {
            legend: {
              position: 'bottom',
              offsetX: -10,
              offsetY: 0
            }
          }
        }],
        plotOptions: {
          bar: {
            horizontal: false,
            borderRadius: 10
          },
        },
        xaxis: {
          type: 'string',
          categories: categoriesDisplay,
        },
        legend: {
          position: 'right',
          offsetY: 40
        },
        fill: {
          opacity: 1
        },
        colors: getColors(),
      },
    };
    return (
      <Chart options={config.options}
             series={config.series}
             type="bar"
             height={350}/>
    );
  };

  const Bars = () => {
    const config = {
      series: [{
        name: "Conteo",
        data: data.map(resp => resp.percentage)
      }],
      options: {
        chart: {
          height: 350,
          type: 'bar',
          toolbar: {
            show: false
          },
        },
        plotOptions: {
          bar: {
            borderRadius: 10,
            dataLabels: {
              position: 'top',
            },
            distributed: true,
          }
        },
        dataLabels: {
          enabled: true,
          formatter: function (val) {
            return val + "%";
          },
          offsetY: -20,
          style: {
            fontSize: '1rem',
            colors: ["#304758"]
          }
        },

        xaxis: {
          categories: data.map(resp => splitPhraseToRows(resp.respuesta)),
          position: 'top',
          axisBorder: {
            show: false
          },
          axisTicks: {
            show: false
          },
          crosshairs: {
            fill: {
              type: 'gradient',
              gradient: {
                colorFrom: '#D8E3F0',
                colorTo: '#BED1E6',
                stops: [0, 100],
                opacityFrom: 0.4,
                opacityTo: 0.5,
              }
            }
          },
          tooltip: {
            enabled: false,
            style: {
              fontSize: '1rem',
              colors: ["#304758"]
            },
          }
        },
        yaxis: {
          axisBorder: {
            show: false
          },
          axisTicks: {
            show: false,
          },
          labels: {
            show: false,
            formatter: function (val) {
              return getScoreForPercentage(val);
            }
          },
        },
        title: {
          floating: true,
          offsetY: 330,
          align: 'center',
          style: {
            color: '#444'
          }
        },
        fill: {
          opacity: 1
        },
        colors: getColors(),
      },
    };
    return (
      <Chart options={config.options}
             series={config.series}
             type="bar"
             height={350}/>
    );
  };

  const Pie = () => {
    const config = {
      series: data.map(resp => resp.score ?? 0),
      options: {
        chart: {
          width: 100,
          type: 'pie',
          toolbar: {
            show: false
          },
        },
        labels: data.map(resp => resp.respuesta.split(" ")),
        responsive: [
          {
            breakpoint: 100,
            options: {
              chart: {
                width: 20
              },
              legend: {
                position: 'bottom'
              }
            }
          }
        ],
        fill: {
          opacity: 1
        },
        colors: getColors(),
      }
    };
    return (
      <Chart options={config.options}
             series={config.series}
             type="pie"
             width={Math.min(window.innerWidth, 700)}/>
    );
  };

  const HorizontalBars = () => {
    const config = {
      series: [{
        data: data.map(resp => resp.score ?? 0)
      }],
      options: {
        chart: {
          type: 'bar',
          height: 380,
          toolbar: {
            show: false
          },
        },
        plotOptions: {
          bar: {
            barHeight: '100%',
            distributed: true,
            horizontal: true,
            dataLabels: {
              position: 'bottom'
            },
          }
        },
        dataLabels: {
          enabled: true,
          textAnchor: 'start',
          style: {
            colors: ['#fff']
          },
          formatter: function (val, opt) {
            return opt.w.globals.labels[opt.dataPointIndex] + ":  " + getPercentageForScore(val) + "%";
          },
          offsetX: 0,
          dropShadow: {
            enabled: true
          }
        },
        stroke: {
          width: 1,
          colors: ['#fff']
        },
        xaxis: {
          categories: data.map(resp => resp.respuesta),
          labels: {
            formatter: function (val) {
              function nFormatter(num, digits) {
                const lookup = [
                  { value: 1, symbol: "" },
                  { value: 1e3, symbol: "k" },
                  { value: 1e6, symbol: "M" },
                  { value: 1e9, symbol: "G" },
                  { value: 1e12, symbol: "T" },
                  { value: 1e15, symbol: "P" },
                  { value: 1e18, symbol: "E" }
                ];
                const rx = /\.0+$|(\.[0-9]*[1-9])0+$/;
                const item = lookup.slice().reverse().find(function (item) {
                  return num >= item.value;
                });
                return item ? (num / item.value).toFixed(digits).replace(rx, "$1") + item.symbol : "0";
              }
              return nFormatter(val, 3)
            }
          },
        },
        yaxis: {
          labels: {
            show: false
          }
        },
        tooltip: {
          theme: 'dark',
          x: {
            show: false
          },
          y: {
            title: {
              formatter: function () {
                return 'Conteo';
              }
            }
          }
        },
        fill: {
          opacity: 1
        },
        colors: getColors(),
      },
    };
    return <Chart options={config.options}
                  series={config.series}
                  type="bar"
                  height={380}/>;
  };

  const TableGraph = () => {
    return (
      <Table striped bordered hover>
        <thead>
        <tr>
          <th>Respuesta</th>
          <th>Conteo</th>
          <th>Porcentaje</th>
        </tr>
        </thead>
        <tbody>
        {
          data.map(resp => {
            return (
              <tr key={resp.id_respuesta}>
                <td>{resp.respuesta}</td>
                <td>{(resp.score ?? 0).toLocaleString()}</td>
                <td>{resp.percentage}%</td>
              </tr>
            );
          })
        }
        </tbody>
      </Table>
    );
  };

  const DescargarButton = () => {
    const [, takeScreenShot] = useScreenshot({
      type: "image/jpeg",
      quality: 1.0
    });
    const download = (image, {name = `gráfica_${Date.now()}`, extension = "jpg"} = {}) => {
      const a = document.createElement("a");
      a.href = image;
      a.download = createFileName(extension, name);
      a.click();
    };
    const performDownload = () => {
      takeScreenShot(printRef.current).then(download)
    };
    return (
      <Button type='button' onClick={performDownload} size="sm">
        <Download/>
        {' '}
        Descargar resultado
      </Button>
    );
  };

  const getGrafica = () => {
    let graph;
    const isMobile = () => window.matchMedia("(max-width: 576px)").matches;
    switch (tipoGrafica) {
      case 'bars': {
        if (idsNominalesGraduales.includes(pregunta.id_pregunta)) {
          graph = <StackedBars/>;
        } else if (isMobile()) {
          graph = <HorizontalBars/>;
        } else {
          graph = <Bars/>;
        }
        break;
      }
      case 'pie':
        graph = <div className='d-flex justify-content-center'><Pie/></div>;
        break;
      case 'table':
        graph = <TableGraph/>;
        break;
    }
    return (
      <>
        <Row>
          <Col xs={6} sm={3} className={"offset-sm-9 pull-right"}>
            <DescargarButton/>
          </Col>
        </Row>
        <br/>
        <Row>
          {graph}
        </Row>
      </>
    )
  };

  return (
    <div id='analisis-filtros-grafica'>
      <Row className='px-3 vertical-children analisis'>
        <Col className='py-2' xs={12}>
          {
            data.length === 0 ?
              <img
                src='/assets/images/analisis/sin_respuestas.png'
                width={"600px"}
                loading="eager"
              />
              :
              getGrafica()
          }
        </Col>
      </Row>
    </div>
  );
};

export default Grafica;