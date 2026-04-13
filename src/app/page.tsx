"use client";

import { useMemo, useState } from "react";
import {
  etiquetasAyuda,
  ofertasSenior,
  tiposAyudaOrdenados,
} from "@/data/intergenerational";
import type {
  MatchResult,
  SeniorOffer,
  StudentProfile,
  TipoAyuda,
} from "@/types/intergenerational";

const ciudadesDisponibles = Array.from(new Set(ofertasSenior.map((o) => o.ciudad))).sort();

const perfilInicial: StudentProfile = {
  nombre: "",
  edad: 22,
  paisOrigen: "",
  ciudadEstudio: "Madrid",
  presupuestoMaximo: 250,
  horasDisponibles: 12,
  habilidadesAyuda: ["compania", "compras"],
  noFumador: true,
  traeMascota: false,
  hablaEspanol: true,
};

function calcularCompatibilidad(perfil: StudentProfile, oferta: SeniorOffer): MatchResult {
  let score = 0;
  const razones: string[] = [];

  if (perfil.ciudadEstudio.toLowerCase() === oferta.ciudad.toLowerCase()) {
    score += 25;
    razones.push("Coinciden en la misma ciudad.");
  } else {
    score -= 15;
    razones.push("La ciudad no coincide con tu lugar de estudios.");
  }

  if (oferta.precioMensual <= perfil.presupuestoMaximo) {
    score += 20;
    razones.push(`Precio dentro de tu presupuesto (${oferta.precioMensual} €/mes).`);
  } else {
    const exceso = oferta.precioMensual - perfil.presupuestoMaximo;
    score -= Math.min(20, Math.ceil(exceso / 10));
    razones.push(`Supera tu presupuesto en ${exceso} €.`);
  }

  const ratioHoras = Math.min(1, perfil.horasDisponibles / oferta.horasCompaniaSemana);
  const puntosHoras = Math.round(ratioHoras * 15);
  score += puntosHoras;
  if (ratioHoras >= 1) {
    razones.push("Tu disponibilidad semanal cubre la necesidad de compañía.");
  } else {
    razones.push("Tu disponibilidad cubre parcialmente las horas solicitadas.");
  }

  const ayudasCoincidentes = oferta.necesidades.filter((n) =>
    perfil.habilidadesAyuda.includes(n)
  );
  const ratioAyuda = ayudasCoincidentes.length / oferta.necesidades.length;
  const puntosAyuda = Math.round(ratioAyuda * 25);
  score += puntosAyuda;

  if (ayudasCoincidentes.length > 0) {
    razones.push(
      `Coincidencia en apoyos: ${ayudasCoincidentes
        .map((tipo) => etiquetasAyuda[tipo])
        .join(", ")}.`
    );
  } else {
    razones.push("No hay coincidencia directa entre tus apoyos y sus necesidades.");
  }

  if (oferta.fuma && perfil.noFumador) {
    score -= 12;
    razones.push("Posible incompatibilidad: prefieres convivir sin humo.");
  } else if (!oferta.fuma && perfil.noFumador) {
    score += 8;
    razones.push("Convivencia compatible: entorno sin tabaco.");
  }

  if (perfil.traeMascota && !oferta.admiteMascotas) {
    score -= 10;
    razones.push("No admite mascotas en la vivienda.");
  } else if (perfil.traeMascota && oferta.admiteMascotas) {
    score += 6;
    razones.push("La vivienda admite mascotas.");
  }

  if (perfil.hablaEspanol) {
    score += 6;
    razones.push("Idioma compatible para una convivencia fluida.");
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  return { oferta, score, razones };
}

function colorPorScore(score: number): string {
  if (score >= 80) return "bg-emerald-100 text-emerald-800";
  if (score >= 60) return "bg-amber-100 text-amber-800";
  return "bg-rose-100 text-rose-800";
}

export default function HomePage() {
  const [perfil, setPerfil] = useState<StudentProfile>(perfilInicial);
  const [ciudadFiltro, setCiudadFiltro] = useState<string>("todas");
  const [precioMaxFiltro, setPrecioMaxFiltro] = useState<number>(260);
  const [ayudaFiltro, setAyudaFiltro] = useState<TipoAyuda | "todas">("todas");
  const [soloAccesible, setSoloAccesible] = useState(false);

  const ofertasFiltradas = useMemo(() => {
    return ofertasSenior.filter((oferta) => {
      const coincideCiudad = ciudadFiltro === "todas" || oferta.ciudad === ciudadFiltro;
      const coincidePrecio = oferta.precioMensual <= precioMaxFiltro;
      const coincideAyuda = ayudaFiltro === "todas" || oferta.necesidades.includes(ayudaFiltro);
      const coincideAccesibilidad = !soloAccesible || oferta.accesible;
      return coincideCiudad && coincidePrecio && coincideAyuda && coincideAccesibilidad;
    });
  }, [ciudadFiltro, precioMaxFiltro, ayudaFiltro, soloAccesible]);

  const mejoresCoincidencias = useMemo(() => {
    return ofertasFiltradas
      .map((oferta) => calcularCompatibilidad(perfil, oferta))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [perfil, ofertasFiltradas]);

  const toggleAyuda = (tipo: TipoAyuda) => {
    setPerfil((prev) => {
      const activa = prev.habilidadesAyuda.includes(tipo);
      return {
        ...prev,
        habilidadesAyuda: activa
          ? prev.habilidadesAyuda.filter((item) => item !== tipo)
          : [...prev.habilidadesAyuda, tipo],
      };
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <header className="rounded-3xl bg-slate-900 px-6 py-10 text-white shadow-xl md:px-10">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Plataforma intergeneracional</p>
          <h1 className="mt-3 text-3xl font-bold md:text-5xl">
            Convivencia solidaria entre estudiantes internacionales y personas mayores
          </h1>
          <p className="mt-4 max-w-3xl text-base text-slate-200 md:text-lg">
            Encuentra una habitación a precio simbólico en España a cambio de compañía y apoyo
            cotidiano. Una solución humana para reducir la soledad y facilitar el acceso a vivienda.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full bg-white/10 px-4 py-2">✅ Publicaciones verificadas</span>
            <span className="rounded-full bg-white/10 px-4 py-2">🤝 Acuerdos claros de convivencia</span>
            <span className="rounded-full bg-white/10 px-4 py-2">🏠 Alquiler social desde 120 €/mes</span>
          </div>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold">1) Perfil del estudiante</h2>
            <p className="mt-2 text-sm text-slate-600">
              Completa tus preferencias para que el sistema te proponga las opciones más compatibles.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <label className="space-y-1">
                <span className="text-sm font-medium">Nombre</span>
                <input
                  value={perfil.nombre}
                  onChange={(e) => setPerfil((prev) => ({ ...prev, nombre: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  placeholder="Ej. Sara Benali"
                />
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">Edad</span>
                <input
                  type="number"
                  min={18}
                  max={40}
                  value={perfil.edad}
                  onChange={(e) =>
                    setPerfil((prev) => ({ ...prev, edad: Number(e.target.value) || prev.edad }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">País de origen</span>
                <input
                  value={perfil.paisOrigen}
                  onChange={(e) => setPerfil((prev) => ({ ...prev, paisOrigen: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                  placeholder="Ej. Marruecos"
                />
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">Ciudad de estudio</span>
                <select
                  value={perfil.ciudadEstudio}
                  onChange={(e) => setPerfil((prev) => ({ ...prev, ciudadEstudio: e.target.value }))}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                >
                  {ciudadesDisponibles.map((ciudad) => (
                    <option key={ciudad} value={ciudad}>
                      {ciudad}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">Presupuesto máximo (€/mes)</span>
                <input
                  type="number"
                  min={80}
                  max={500}
                  value={perfil.presupuestoMaximo}
                  onChange={(e) =>
                    setPerfil((prev) => ({
                      ...prev,
                      presupuestoMaximo: Number(e.target.value) || prev.presupuestoMaximo,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </label>
              <label className="space-y-1">
                <span className="text-sm font-medium">Horas disponibles por semana</span>
                <input
                  type="number"
                  min={2}
                  max={30}
                  value={perfil.horasDisponibles}
                  onChange={(e) =>
                    setPerfil((prev) => ({
                      ...prev,
                      horasDisponibles: Number(e.target.value) || prev.horasDisponibles,
                    }))
                  }
                  className="w-full rounded-xl border border-slate-300 px-3 py-2"
                />
              </label>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Apoyos que puedes ofrecer
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {tiposAyudaOrdenados.map((tipo) => {
                  const activo = perfil.habilidadesAyuda.includes(tipo);
                  return (
                    <button
                      key={tipo}
                      type="button"
                      onClick={() => toggleAyuda(tipo)}
                      className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                        activo
                          ? "border-slate-900 bg-slate-900 text-white"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {etiquetasAyuda[tipo]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                <input
                  type="checkbox"
                  checked={perfil.noFumador}
                  onChange={(e) =>
                    setPerfil((prev) => ({ ...prev, noFumador: e.target.checked }))
                  }
                />
                <span className="text-sm">No fumador/a</span>
              </label>
              <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                <input
                  type="checkbox"
                  checked={perfil.traeMascota}
                  onChange={(e) =>
                    setPerfil((prev) => ({ ...prev, traeMascota: e.target.checked }))
                  }
                />
                <span className="text-sm">Tengo mascota</span>
              </label>
              <label className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2">
                <input
                  type="checkbox"
                  checked={perfil.hablaEspanol}
                  onChange={(e) =>
                    setPerfil((prev) => ({ ...prev, hablaEspanol: e.target.checked }))
                  }
                />
                <span className="text-sm">Hablo español</span>
              </label>
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <h2 className="text-2xl font-bold">2) Mejores coincidencias</h2>
            <p className="mt-2 text-sm text-slate-600">
              Ranking automático según ciudad, presupuesto, disponibilidad y tipo de apoyo.
            </p>

            <div className="mt-5 space-y-4">
              {mejoresCoincidencias.length === 0 ? (
                <p className="rounded-xl bg-slate-100 p-4 text-sm text-slate-600">
                  No hay coincidencias con los filtros seleccionados.
                </p>
              ) : (
                mejoresCoincidencias.map((resultado) => (
                  <div
                    key={resultado.oferta.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-semibold">{resultado.oferta.nombreSenior}</h3>
                        <p className="text-sm text-slate-600">
                          {resultado.oferta.ciudad} · {resultado.oferta.barrio}
                        </p>
                      </div>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${colorPorScore(
                          resultado.score
                        )}`}
                      >
                        Compatibilidad {resultado.score}%
                      </span>
                    </div>

                    <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-700">
                      {resultado.razones.slice(0, 3).map((razon) => (
                        <li key={razon}>{razon}</li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </article>
        </section>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">3) Buscar alojamiento intergeneracional</h2>
              <p className="mt-2 text-sm text-slate-600">
                Filtra por ciudad, precio y necesidades para encontrar tu mejor opción de convivencia.
              </p>
            </div>
            <span className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
              {ofertasFiltradas.length} ofertas activas
            </span>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-4">
            <label className="space-y-1">
              <span className="text-sm font-medium">Ciudad</span>
              <select
                value={ciudadFiltro}
                onChange={(e) => setCiudadFiltro(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              >
                <option value="todas">Todas</option>
                {ciudadesDisponibles.map((ciudad) => (
                  <option key={ciudad} value={ciudad}>
                    {ciudad}
                  </option>
                ))}
              </select>
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Precio máximo ({precioMaxFiltro} €)</span>
              <input
                type="range"
                min={100}
                max={300}
                step={10}
                value={precioMaxFiltro}
                onChange={(e) => setPrecioMaxFiltro(Number(e.target.value))}
                className="w-full"
              />
            </label>

            <label className="space-y-1">
              <span className="text-sm font-medium">Tipo de apoyo requerido</span>
              <select
                value={ayudaFiltro}
                onChange={(e) => setAyudaFiltro(e.target.value as TipoAyuda | "todas")}
                className="w-full rounded-xl border border-slate-300 px-3 py-2"
              >
                <option value="todas">Cualquiera</option>
                {tiposAyudaOrdenados.map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {etiquetasAyuda[tipo]}
                  </option>
                ))}
              </select>
            </label>

            <label className="mt-6 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 md:mt-0">
              <input
                type="checkbox"
                checked={soloAccesible}
                onChange={(e) => setSoloAccesible(e.target.checked)}
              />
              <span className="text-sm">Solo viviendas accesibles</span>
            </label>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ofertasFiltradas.map((oferta) => {
              const score = calcularCompatibilidad(perfil, oferta).score;
              return (
                <article key={oferta.id} className="rounded-2xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold">{oferta.nombreSenior}</h3>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colorPorScore(score)}`}>
                      {score}%
                    </span>
                  </div>

                  <p className="mt-1 text-sm text-slate-600">
                    {oferta.ciudad} · {oferta.barrio} · {oferta.edad} años
                  </p>
                  <p className="mt-3 text-sm text-slate-700">{oferta.descripcion}</p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {oferta.necesidades.map((tipo) => (
                      <span
                        key={tipo}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {etiquetasAyuda[tipo]}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 space-y-1 text-sm text-slate-600">
                    <p>
                      <span className="font-semibold text-slate-800">Alquiler:</span> {oferta.precioMensual} €/mes
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Compañía solicitada:</span>{" "}
                      {oferta.horasCompaniaSemana} h/semana
                    </p>
                    <p>
                      <span className="font-semibold text-slate-800">Vivienda:</span> {oferta.tipoVivienda}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
