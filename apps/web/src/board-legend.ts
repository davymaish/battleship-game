export interface BoardLegendItem {
  readonly state: "available" | "hit" | "miss" | "sunk";
  readonly marker: string;
  readonly label: string;
}

export const BOARD_LEGEND_ITEMS: readonly BoardLegendItem[] = [
  { state: "available", marker: "○", label: "Available" },
  { state: "hit", marker: "✦", label: "Hit" },
  { state: "miss", marker: "•", label: "Miss" },
  { state: "sunk", marker: "✹", label: "Sunk" },
];

export function renderBoardLegend(): HTMLElement {
  const section = document.createElement("section");
  section.className = "board-legend";
  section.setAttribute("aria-labelledby", "board-legend-heading");

  const heading = document.createElement("h2");
  heading.id = "board-legend-heading";
  heading.textContent = "Board legend";
  section.appendChild(heading);

  const list = document.createElement("ul");
  list.className = "board-legend-list";
  for (const item of BOARD_LEGEND_ITEMS) {
    const entry = document.createElement("li");
    entry.dataset.state = item.state;

    const marker = document.createElement("span");
    marker.className = "legend-marker";
    marker.setAttribute("aria-hidden", "true");
    marker.textContent = item.marker;
    entry.appendChild(marker);

    const label = document.createElement("span");
    label.textContent = item.label;
    entry.appendChild(label);
    list.appendChild(entry);
  }
  section.appendChild(list);
  return section;
}
