export class AudioSystem {
    constructor() {
        this.audioContext = null;
        this.sounds = {};
        this.enabled = true;
        this.init();
    }

    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.warn('Web Audio API not supported');
            this.enabled = false;
        }
    }

    createTone(frequency, duration, type = 'sine', volume = 0.1) {
        if (!this.enabled || !this.audioContext) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);

        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);

        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }

    playShoot() {
        this.createTone(800, 0.1, 'square', 0.05);
        setTimeout(() => {
            this.createTone(600, 0.05, 'square', 0.03);
        }, 50);
    }

    playEnemyShoot() {
        this.createTone(300, 0.15, 'sawtooth', 0.04);
    }

    playExplosion() {
        this.createTone(150, 0.3, 'sawtooth', 0.1);
        setTimeout(() => {
            this.createTone(100, 0.2, 'square', 0.08);
        }, 100);
    }

    playHit() {
        this.createTone(200, 0.2, 'triangle', 0.06);
    }

    playGameOver() {
        const notes = [440, 392, 349, 294, 262];
        notes.forEach((freq, index) => {
            setTimeout(() => {
                this.createTone(freq, 0.5, 'sine', 0.1);
            }, index * 200);
        });
    }

    playPowerUp() {
        const notes = [523, 659, 784, 1047];
        notes.forEach((freq, index) => {
            setTimeout(() => {
                this.createTone(freq, 0.15, 'sine', 0.08);
            }, index * 50);
        });
    }

    playBossHit() {
        this.createTone(120, 0.3, 'sawtooth', 0.12);
        setTimeout(() => {
            this.createTone(80, 0.2, 'triangle', 0.1);
        }, 150);
    }

    playLevelUp() {
        const melody = [523, 587, 659, 698, 784];
        melody.forEach((freq, index) => {
            setTimeout(() => {
                this.createTone(freq, 0.2, 'triangle', 0.1);
            }, index * 100);
        });
    }

    enable() {
        this.enabled = true;
        if (this.audioContext && this.audioContext.state === 'suspended') {
            this.audioContext.resume();
        }
    }

    disable() {
        this.enabled = false;
        if (this.audioContext) {
            this.audioContext.suspend();
        }
    }
}