export function renderStartPage(container: HTMLElement): void {
  container.innerHTML = `
    <main class="start-page">
      <h1>Memory</h1>
      <button class="start-button">Start</button>
    </main>
  `;
}
