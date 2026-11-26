import React, { useState } from 'react';
import './Tarjeta.css';

function BotonLike() {
  const [likes, setLikes] = useState(0);

  return (
    <button onClick={() => setLikes(likes + 1)}>
      me gusta: {likes}
    </button>
  );
}

function Tarjeta({ nombre, profesion, imagen, descripcion }) {
  return (
    <div className="tarjeta">
      <img src={imagen} alt={`Fotografía de ${nombre}`} className="tarjeta-img" />
      <h2 className="tarjeta-nombre">{nombre}</h2>
      <h3 className="tarjeta-profesion">{profesion}</h3>
      <p className="tarjeta-descripcion">{descripcion}</p>
      <BotonLike />
    </div>
  );
}

export default Tarjeta;