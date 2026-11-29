export default function GaleriaPage() {
  const imagenes = [
    { id: 1, titulo: 'Santa Claus Superman', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJ9DuiLi7DgdzW5hWoFtt_ZuRhSX5PoAU5kLqV8gpSW0xMMIXtT2-D7O4&s=10' },
    { id: 2, titulo: 'Santa Claus Grinch', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6tNdks5Pi_TVG34-3MmQHTQvN7To45J3PE4rgpAEb71ZYWRVWfMYppcRE&s=10' },
    { id: 3, titulo: 'Santa Claus Jack', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkYrS1KTiOaf-L-9tcFyi6Adxap_H8yY6u3_zNxUWDp6bf6ycxM3svZEU&s=10' },
    { id: 4, titulo: 'Santa Claus Thanos ', url: 'https://www.cultture.com/pics/2020/09/santa-claus-y-otras-personas-que-olvidamos-tenian-el-guante-del-infinito-0.jpg' },
    { id: 5, titulo: 'Santa Claus IA', url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPoCrQLSmFBayMoh5wMJo0v2Y6y8E_i42QcXwA9DNfPGSFw1rQPmeq5gHv&s=10' },
    { id: 6, titulo: 'Santa Claus viendo mi lista de deseos :D', url: 'https://cdn.firespring.com/images/78c116d4-8195-473c-a185-01f474b04aaf.png' },
  ];

  return (
    <div>
      <h2 className="text-danger mb-3">Tipos de Santa Claus</h2>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        {imagenes.map((item) => (
          <div key={item.id} className="col">
            <div className="card h-100 shadow-sm">
              <img
                src={item.url}
                alt={item.titulo}
                className="card-img-top"
                style={{ height: '160px', objectFit: 'cover' }}
              />
              <div className="card-body p-2 text-center">
                <small className="fw-semibold">{item.titulo}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}