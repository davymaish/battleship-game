export type ShipSilhouetteClass = "patrol" | "destroyer" | "submarine" | "cruiser" | "battleship";

export interface ShipSilhouetteDefinition {
  readonly kind: ShipSilhouetteClass;
  readonly label: string;
  readonly width: number;
  readonly path: string;
}

export const SHIP_SILHOUETTES: readonly ShipSilhouetteDefinition[] = [
  { kind: "patrol", label: "Patrol boat", width: 42, path: "M4 23h34l-5-6h-8l-3-6h-6l-3 6H7z" },
  { kind: "destroyer", label: "Destroyer", width: 58, path: "M4 23h50l-7-7H34l-4-7h-8l-4 7H9z" },
  { kind: "submarine", label: "Submarine", width: 64, path: "M5 22h52c-3-8-10-12-21-12H18C11 10 7 15 5 22z" },
  { kind: "cruiser", label: "Cruiser", width: 72, path: "M4 23h64l-8-8H43l-5-8H26l-5 8H10z" },
  { kind: "battleship", label: "Battleship", width: 88, path: "M4 23h80l-10-9H54l-5-8H34l-5 8H13z" },
];

export function renderShipSilhouette(kind: ShipSilhouetteClass): SVGSVGElement {
  const definition = SHIP_SILHOUETTES.find((item) => item.kind === kind);
  if (!definition) throw new Error(`Unknown ship silhouette: ${kind}`);

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 32");
  svg.setAttribute("width", String(definition.width));
  svg.setAttribute("height", "32");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("ship-silhouette", `ship-silhouette--${kind}`);

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", definition.path);
  path.setAttribute("vector-effect", "non-scaling-stroke");
  svg.appendChild(path);
  return svg;
}
