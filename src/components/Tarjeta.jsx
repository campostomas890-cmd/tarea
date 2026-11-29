import React, { useState } from 'react';
import './Tarjeta.css';

function BotonLike() {
  //1. ESTADO
  const [likes, setLikes] = useState(0);


  //2. Funcion
  function handlelike() {
    setLikes(likes + 1);
  }
  //3.jsx
  return (
    <button onClick={handlelike}>
      me gusta:{likes}
    </button>
  );
}


function Tarjeta({ nombre, profesion, imagen, descripcion }) {
  //1. estado (adentro de Tarjeta,antes del return)
  const [mostrarInfo, setMostrarInfo] = useState(false);
  const [hover, setHover] = useState(false);

  //2.Funcion
  function handleToggle() {
    setMostrarInfo(!mostrarInfo);
  }

  function handleMouseEnter() {
    setHover(true);
  }

  function handleMouseLeave() {
    setHover(false);
  }

  //3.jsx
  return (
    <div
      className="tarjeta"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <img src={imagen} alt={`Fotografía de ${nombre}`} className="tarjeta-img" />
      <h2 className="tarjeta-nombre">{nombre}</h2>
      <h3 className="tarjeta-profesion">{profesion}</h3>

      {mostrarInfo && <p className="tarjeta-descripcion">{descripcion}</p>}
      {hover && <span>Destacado</span>}

      <button onClick={handleToggle}>
        {mostrarInfo ? 'Ocultar' : 'Ver más'}
      </button>

      <BotonLike />
    </div>

  );
}



export default Tarjeta;
