import "./styles/main.scss";
import { renderStartPage } from "./pages/start-page";

const CONTENT = document.getElementById("app") as HTMLElement;

/**
 * Starts the app and shows the start page.
 */
function init(): void {
  CONTENT.innerHTML = renderStartPage();
}

init();