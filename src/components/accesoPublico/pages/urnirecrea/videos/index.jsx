import React, { useState } from 'react'
import { Col } from 'react-bootstrap';
import { ArrowLeftCircle, CaretLeft, CaretRight } from 'react-bootstrap-icons';
import './videos.css'

const Videos = ({goBack}) => {
    const [idVideo, setIdVideo] = useState("n0radacUof0");

    const videos = [{id: 'n0radacUof0', description: 'Consulta Infantil y Juvenil - Tutorial del Portal'},
                    {id: 'K61InyD9WEc', description: 'Dr. Fausto Quintana - Medio Ambiente CIYJ2021'},
                    {id: '3x8sLWAHaqs', description: 'Dra. Lizbeth Vega - Psicóloga'},
                    {id: 'FTmL6mOFUPA', description: 'Mtra. Yil A Felipe Wood - Derechos Humanos'},
                    {id: 'UIWwPkPEGJU', description: 'Mtra. Addi Sánchez - Profesora de primaria'},
                    {id: '05yEngKkkdY', description: 'Entrevista Dra. Adriana M. Favela Herrera - Consejera Electoral'}];
  
    const rightDisplace = async (e) => {
      e.preventDefault();
      const listContainer = document.getElementById("list-videos");
      const scrollLeft = listContainer.scrollLeft;
      try {
          listContainer.scrollBy({
          left: 148,
          behavior: 'smooth'
          });
      } finally {
          await setTimeout(() => {
              if (scrollLeft === listContainer.scrollLeft){
                  listContainer.scrollBy(148,0);
              }
          }, 100);
      }
    }
    const leftDisplace =  async(e) => {
      e.preventDefault();
      const listContainer = document.getElementById("list-videos");
      const scrollLeft = listContainer.scrollLeft;
      try {
          listContainer.scrollBy({
          left: -148,
          behavior: 'smooth'
          });
      } finally {
          await setTimeout(() => {
              if (scrollLeft === listContainer.scrollLeft){
                  listContainer.scrollBy(-148,0);
              }
          }, 100);
      }
  
    }
    return (
        <React.Fragment>
        <Col className='p-3' xs={12}>
            <button className='link-back button-section' onClick={() => goBack()}>
                <img
                    src={'/assets/images/urnirecrea/videos_entrevistas.png'}
                    className='img-urnirecrea'
                    loading='lazy'
                />
                <ArrowLeftCircle/> Volver
            </button>
        </Col>
        <Col className='py-2 px-4' xs={12}>
            <div className='vid-container'>
                <iframe width="560" height="315"
                id="vid_frame"
                src={`https://www.youtube.com/embed/${idVideo}?autoplay=1&rel=0&showinfo=0&autohide=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen>
                </iframe>
            </div>
            {/* lista de reproduccion */}
            <div className='vid-list-container' id='list-videos'>
                <div className='vid-list'>
                { videos.map((video, index)=>{
                return(
                    <div className="vid-item"
                    key={index}
                    onClick={()=>{setIdVideo(video.id)}}
                    >
                    <div className="thumb">
                        <img src={"http://img.youtube.com/vi/"+video.id+"/0.jpg"} alt="" />
                    </div>
                    <div className="desc">
                        {video.description}
                    </div>
                    </div>
                )
                })
                }
                </div>
            </div>
            <div className="arrows">
                <div className="arrow-left" onClick={leftDisplace}>
                <CaretLeft />
                </div>
                <div className="arrow-right" onClick={rightDisplace}>
                <CaretRight/>
                </div>
            </div>
        </Col>
    </React.Fragment>
    );
}

export default Videos;