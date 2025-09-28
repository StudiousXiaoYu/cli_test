import { GameObject } from './GameObject.js';

export class PowerUp extends GameObject {
    constructor(x, y, type) {
        super(x, y, 25, 25);
        this.type = type;
        this.speed = 80;
        this.velocity.y = this.speed;
        this.bobOffset = Math.random() * Math.PI * 2;
        this.bobSpeed = 3;
        this.originalY = y;
        
        this.config = this.getPowerUpConfig(type);
    }

    getPowerUpConfig(type) {
        const configs = {
            'rapid_fire': {
                color: '#FFD700',
                secondaryColor: '#FFA500',
                duration: 5000,
                description: 'Rapid Fire'
            },
            'triple_shot': {
                color: '#00FFFF',
                secondaryColor: '#0080FF',
                duration: 8000,
                description: 'Triple Shot'
            },
            'shield': {
                color: '#00FF00',
                secondaryColor: '#80FF80',
                duration: 10000,
                description: 'Energy Shield'
            },
            'health': {
                color: '#FF0080',
                secondaryColor: '#FF80C0',
                duration: 0,
                description: 'Health Pack'
            },
            'laser_beam': {
                color: '#FF4500',
                secondaryColor: '#FF8C00',
                duration: 6000,
                description: 'Laser Beam'
            }
        };
        return configs[type] || configs['rapid_fire'];
    }

    update(deltaTime, canvasHeight) {
        super.update(deltaTime);
        
        this.originalY += this.velocity.y * deltaTime;
        this.y = this.originalY + Math.sin(Date.now() * 0.001 * this.bobSpeed + this.bobOffset) * 5;
        
        if (this.originalY > canvasHeight) {
            this.destroy();
        }
    }

    render(ctx) {
        const time = Date.now() * 0.005;
        
        ctx.save();
        
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.config.color;
        
        ctx.fillStyle = this.config.color;
        ctx.fillRect(this.x + 3, this.y + 3, this.width - 6, this.height - 6);
        
        ctx.fillStyle = this.config.secondaryColor;
        ctx.fillRect(this.x + 6, this.y + 6, this.width - 12, this.height - 12);
        
        ctx.fillStyle = '#FFFFFF';
        const pulseSize = 2 + Math.sin(time) * 1;
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        ctx.fillRect(centerX - pulseSize, centerY - pulseSize, pulseSize * 2, pulseSize * 2);
        
        this.renderTypeIndicator(ctx, centerX, centerY);
        
        ctx.restore();
    }

    renderTypeIndicator(ctx, centerX, centerY) {
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        
        let indicator = '';
        switch(this.type) {
            case 'rapid_fire': indicator = 'R'; break;
            case 'triple_shot': indicator = '3'; break;
            case 'shield': indicator = 'S'; break;
            case 'health': indicator = '+'; break;
            case 'laser_beam': indicator = 'L'; break;
        }
        
        ctx.fillText(indicator, centerX, centerY + 4);
    }

    applyEffect(player, game) {
        switch(this.type) {
            case 'rapid_fire':
                player.activatePowerUp('rapid_fire', this.config.duration);
                break;
            case 'triple_shot':
                player.activatePowerUp('triple_shot', this.config.duration);
                break;
            case 'shield':
                player.activatePowerUp('shield', this.config.duration);
                break;
            case 'health':
                player.health = Math.min(player.maxHealth || 3, player.health + 1);
                game.updateUI();
                break;
            case 'laser_beam':
                player.activatePowerUp('laser_beam', this.config.duration);
                break;
        }
        
        game.audioSystem.playPowerUp();
        this.destroy();
    }
}