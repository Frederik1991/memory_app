import "./styles/main.scss";
import { renderStartPage } from "./pages/start-page";

const app = document.querySelector<HTMLElement>("#app");

if (app) {
  renderStartPage(app);
}