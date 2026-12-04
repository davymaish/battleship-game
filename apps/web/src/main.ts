import {
  type GameSession,
} from "./game-controller";
import { renderBoard } from "./board";
import { renderChallengePanel } from "./challenge-panel";
import { snapshotFromSession } from "./session-persistence";
import { createBrowserRuntime } from "./browser-runtime";
import { createSessionInteractions } from "./session-interactions";
import { extractCompletedResult } from "./game-results";
import { recordCompletedResult } from "./results-history";
import { createBrowserResultsStore } from "./results-storage";
import { renderResultsPanel } from "./results-panel";
import { achievementDefinitions, unlockedAchievements } from "./achievements";
import { renderAchievementsPanel } from "./achievements-panel";
import { calculatePersonalBests } from "./personal-bests";
import { renderPersonalBestsPanel } from "./personal-bests-panel";
import { calculateWinStreaks } from "./win-streaks";
import { renderWinStreaksPanel } from "./win-streaks-panel";
import { calculateDailyChallengeSummary } from "./daily-summary";
import { renderDailyChallengeSummaryPanel } from "./daily-summary-panel";
import { shareCompletedResult } from "./result-sharing";
import { exportSession, importSession } from "./session-transfer";
import { renderSessionTransferPanel } from "./session-transfer-panel";
import { collectChallengeHistory } from "./challenge-history";
import { renderChallengeHistoryPanel } from "./challenge-history-panel";
import { renderBoardLegend } from "./board-legend";
import { renderSessionSummaryPanel } from "./session-summary-panel";
import { calculateSessionStatistics } from "./session-statistics";
import { renderFleetProgressPanel } from "./fleet-progress-panel";
import { extractShotHistory } from "./shot-history";
import { renderLastShotStatusPanel } from "./last-shot-status-panel";
import { renderBoardInstructions } from "./board-instructions";
import { renderTacticalStatusPanel } from "./tactical-status-panel";
import "./style.css";

const appElement = document.querySelector<HTMLDivElement>("#app");
if (!appElement) {
  throw new Error("The v2 application root is missing.");
}
const app = appElement;
const runtime = createBrowserRuntime(() => window.localStorage);
const sessionStore = runtime.sessionStore;
const resultsStore = createBrowserResultsStore(() => window.localStorage);
let resultsArchive = resultsStore.read();
let session: GameSession = runtime.initialSession;
function persistSession(): void {
  sessionStore.write(snapshotFromSession(session));
}
const interactions = createSessionInteractions(session, (next) => {
  const wasTerminal = session.game.phase === "won" || session.game.phase === "lost";
  session = next;
  const isTerminal = session.game.phase === "won" || session.game.phase === "lost";
  if (!wasTerminal && isTerminal) {
    const result = extractCompletedResult(session, new Date());
    if (result) {
      resultsArchive = recordCompletedResult(resultsArchive, result);
      resultsStore.write(resultsArchive);
    }
  }
  persistSession();
  render();
});
function render(): void {
  app.innerHTML = "";

  const heading = document.createElement("h1");
  heading.textContent = "Battleship v2";
  app.appendChild(heading);
  app.appendChild(renderChallengePanel(session, {
    onDifficulty: (difficulty) => {
      interactions.changeDifficulty(difficulty);
    },
    onLoad: (code) => {
      interactions.loadReplay(code);
    },
  }));

  const status = document.createElement("p");
  status.textContent = session.message;
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");
  app.appendChild(status);

  app.appendChild(renderResultsPanel(resultsArchive, (result) => shareCompletedResult(result)));
  app.appendChild(renderPersonalBestsPanel(calculatePersonalBests(resultsArchive.results)));
  app.appendChild(renderWinStreaksPanel(calculateWinStreaks(resultsArchive.results)));
  app.appendChild(renderDailyChallengeSummaryPanel(calculateDailyChallengeSummary(resultsArchive.results)));
  app.appendChild(renderChallengeHistoryPanel(collectChallengeHistory(resultsArchive.results), {
    onReplay: (code) => interactions.loadReplay(code),
  }));
  app.appendChild(renderSessionTransferPanel({
    exportSession: () => exportSession(session),
    importSession: (value) => {
      const restored = importSession(value);
      if (!restored) return false;
      interactions.replace(restored);
      return true;
    },
  }));
  const unlockedIds = new Set(unlockedAchievements(resultsArchive.results).map((achievement) => achievement.id));
  app.appendChild(renderAchievementsPanel(achievementDefinitions(), unlockedIds));

  const statistics = calculateSessionStatistics(session);
  const consoleFrame = document.createElement("section");
  consoleFrame.className = "radar-console-frame";
  consoleFrame.setAttribute("aria-labelledby", "radar-console-heading");
  const consoleHeading = document.createElement("h2");
  consoleHeading.id = "radar-console-heading";
  const consoleTitle = document.createElement("span");
  consoleTitle.textContent = "Tactical display";
  const consoleMode = document.createElement("span");
  consoleMode.className = "radar-console-mode";
  consoleMode.textContent = "Targeting grid";
  consoleHeading.append(consoleTitle, consoleMode);
  consoleFrame.appendChild(consoleHeading);
  consoleFrame.appendChild(renderSessionSummaryPanel(statistics));
  consoleFrame.appendChild(renderTacticalStatusPanel(statistics));
  consoleFrame.appendChild(renderFleetProgressPanel(session, statistics));
  consoleFrame.appendChild(renderLastShotStatusPanel(extractShotHistory(session)));
  consoleFrame.appendChild(renderBoardLegend());
  consoleFrame.appendChild(renderBoardInstructions());
  consoleFrame.appendChild(renderBoard(session, (coordinate) => {
    interactions.fire(coordinate);
  }));
  app.appendChild(consoleFrame);
}

persistSession();
render();
