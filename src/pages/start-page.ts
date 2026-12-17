import controllerIcon from "../assets/icons/controller.svg";
import arrowIcon from "../assets/icons/arrow.svg";

/**
 * Returns the HTML of the start page.
 */
export function renderStartPage(): string {
  return `
    <main class="start-page">
    <img class="start-page__background-icon" src="${controllerIcon}">
    <header class="start-page__heading">
      <p class="start-page__subtitle">It's play time.</p>
      <h1 class="start-page__title">Ready to play?</h1>
    </header>
      <button class="start-page__button" type="button">
      <img src="${controllerIcon}">
      <span>Play</span>
      <img src="${arrowIcon}">
      </button>
    </main>
  `;
}
