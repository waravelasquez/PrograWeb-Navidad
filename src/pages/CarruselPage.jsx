export default function CarruselPage() {
  const slides = [
    {
      titulo: 'Navidad en Disney World',
      texto: 'Mini y Mickey maus te reciben',
      img: "https://i0.wp.com/sidisney.com/wp-content/uploads/2020/08/15626429_778449425640117_5850854793141076897_o.jpg?fit=2048%2C1366&ssl=1",
    },
    {
      titulo: 'Papa Noel Sospechoso',
      texto: 'ten cuidado.',
      img: 'https://lumiere-a.akamaihd.net/v1/images/h_thenightmarebeforechristmas_19754_a338cd31.jpeg?region=0%2C29%2C2048%2C820',
    },
    {
      titulo: 'Papa Noel',
      texto: 'esta escuchando un chisme XD',
      img: 'https://i0.wp.com/www.canal12misiones.com/wp-content/uploads/2024/11/papa-noel.webp?fit=720%2C480&ssl=1',
    },
  ];

  return (
    <div>
      <h2 className="text-danger mb-3">Carrusel Navideño</h2>

      <div
        id="carruselNavidad"
        className="carousel slide rounded overflow-hidden shadow"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#carruselNavidad"
              data-bs-slide-to={index}
              className={index === 0 ? 'active' : ''}
              aria-current={index === 0 ? 'true' : undefined}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="carousel-inner">
          {slides.map((slide, index) => (
            <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
              <img
                src={slide.img}
                className="d-block w-100"
                alt={slide.titulo}
                style={{ height: '320px', objectFit: 'cover' }}
              />
              <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                <h5>{slide.titulo}</h5>
                <p className="mb-0">{slide.texto}</p>
              </div>
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Anterior</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carruselNavidad"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </div>
  );
}