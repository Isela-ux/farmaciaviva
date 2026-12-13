import Link from "next/link";
import { PlantCard } from "@/components/PlantCard";
import { SupabaseErrorBanner } from "@/components/SupabaseErrorBanner";
import { contarEspecies, obtenerCatalogoPlantas } from "@/lib/plants";

export default async function HomePage() {
  let totalEspecies = 0;
  let destacadas: Awaited<ReturnType<typeof obtenerCatalogoPlantas>> = [];
  let errorConexion: unknown = null;

  try {
    [totalEspecies, destacadas] = await Promise.all([
      contarEspecies(),
      obtenerCatalogoPlantas(),
    ]);
    destacadas = destacadas.slice(0, 6);
  } catch (e) {
    errorConexion = e;
  }

  return (
    <div>
      <section className="border-b-4 border-sun-gold bg-cream px-4 py-10 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.4fr_0.8fr] lg:items-stretch">
          <div className="border-l-4 border-forest pl-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-sun-amber">
              Farmacia Viva · copia de revisión
            </p>
            <h1 className="mt-2 max-w-xl text-4xl font-bold leading-tight text-forest sm:text-5xl">
              Plantas medicinales de México
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-earth-soft">
              Consulta el catálogo, explora fichas completas y realiza consultas con
              el Médico Virtual sobre usos y propiedades botánicas.
            </p>
            {!errorConexion && totalEspecies > 0 && (
              <p className="mt-5 inline-block border border-forest/15 bg-white px-3 py-1.5 text-sm font-medium text-forest">
                {totalEspecies} especies en el catálogo
              </p>
            )}
          </div>
          <div className="flex flex-col justify-center gap-3 bg-forest p-5 text-cream">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sun-gold">
              Entrar
            </p>
            <Link
              href="/catalogo"
              className="border border-sun-gold bg-sun-gold px-4 py-3 text-sm font-semibold text-forest hover:bg-sun-amber"
            >
              Explorar catálogo
            </Link>
            <Link
              href="/asistente"
              className="border border-mint px-4 py-3 text-sm font-semibold text-mint hover:bg-white/10"
            >
              Médico Virtual
            </Link>
            <Link
              href="/como-funciona"
              className="px-4 py-2 text-sm text-mint underline-offset-4 hover:underline"
            >
              Ver cómo funciona
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        {errorConexion ? (
          <SupabaseErrorBanner error={errorConexion} />
        ) : (
          <>
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-sun-gold/25 pb-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-widest text-sun-amber">
                  Catálogo
                </p>
                <h2 className="mt-1 text-2xl font-bold text-forest">Plantas destacadas</h2>
                <p className="text-sm text-earth-soft">Una muestra del catálogo completo</p>
              </div>
              <Link
                href="/catalogo"
                className="text-sm font-semibold text-leaf-bright hover:text-sun-amber hover:underline"
              >
                Ver todas →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destacadas.map((planta) => (
                <PlantCard key={planta.nombreComun.id_nombre_comun} planta={planta} />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="border-t-2 border-sun-gold/20 bg-gradient-to-b from-botanical to-page-bg/50 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-sun-amber">
              Plataforma
            </p>
            <h2 className="mt-1 text-2xl font-bold text-forest">¿Qué puedes hacer?</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-sun-gold to-sun-amber" />
          </div>
          <ol className="divide-y divide-sun-gold/30 border border-sun-gold/40 bg-white">
            {[
              {
                n: "01",
                title: "Catálogo completo",
                text: "Cientos de plantas con nombres comunes, datos botánicos y taxonomía.",
              },
              {
                n: "02",
                title: "Fichas detalladas",
                text: "Usos, propiedades, compuestos, hábitat, ubicación y bibliografía.",
              },
              {
                n: "03",
                title: "Médico Virtual",
                text: "Consultas en lenguaje natural con imágenes e información del catálogo.",
              },
            ].map((item) => (
              <li key={item.n} className="grid gap-2 px-5 py-4 sm:grid-cols-[4rem_1fr] sm:items-baseline">
                <span className="text-sm font-semibold text-sun-amber">{item.n}</span>
                <div>
                  <h3 className="font-semibold text-forest">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-earth-soft">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
