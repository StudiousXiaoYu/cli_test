import { Game } from './Game.js';

class GameManager {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.game = new Game(this.canvas);
        this.setupUI();
    }

    setupUI() {
        const startButton = document.getElementById('startButton');
        const restartButton = document.getElementById('restartButton');
        const instructionsButton = document.getElementById('instructionsButton');
        const gameMenu = document.getElementById('gameMenu');

        startButton.addEventListener('click', () => {
            gameMenu.classList.add('hidden');
            this.game.start();
        });

        restartButton.addEventListener('click', () => {
            this.game.restart();
        });

        instructionsButton.addEventListener('click', () => {
            alert('Instructions:\n\n' +
                  'Use WASD or Arrow Keys to move your X-wing fighter\n' +
                  'Press SPACE to shoot laser bolts\n' +
                  'Destroy TIE fighters to earn points\n' +
                  'Avoid enemy fire and collisions\n' +
                  'You have 3 lives - good luck, pilot!');
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new GameManager();
});