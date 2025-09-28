import { Player } from './entities/Player.js';
import { Enemy } from './entities/Enemy.js';
import { FastEnemy, HeavyEnemy, BossEnemy } from './entities/EnemyTypes.js';
import { Bullet } from './entities/Bullet.js';
import { PowerUp } from './entities/PowerUp.js';
import { CollisionSystem } from './systems/CollisionSystem.js';
import { ParticleSystem } from './systems/ParticleSystem.js';
import { AudioSystem } from './systems/AudioSystem.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.gameState = 'menu';
        this.score = 0;
        this.level = 1;
        
        this.player = new Player(this.width / 2 - 20, this.height - 60);
        this.enemies = [];
        this.bullets = [];
        this.powerUps = [];
        
        this.collisionSystem = new CollisionSystem();
        this.particleSystem = new ParticleSystem();
        this.audioSystem = new AudioSystem();
        
        this.input = {
            left: false,
            right: false,
            up: false,
            down: false,
            space: false
        };
        
        this.lastEnemySpawn = 0;
        this.enemySpawnRate = 2000;
        this.lastTime = 0;
        this.lastPowerUpSpawn = 0;
        this.powerUpSpawnRate = 8000;
        this.wave = 1;
        this.enemiesInWave = 0;
        this.maxEnemiesInWave = 5;
        
        this.setupInput();
    }

    setupInput() {
        window.addEventListener('keydown', (e) => {
            switch(e.code) {
                case 'ArrowLeft':
                case 'KeyA':
                    this.input.left = true;
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    this.input.right = true;
                    break;
                case 'ArrowUp':
                case 'KeyW':
                    this.input.up = true;
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    this.input.down = true;
                    break;
                case 'Space':
                    this.input.space = true;
                    e.preventDefault();
                    break;
            }
        });

        window.addEventListener('keyup', (e) => {
            switch(e.code) {
                case 'ArrowLeft':
                case 'KeyA':
                    this.input.left = false;
                    break;
                case 'ArrowRight':
                case 'KeyD':
                    this.input.right = false;
                    break;
                case 'ArrowUp':
                case 'KeyW':
                    this.input.up = false;
                    break;
                case 'ArrowDown':
                case 'KeyS':
                    this.input.down = false;
                    break;
                case 'Space':
                    this.input.space = false;
                    break;
            }
        });
    }

    start() {
        this.gameState = 'playing';
        this.score = 0;
        this.level = 1;
        this.wave = 1;
        this.enemiesInWave = 0;
        this.player = new Player(this.width / 2 - 20, this.height - 60);
        this.enemies = [];
        this.bullets = [];
        this.powerUps = [];
        this.particleSystem.clear();
        
        this.updateUI();
        this.gameLoop();
    }

    gameLoop(currentTime = 0) {
        if (this.gameState !== 'playing') return;
        
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame((time) => this.gameLoop(time));
    }

    update(deltaTime) {
        if (deltaTime > 0.1) deltaTime = 0.1;
        
        this.player.update(deltaTime, this.input, this.width, this.height);
        
        if (this.input.space && this.player.shoot()) {
            this.createPlayerBullets();
            this.audioSystem.playShoot();
        }
        
        this.spawnEnemies();
        this.spawnPowerUps();
        
        this.enemies.forEach(enemy => {
            if (enemy instanceof BossEnemy) {
                enemy.update(deltaTime, this.height, this.width);
            } else {
                enemy.update(deltaTime, this.height);
            }
            
            if (Math.random() < 0.001 && enemy.shoot()) {
                this.bullets.push(new Bullet(
                    enemy.x + enemy.width / 2 - 2,
                    enemy.y + enemy.height,
                    'down',
                    'enemy'
                ));
                this.audioSystem.playEnemyShoot();
            }
        });
        
        this.powerUps.forEach(powerUp => powerUp.update(deltaTime, this.height));
        
        this.bullets.forEach(bullet => bullet.update(deltaTime, this.height));
        
        const collisions = this.collisionSystem.checkCollisions(this.bullets, this.enemies, this.player);
        
        collisions.forEach(collision => {
            this.particleSystem.createExplosion(collision.x, collision.y, 8);
            if (collision.type === 'bullet-enemy') {
                if (collision.enemy instanceof HeavyEnemy || collision.enemy instanceof BossEnemy) {
                    if (collision.enemy.takeDamage()) {
                        this.score += collision.enemy.points;
                        this.audioSystem.playExplosion();
                    } else {
                        this.audioSystem.playBossHit();
                    }
                } else {
                    this.score += collision.enemy.points;
                    this.audioSystem.playExplosion();
                }
                this.updateUI();
            } else if (collision.type === 'bullet-player' || collision.type === 'enemy-player') {
                this.audioSystem.playHit();
            }
        });
        
        this.checkPowerUpCollisions();
        
        this.particleSystem.update(deltaTime);
        
        this.enemies = this.enemies.filter(enemy => enemy.active);
        this.bullets = this.bullets.filter(bullet => bullet.active);
        this.powerUps = this.powerUps.filter(powerUp => powerUp.active);
        
        if (!this.player.active) {
            this.gameOver();
        }
        
        if (this.score > 0 && this.score % 1000 === 0) {
            this.level++;
            this.enemySpawnRate = Math.max(500, this.enemySpawnRate - 100);
        }
    }

    spawnEnemies() {
        const now = Date.now();
        if (now - this.lastEnemySpawn > this.enemySpawnRate && this.enemiesInWave < this.maxEnemiesInWave) {
            const x = Math.random() * (this.width - 40);
            let enemy;
            
            const rand = Math.random();
            if (this.level >= 3 && rand < 0.1) {
                enemy = new BossEnemy(x, -60);
            } else if (this.level >= 2 && rand < 0.3) {
                enemy = new HeavyEnemy(x, -35);
            } else if (rand < 0.4) {
                enemy = new FastEnemy(x, -25);
            } else {
                enemy = new Enemy(x, -30);
            }
            
            this.enemies.push(enemy);
            this.enemiesInWave++;
            this.lastEnemySpawn = now;
        }
        
        if (this.enemiesInWave >= this.maxEnemiesInWave && this.enemies.length === 0) {
            this.wave++;
            this.enemiesInWave = 0;
            this.maxEnemiesInWave = Math.min(10, 5 + this.wave);
            this.audioSystem.playLevelUp();
        }
    }

    spawnPowerUps() {
        const now = Date.now();
        if (now - this.lastPowerUpSpawn > this.powerUpSpawnRate) {
            const powerUpTypes = ['rapid_fire', 'triple_shot', 'shield', 'health', 'laser_beam'];
            const randomType = powerUpTypes[Math.floor(Math.random() * powerUpTypes.length)];
            
            this.powerUps.push(new PowerUp(
                Math.random() * (this.width - 25),
                -25,
                randomType
            ));
            
            this.lastPowerUpSpawn = now;
        }
    }

    createPlayerBullets() {
        const pattern = this.player.getShootPattern();
        const centerX = this.player.x + this.player.width / 2 - 2;
        const bulletY = this.player.y;
        
        switch(pattern) {
            case 'triple':
                this.bullets.push(new Bullet(centerX, bulletY, 'up', 'player', 'triple'));
                this.bullets.push(new Bullet(centerX - 15, bulletY + 5, 'up', 'player', 'triple'));
                this.bullets.push(new Bullet(centerX + 15, bulletY + 5, 'up', 'player', 'triple'));
                break;
            case 'laser':
                this.bullets.push(new Bullet(centerX - 1, bulletY, 'up', 'player', 'laser'));
                break;
            default:
                this.bullets.push(new Bullet(centerX, bulletY, 'up', 'player'));
        }
    }

    checkPowerUpCollisions() {
        this.powerUps.forEach(powerUp => {
            if (powerUp.active && this.player.active && powerUp.checkCollision(this.player)) {
                powerUp.applyEffect(this.player, this);
            }
        });
    }

    render() {
        this.ctx.fillStyle = '#000011';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.renderStars();
        
        if (this.player.active) {
            this.player.render(this.ctx);
        }
        
        this.enemies.forEach(enemy => enemy.render(this.ctx));
        this.bullets.forEach(bullet => bullet.render(this.ctx));
        this.powerUps.forEach(powerUp => powerUp.render(this.ctx));
        
        this.particleSystem.render(this.ctx);
    }

    renderStars() {
        this.ctx.fillStyle = '#FFFFFF';
        for (let i = 0; i < 50; i++) {
            const x = (i * 37) % this.width;
            const y = (i * 23 + Date.now() * 0.01) % this.height;
            this.ctx.fillRect(x, y, 1, 1);
        }
    }

    updateUI() {
        document.getElementById('score').textContent = `Score: ${this.score}`;
        document.getElementById('lives').textContent = `Lives: ${this.player.health}`;
        
        const waveElement = document.getElementById('wave');
        if (waveElement) {
            waveElement.textContent = `Wave: ${this.wave}`;
        }
    }

    gameOver() {
        this.gameState = 'gameOver';
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('gameOver').classList.remove('hidden');
        this.audioSystem.playGameOver();
    }

    restart() {
        document.getElementById('gameOver').classList.add('hidden');
        this.start();
    }
}