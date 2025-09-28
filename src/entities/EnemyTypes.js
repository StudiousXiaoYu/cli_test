import { Enemy } from './Enemy.js';

export class FastEnemy extends Enemy {
    constructor(x, y) {
        super(x, y);
        this.width = 25;
        this.height = 20;
        this.speed = 150 + Math.random() * 150;
        this.velocity.y = this.speed;
        this.points = 150;
        this.health = 1;
        this.shootCooldown = 800 + Math.random() * 1000;
    }

    render(ctx) {
        ctx.fillStyle = '#FF6600';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#FF3300';
        ctx.fillRect(this.x + 3, this.y + 3, this.width - 6, this.height - 6);
        
        ctx.fillStyle = '#FFFF00';
        ctx.fillRect(this.x + this.width/2 - 2, this.y + this.height/2 - 2, 4, 4);
    }
}

export class HeavyEnemy extends Enemy {
    constructor(x, y) {
        super(x, y);
        this.width = 40;
        this.height = 35;
        this.speed = 60 + Math.random() * 40;
        this.velocity.y = this.speed;
        this.points = 300;
        this.health = 3;
        this.shootCooldown = 600 + Math.random() * 800;
    }

    render(ctx) {
        ctx.fillStyle = '#444444';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#222222';
        ctx.fillRect(this.x + 5, this.y + 5, this.width - 10, this.height - 10);
        
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(this.x + 15, this.y + 12, 10, 8);
        
        ctx.fillStyle = '#666666';
        ctx.fillRect(this.x - 8, this.y + 10, 8, 15);
        ctx.fillRect(this.x + this.width, this.y + 10, 8, 15);
    }

    takeDamage() {
        this.health--;
        if (this.health <= 0) {
            this.destroy();
            return true;
        }
        return false;
    }
}

export class BossEnemy extends Enemy {
    constructor(x, y) {
        super(x, y);
        this.width = 80;
        this.height = 60;
        this.speed = 30;
        this.velocity.y = this.speed;
        this.points = 1000;
        this.health = 10;
        this.maxHealth = 10;
        this.shootCooldown = 300;
        this.movePattern = 'zigzag';
        this.moveTimer = 0;
        this.direction = 1;
    }

    update(deltaTime, canvasHeight, canvasWidth) {
        this.moveTimer += deltaTime;
        
        if (this.movePattern === 'zigzag' && this.moveTimer > 2) {
            this.direction *= -1;
            this.moveTimer = 0;
        }
        
        this.velocity.x = this.direction * 50;
        
        if (this.x <= 0 || this.x >= canvasWidth - this.width) {
            this.direction *= -1;
        }
        
        super.update(deltaTime, canvasHeight);
    }

    render(ctx) {
        ctx.fillStyle = '#800080';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#400040';
        ctx.fillRect(this.x + 10, this.y + 10, this.width - 20, this.height - 20);
        
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(this.x + 30, this.y + 20, 20, 15);
        
        ctx.fillStyle = '#666666';
        for(let i = 0; i < 3; i++) {
            ctx.fillRect(this.x - 10, this.y + 15 + i * 15, 10, 8);
            ctx.fillRect(this.x + this.width, this.y + 15 + i * 15, 10, 8);
        }
        
        const healthBarWidth = this.width;
        const healthPercent = this.health / this.maxHealth;
        
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(this.x, this.y - 8, healthBarWidth, 4);
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(this.x, this.y - 8, healthBarWidth * healthPercent, 4);
    }

    takeDamage() {
        this.health--;
        if (this.health <= 0) {
            this.destroy();
            return true;
        }
        return false;
    }

    canShoot() {
        return Date.now() - this.lastShot > this.shootCooldown;
    }
}