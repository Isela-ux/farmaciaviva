"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { PlantaCatalogo } from "@/types/database";

export function PlantCard({ planta }: { planta: PlantaCatalogo }) {
  const { nombreComun, imagenUrl, nombreCientifico } = planta;
  const [imagenRota, setImagenRota] = useState(false);
  const mostrarFoto = Boolean(imagenUrl) && !imagenRota;

  return (
    <Link
      href={`/planta/${nombreComun.id_especie}?nombre=${encodeURIComponent(nombreComun.nombre_comun)}`}
      className="group flex flex-row overflow-hidden border border-forest/10 border-l-4 border-l-sun-gold bg-card-white outline-none transition hover:border-forest/30 focus-visible:ring-2 focus-visible:ring-sun-gold/50"
    >
      <div className="relative h-28 w-28 shrink-0 bg-mint-light sm:h-32 sm:w-32">
        {mostrarFoto ? (
          <Image
            src={imagenUrl!}
            alt={
              nombreCientifico
                ? `${nombreComun.nombre_comun} (${nombreCientifico})`
                : nombreComun.nombre_comun
            }
            fill
            className="object-cover transition group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
            onError={() => setImagenRota(true)}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-4xl text-sage">🌱</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-semibold text-forest group-hover:text-leaf-bright">
          {nombreComun.nombre_comun}
        </h3>
        {nombreCientifico && (
          <p className="text-sm italic text-earth-soft">{nombreCientifico}</p>
        )}
        <div className="mt-1 flex flex-wrap gap-1.5">
          {planta.nombreFamilia && (
            <span className="rounded-md border border-sun-gold/25 bg-cream/80 px-2 py-0.5 text-xs font-medium text-forest">
              {planta.nombreFamilia}
            </span>
          )}
          <span className="rounded-md border border-forest/10 bg-botanical px-2 py-0.5 text-xs text-earth-soft">
            {nombreComun.region_uso}
          </span>
        </div>
      </div>
    </Link>
  );
}
