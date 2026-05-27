import React from 'react'
import infl from "../../assets/influ.png"
import tm from "../../assets/tm.png"
import cl from "../../assets/cl.png"
import pb from "../../assets/pb.png"
const Swiper = () => {
  return (
   <>
   <div id="carouselExampleFade" className="carousel slide carousel-fade">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={infl} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={tm} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={pb} className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
   </>
  )
}

export default Swiper