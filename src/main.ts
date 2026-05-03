import './style.css';
import { Game } from './game/Game';

document.addEventListener('DOMContentLoaded', () => {
  const game = new Game();
  game.start();
});

if (import.meta.hot) {
  import.meta.hot.accept();
}
