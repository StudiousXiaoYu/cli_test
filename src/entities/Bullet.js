import { GameObject } from './GameObject.js';

export class Bullet extends GameObject {
    constructor(x, y, direction = 'up', owner = 'player', type = 'normal') {
        super(x, y, 4, 8);
        this.owner = owner;
        this.type = type;
        this.speed = direction === 'up' ? -400 : 300;
        this.velocity.y = this.speed;
        this.damage = 1;
        
        this.setupBulletType(type);
    }

    setupBulletType(type) {
        switch(type) {
            case 'laser':
                this.width = 6;
                this.height = 20;
                this.color = '#FF4500';
                this.damage = 2;
                break;
            case 'triple':
                this.color = '#00FFFF';
                break;
            default:
                this.color = this.owner === 'player' ? '#00FF00' : '#FF0000';
        }
    }

    update(deltaTime, canvasHeight) {
        super.update(deltaTime);
        
        if (this.y < -this.height || this.y > canvasHeight) {
            this.destroy();
        }
    }

    render(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        if (this.type === 'laser') {
            ctx.fillStyle = '#FFFF00';
            ctx.fillRect(this.x + 1, this.y, this.width - 2, this.height);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(this.x + 2, this.y, this.width - 4, this.height);
        } else if (this.owner === 'player') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(this.x + 1, this.y, 2, this.height);
        }
    }
}