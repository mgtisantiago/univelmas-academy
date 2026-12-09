import "server-only";

/**
 * Fechas en America/Merida (AGENTS §10; prompts/portada.md, P16).
 *
 * Sólo formatea. «Hoy» no se calcula aquí: saldrá de una sola función que lee
 * `APP_NOW`, con la primera pantalla que lo necesite.
 */

const ZONA = "America/Merida";

const FORMATO_DIA = new Intl.DateTimeFormat("es-MX", {
  timeZone: ZONA,
  weekday: "long",
  day: "numeric",
  month: "long",
});

/**
 * `2027-08-02` → «lunes 2 de agosto» (PRD 3.4: fechas como «lunes 19 de
 * julio»). Se arma por partes porque `es-MX` mete una coma tras el día.
 * El mediodía de Mérida evita que la fecha cambie de día al convertir zonas.
 */
export function formatoDia(fecha: string): string {
  const partes = FORMATO_DIA.formatToParts(new Date(`${fecha}T12:00:00-06:00`));
  const parte = (tipo: Intl.DateTimeFormatPartTypes) =>
    partes.find((p) => p.type === tipo)?.value ?? "";

  return `${parte("weekday")} ${parte("day")} de ${parte("month")}`;
}
