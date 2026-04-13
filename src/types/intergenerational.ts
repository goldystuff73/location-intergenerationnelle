export type TipoAyuda =
  | "compania"
  | "compras"
  | "cocina"
  | "citas_medicas"
  | "tecnologia"
  | "movilidad_ligera";

export interface SeniorOffer {
  id: string;
  nombreSenior: string;
  edad: number;
  ciudad: string;
  barrio: string;
  precioMensual: number;
  tipoVivienda: string;
  descripcion: string;
  necesidades: TipoAyuda[];
  horasCompaniaSemana: number;
  accesible: boolean;
  fuma: boolean;
  admiteMascotas: boolean;
  idiomaPreferido: string[];
  intereses: string[];
}

export interface StudentProfile {
  nombre: string;
  edad: number;
  paisOrigen: string;
  ciudadEstudio: string;
  presupuestoMaximo: number;
  horasDisponibles: number;
  habilidadesAyuda: TipoAyuda[];
  noFumador: boolean;
  traeMascota: boolean;
  hablaEspanol: boolean;
}

export interface MatchResult {
  oferta: SeniorOffer;
  score: number;
  razones: string[];
}