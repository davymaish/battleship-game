export const BOARD_INSTRUCTIONS_ID = "board-instructions";
export const BOARD_INSTRUCTIONS_TEXT = "Keyboard: use arrow keys to move between cells, then press Enter to fire.";

export function renderBoardInstructions(): HTMLElement {
  const aside = document.createElement("aside");
  aside.className = "board-instructions";
  aside.id = BOARD_INSTRUCTIONS_ID;
  aside.setAttribute("aria-label", "Board controls");
  aside.textContent = BOARD_INSTRUCTIONS_TEXT;
  return aside;
}
