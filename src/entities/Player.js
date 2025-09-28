import { GameObject } from './GameObject.js';

export class Player extends GameObject {
    constructor(x, y) {
        super(x, y, 40, 30);
        this.speed = 300;
        this.health = 3;
        this.maxHealth = 5;
        this.lastShot = 0;
        this.shootCooldown = 200;
        this.baseCooldown = 200;
        this.powerUps = {};
        this.shieldActive = false;
        this.weaponLevel = 1;
    }

    update(deltaTime, input, canvasWidth, canvasHeight) {
        if (input.left && this.x > 0) {
            this.velocity.x = -this.speed;
        } else if (input.right && this.x < canvasWidth - this.width) {
            this.velocity.x = this.speed;
        } else {
            this.velocity.x = 0;
        }

        if (input.up && this.y > 0) {
            this.velocity.y = -this.speed;
        } else if (input.down && this.y < canvasHeight - this.height) {
            this.velocity.y = this.speed;
        } else {
            this.velocity.y = 0;
        }

        super.update(deltaTime);

        this.x = Math.max(0, Math.min(canvasWidth - this.width, this.x));
        this.y = Math.max(0, Math.min(canvasHeight - this.height, this.y));
        
        this.updatePowerUps(deltaTime);
    }

    render(ctx) {
        if (this.shieldActive) {
            ctx.strokeStyle = '#00FFFF';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(this.x + this.width/2, this.y + this.height/2, 30, 0, Math.PI * 2);
            ctx.stroke();
        }
        
        ctx.fillStyle = '#00FF00';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(this.x + 5, this.y + 10, 30, 10);
        
        ctx.fillStyle = this.powerUps.rapid_fire ? '#FFD700' : '#FF0000';
        ctx.fillRect(this.x + 15, this.y + 5, 10, 5);
        ctx.fillRect(this.x + 15, this.y + 20, 10, 5);
        
        this.renderPowerUpIndicators(ctx);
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

    takeDamage() {
        if (this.shieldActive) {
            this.deactivatePowerUp('shield');
            return;
        }
        
        this.health--;
        if (this.health <= 0) {
            this.destroy();
        }
    }

    activatePowerUp(type, duration) {
        this.powerUps[type] = {
            timeLeft: duration,
            active: true
        };
        
        switch(type) {
            case 'rapid_fire':
                this.shootCooldown = this.baseCooldown * 0.3;
                break;
            case 'shield':
                this.shieldActive = true;
                break;
            case 'laser_beam':
                this.weaponLevel = 3;
                break;
        }
    }

    deactivatePowerUp(type) {
        if (this.powerUps[type]) {
            this.powerUps[type].active = false;
            delete this.powerUps[type];
        }
        
        switch(type) {
            case 'rapid_fire':
                this.shootCooldown = this.baseCooldown;
                break;
            case 'shield':
                this.shieldActive = false;
                break;
            case 'laser_beam':
                this.weaponLevel = 1;
                break;
        }
    }

    updatePowerUps(deltaTime) {
        const deltaMs = deltaTime * 1000;
        
        Object.keys(this.powerUps).forEach(type => {
            const powerUp = this.powerUps[type];
            powerUp.timeLeft -= deltaMs;
            
            if (powerUp.timeLeft <= 0) {
                this.deactivatePowerUp(type);
            }
        });
    }

    renderPowerUpIndicators(ctx) {
        let yOffset = this.y - 15;
        
        Object.keys(this.powerUps).forEach(type => {
            const powerUp = this.powerUps[type];
            const progress = powerUp.timeLeft / 5000;
            
            ctx.fillStyle = progress > 0.3 ? '#00FF00' : '#FF4500';
            ctx.fillRect(this.x, yOffset, this.width * progress, 3);
            
            ctx.strokeStyle = '#FFFFFF';
            ctx.strokeRect(this.x, yOffset, this.width, 3);
            
            yOffset -= 5;
        });
    }

    getShootPattern() {
        if (this.powerUps.triple_shot) {
            return 'triple';
        } else if (this.powerUps.laser_beam) {
            return 'laser';
        }
        return 'single';
    }
}