export class CollisionSystem {
    constructor() {
        this.collisions = [];
    }

    checkCollisions(bullets, enemies, player) {
        this.collisions = [];

        bullets.forEach(bullet => {
            if (!bullet.active) return;

            if (bullet.owner === 'player') {
                enemies.forEach(enemy => {
                    if (enemy.active && bullet.checkCollision(enemy)) {
                        this.collisions.push({
                            type: 'bullet-enemy',
                            bullet: bullet,
                            enemy: enemy,
                            x: enemy.x + enemy.width / 2,
                            y: enemy.y + enemy.height / 2
                        });
                        bullet.destroy();
                        enemy.destroy();
                    }
                });
            } else if (bullet.owner === 'enemy') {
                if (player.active && bullet.checkCollision(player)) {
                    this.collisions.push({
                        type: 'bullet-player',
                        bullet: bullet,
                        player: player,
                        x: player.x + player.width / 2,
                        y: player.y + player.height / 2
                    });
                    bullet.destroy();
                    player.takeDamage();
                }
            }
        });

        enemies.forEach(enemy => {
            if (enemy.active && player.active && enemy.checkCollision(player)) {
                this.collisions.push({
                    type: 'enemy-player',
                    enemy: enemy,
                    player: player,
                    x: player.x + player.width / 2,
                    y: player.y + player.height / 2
                });
                enemy.destroy();
                player.takeDamage();
            }
        });

        return this.collisions;
    }
}