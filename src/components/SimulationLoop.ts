import { GlobalConfig } from "./GlobalConfig.ts";
import { Particle } from "./Particle.ts";
import { Display } from "./Display.ts";

export class SimulationLoop {
    private lastTime = 0;
    private accumulatedTime = 0;
    private spawnTimer = 0;
    private readonly particlePool: Particle[];
    private readonly particles: Particle[];
    private readonly display: Display;
    private static readonly MAX_PARTICLES = 10;

    constructor() {
        this.particlePool = [];
        for (let i = 0; i < SimulationLoop.MAX_PARTICLES; i++) {
            this.particlePool.push(new Particle());
        }
        this.particles = [this.particlePool.pop()!];
        this.display = new Display();
    }

    public start() {
        requestAnimationFrame(this.loop)
    }

    private readonly loop = (timestamp: number): void => {
        this.update(timestamp);
        requestAnimationFrame(this.loop);
    }

    private update(timestamp: number): void {
        if (this.lastTime === 0) {
            this.lastTime = timestamp;
        }

        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        this.accumulatedTime += deltaTime;
        this.spawnNewParticles(deltaTime);

        while (this.accumulatedTime >= GlobalConfig.FIXED_TIME_STEP) {
            for (let i = 0; i < this.particles.length; i++) {
                for (let j = i + 1; j < this.particles.length; j++) {
                    this.particles[i].resolveCollisions(this.particles[j]);
                }
            }
            this.particles.forEach((p) => p.updatePosition(GlobalConfig.FIXED_TIME_STEP));
            this.accumulatedTime -= GlobalConfig.FIXED_TIME_STEP;
        }

        this.display.renderParticles(this.particles, this.accumulatedTime / GlobalConfig.FIXED_TIME_STEP);
    };

    private spawnNewParticles(deltaTime: number): void {
        const RATE = .5;
        this.spawnTimer += deltaTime;
        if (this.spawnTimer < RATE || !this.particlePool.length) {
            return;
        }
        const particle = this.particlePool.pop();
        this.particles.push(particle!);
        this.spawnTimer = 0;
    }
}