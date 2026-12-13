export const metadata = {
  title: "Cómo funciona",
};

export default function ComoFuncionaPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-forest">Cómo funciona</h1>
        <p className="mt-1 text-earth-soft">
          Procesos principales del sistema y sus resultados.
        </p>
      </div>
      <figure className="overflow-hidden rounded-2xl border border-sun-gold/30 bg-white p-3 shadow-sm sm:p-5">
        <img
          src="/modelo-procesos.png"
          alt="Diagrama del modelo de procesos: consultar el catálogo y la ficha de la planta, y consultar el Médico Virtual."
          className="h-auto w-full"
        />
        <figcaption className="mt-3 text-center text-xs text-earth-soft">
          Modelo de procesos: catálogo y ficha, y Médico Virtual.
        </figcaption>
      </figure>
    </div>
  );
}
