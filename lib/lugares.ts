import "server-only";

/**
 * Lugares por grupo abierto y en total (PRD 3.2 y 3.6; prompts/portada.md, P15).
 *
 * Tiene la forma que devolverá la función `lugares()` de Supabase. Datos de
 * prueba (PRD 3.4) hasta que el prompt de Registro conecte Supabase, en todos
 * los entornos: así el contador se ve en desarrollo, en `next start` y en el
 * deploy preview. La Portada no se publica antes de Registro (hueco H1); en ese
 * prompt sólo cambia el cuerpo de `getLugares()`. Es el único origen del contador: el
 * mismo número en todas las pantallas (AGENTS §10).
 */

export type Grupo = {
  readonly id: string;
  /** Cómo lo ve la familia («Grupo 1»). */
  readonly nombre: string;
  /** Los días de clase («lunes, miércoles y viernes»). */
  readonly dias: string;
  /** Hora de inicio y de fin («7:00 a 8:30 pm»). */
  readonly horario: string;
  /**
   * El día que no cabe en `horario` porque tiene otra hora («Sábados de 10:00
   * a 11:30 am»). Opcional: sólo lo lleva el grupo que la necesita.
   */
  readonly nota?: string;
  /** Día de la primera clase, `AAAA-MM-DD`, en America/Merida. */
  readonly fechaInicio: string;
  readonly cupo: number;
  readonly quedan: number;
};

export type Lugares = {
  /** Sólo los grupos abiertos (PRD 3.6). */
  readonly grupos: readonly Grupo[];
  /** La suma de `quedan` de los grupos abiertos. */
  readonly total: number;
};

type GrupoSemilla = Omit<Grupo, "quedan"> & { readonly ocupados: number };

/** PRD 3.2 (horarios de prueba) y 3.4 (lugares ocupados al empezar). */
const SEMILLA: readonly GrupoSemilla[] = [
  {
    id: "g1",
    nombre: "Grupo 1",
    dias: "lunes, miércoles y viernes",
    horario: "7:00 a 8:30 pm",
    fechaInicio: "2027-08-02",
    cupo: 10,
    ocupados: 9,
  },
  {
    id: "g2",
    nombre: "Grupo 2",
    dias: "martes y jueves",
    horario: "7:00 a 8:30 pm",
    nota: "Sábados de 10:00 a 11:30 am",
    fechaInicio: "2027-08-02",
    cupo: 10,
    ocupados: 7,
  },
];

/** El total se calcula; nunca se escribe a mano. */
export function conTotal(grupos: readonly Grupo[]): Lugares {
  return {
    grupos,
    total: grupos.reduce((suma, grupo) => suma + grupo.quedan, 0),
  };
}

export async function getLugares(): Promise<Lugares> {
  return conTotal(
    SEMILLA.map(({ ocupados, ...grupo }) => ({
      ...grupo,
      quedan: Math.max(grupo.cupo - ocupados, 0),
    })),
  );
}

/** La fecha de inicio más próxima de los grupos abiertos, o `null` sin grupos. */
export function proximoInicio(lugares: Lugares): string | null {
  const fechas = lugares.grupos.map((grupo) => grupo.fechaInicio).sort();
  return fechas[0] ?? null;
}
