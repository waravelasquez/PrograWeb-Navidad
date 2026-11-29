import Navidad from '../componentes/Navidad';

export default function InicioPage() {
    return (
        <div>
            <h2 className="text-danger mb-2">¡Bienvenidos a la Navidad!</h2>
            <p className="mb-4">
                ¡ALERTA! Santa Claus está en línea y los renos se escaparon.
                Bienvenidos a la pagina de Santa Claus
            </p>

            <div className="row g-3">
                <div className="col-md-6">
                    <Navidad
                        etiqueta="Tradición"
                        titulo="El Árbol Navideño"
                        descripcion="Luces, esferas y estrellas que iluminan el hogar y reúnen a la familia."
                    />
                </div>
                <div className="col-md-6">
                    <Navidad
                        etiqueta="Compartir"
                        titulo="Regalos del Corazón"
                        descripcion="Más allá de lo material, el mejor regalo es el tiempo y el cariño compartido."
                    />
                </div>
            </div>
        </div>
    );
}