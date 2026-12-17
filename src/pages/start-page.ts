import controllerIcon from "../assets/icons/controller.svg";
import arrowIcon from "../assets/icons/arrow.svg";
import backgroundIcon from "../assets/icons/controller-background.svg";

/**
 * Returns the HTML of the start page.
 */
export function renderStartPage(): string {
  return `
    <main class="start-page">
    <img class="start-page__background-icon" src="${backgroundIcon}">
    <header class="start-page__heading">
      <p class="start-page__subtitle">It's play time.</p>
      <h1 class="start-page__title">Ready to play?</h1>
    </header>
      ${renderPlayButton()}
    </main>
  `;
}

function renderPlayButton(): string {
  return `
  <button class="start-page__button" type="button">
  <img class="start-page__button-icon" src="${controllerIcon}" alt="">
      <span>Play</span>
      <img class="start-page__button-arrow" src="${arrowIcon}" alt="">
  </button>
  `;
}
