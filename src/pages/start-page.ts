/**
 * Returns the HTML of the start page.
 */
export function renderStartPage(): string {
  return `
    <main class="start-page">
    <header class="start-page__heading">
      <p class="start-page__subtitle">It's play time.</p>
      <h1 class="start-page__title">Ready to play?</h1>
    </header>
      <button class="start-page__button" type="button">Play</button>
    </main>
  `;
}
