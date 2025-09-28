import { GameObject } from './GameObject.js';

export class Enemy extends GameObject {
    constructor(x, y) {
        super(x, y, 30, 25);
        this.speed = 100 + Math.random() * 100;
        this.velocity.y = this.speed;
        this.lastShot = 0;
        this.shootCooldown = 1000 + Math.random() * 1500;
        this.points = 100;
    }

    update(deltaTime, canvasHeight) {
        super.update(deltaTime);
        
        if (this.y > canvasHeight) {
            this.destroy();
        }
    }

    render(ctx) {
        ctx.fillStyle = '#666666';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#333333';
        ctx.fillRect(this.x + 5, this.y + 5, 20, 15);
        
        ctx.fillStyle = '#FF0000';
        ctx.fillRect(this.x + 12, this.y + 10, 6, 5);
        
        ctx.fillStyle = '#888888';
        ctx.fillRect(this.x - 5, this.y + 8, 5, 9);
        ctx.fillRect(this.x + this.width, this.y + 8, 5, 9);
    }

    canShoot() {
        return Date.now() - this.lastShot > this.shootCooldown;
    }

    shoot() {
        if (this.canShoot()) {
            this.lastShot = Date.now();
            return true;
        }
        return false;
    }
}