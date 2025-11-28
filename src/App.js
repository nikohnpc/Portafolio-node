import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [listaFotos, setListaFotos] = useState([]);
  const [fotoSeleccionada, setFotoSeleccionada] = useState(null);
  const [indiceSeleccionado, setIndiceSeleccionado] = useState(null);

  useEffect(() => {
    fetch("/img/lista.json")
      .then(res => res.json())
      .then(data => setListaFotos(data.map(f => `/img/${f}`)));
  }, []);

  const abrirLightbox = (foto, index) => {
    setFotoSeleccionada(foto);
    setIndiceSeleccionado(index);
  };

  const cerrarLightbox = () => {
    setFotoSeleccionada(null);
    setIndiceSeleccionado(null);
  };

  const siguienteFoto = (e) => {
    e.stopPropagation();
    if (indiceSeleccionado < listaFotos.length - 1) {
      const nuevoIndice = indiceSeleccionado + 1;
      setIndiceSeleccionado(nuevoIndice);
      setFotoSeleccionada(listaFotos[nuevoIndice]);
    }
  };

  const anteriorFoto = (e) => {
    e.stopPropagation();
    if (indiceSeleccionado > 0) {
      const nuevoIndice = indiceSeleccionado - 1;
      setIndiceSeleccionado(nuevoIndice);
      setFotoSeleccionada(listaFotos[nuevoIndice]);
    }
  };

  return (
    <div className="App">
      <h1 className="titulo">Galería Profesional</h1>
      <div className="gallery-vertical">
        {listaFotos.map((foto, i) => (
          <img
            key={i}
            src={foto}
            alt={`Foto ${i}`}
            className="foto-vertical"
            onClick={() => abrirLightbox(foto, i)}
          />
        ))}
      </div>

      {fotoSeleccionada && (
        <div className="lightbox-overlay" onClick={cerrarLightbox}>
          <button className="lightbox-btn prev" onClick={anteriorFoto}>⟨</button>
          <img src={fotoSeleccionada} alt="Seleccionada" className="lightbox-img" />
          <button className="lightbox-btn next" onClick={siguienteFoto}>⟩</button>
          <button className="lightbox-btn close" onClick={cerrarLightbox}>✕</button>
        </div>
      )}
    </div>
  );
}

export default App;