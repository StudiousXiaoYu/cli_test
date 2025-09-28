class Particle {
    constructor(x, y, color = '#FF4500') {
        this.x = x;
        this.y = y;
        this.velocity = {
            x: (Math.random() - 0.5) * 200,
            y: (Math.random() - 0.5) * 200
        };
        this.life = 1.0;
        this.decay = 2.0 + Math.random() * 2.0;
        this.size = 2 + Math.random() * 3;
        this.color = color;
    }

    update(deltaTime) {
        this.x += this.velocity.x * deltaTime;
        this.y += this.velocity.y * deltaTime;
        this.life -= this.decay * deltaTime;
        return this.life > 0;
    }

    render(ctx) {
        const alpha = Math.max(0, this.life);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
        ctx.globalAlpha = 1.0;
    }
}

export class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    createExplosion(x, y, count = 10, color = '#FF4500') {
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(x, y, color));
        }
    }

    update(deltaTime) {
        this.particles = this.particles.filter(particle => particle.update(deltaTime));
    }

    render(ctx) {
        this.particles.forEach(particle => particle.render(ctx));
    }

    clear() {
        this.particles = [];
    }
}