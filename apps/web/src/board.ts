import type { Coordinate } from "@battleship/game-core";
import type { GameSession } from "./game-controller";
import { columnLabel, rowLabel } from "./board-coordinates";
import { boardShotStates, coordinateKey } from "./board-shot-state";
import { cellAriaLabel, cellDataState, shotMarker } from "./ui-accessibility";
import { moveCoordinate } from "./keyboard-controls";
import { BOARD_INSTRUCTIONS_ID } from "./board-instructions";

export function renderBoard(
  session: GameSession,
  onFire: (coordinate: Coordinate) => void,
): HTMLElement {
  const board = document.createElement("div");
  board.className = "board";
  board.setAttribute("role", "grid");
  board.setAttribute("aria-label", "Battleship board");
  board.setAttribute("aria-describedby", BOARD_INSTRUCTIONS_ID);
  board.setAttribute("aria-keyshortcuts", "ArrowUp ArrowDown ArrowLeft ArrowRight");
  board.title = "Use arrow keys to move between cells, then press Enter to fire.";
  const cosmos = document.createElement("div");
  cosmos.className = "board-cosmos";
  cosmos.setAttribute("aria-hidden", "true");
  board.appendChild(cosmos);
  const shotStates = boardShotStates(session);
  const boardSize = session.game.config.boardSize;
  const addLabel = (className: string, text: string): void => {
    const label = document.createElement("span");
    label.className = className;
    label.setAttribute("aria-hidden", "true");
    label.textContent = text;
    board.appendChild(label);
  };

  addLabel("board-coordinate board-coordinate-corner", "");
  for (let column = 0; column < boardSize; column += 1) {
    addLabel("board-coordinate board-column-label", columnLabel(column));
  }

  for (let row = 0; row < boardSize; row += 1) {
    addLabel("board-coordinate board-row-label", rowLabel(row));
    for (let column = 0; column < boardSize; column += 1) {
      const coordinate: Coordinate = { row, column };
      const button = document.createElement("button");
      button.type = "button";
      button.className = "cell";
      const shotState = shotStates.get(coordinateKey(coordinate)) ?? null;
      const selected = shotState !== null;
      const terminal = session.game.phase === "won" || session.game.phase === "lost";
      button.setAttribute("role", "gridcell");
      button.setAttribute("aria-rowindex", String(row + 1));
      button.setAttribute("aria-colindex", String(column + 1));
      button.setAttribute("aria-label", cellAriaLabel(row, column, shotState));
      button.setAttribute("aria-pressed", String(selected));
      button.dataset.state = cellDataState(shotState, terminal);
      button.dataset.row = String(row);
      button.dataset.column = String(column);
      const marker = shotMarker(shotState);
      if (marker) {
        const markerElement = document.createElement("span");
        markerElement.className = "cell-marker";
        markerElement.setAttribute("aria-hidden", "true");
        markerElement.textContent = marker;
        button.appendChild(markerElement);
      }
      button.disabled = terminal || selected;
      button.addEventListener("click", () => onFire(coordinate));
      button.addEventListener("keydown", (event) => {
        const next = moveCoordinate(coordinate, event.key, session.game.config.boardSize);
        if (!next) return;
        event.preventDefault();
        const selector = `[data-row="${next.row}"][data-column="${next.column}"]`;
        const nextButton = board.querySelector<HTMLButtonElement>(selector);
        nextButton?.focus();
      });
      board.appendChild(button);
    }
  }

  return board;
}
