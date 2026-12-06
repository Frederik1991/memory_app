/**
 * Returns the HTML of the start page.
 */
export function renderStartPage(): string {
  return `
    <main class="start-page">
      <p class="start-page__subtitle">It's play time.</p>
      <h1 class="start-page__title">Ready to play?</h1>
      <button class="start-page__button" type="button">Play</button>
    </main>
  `;
}