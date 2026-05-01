import { Particle } from "./Particle.ts";
import { GlobalConfig } from "./GlobalConfig.ts";
import { Display } from "./Display.ts";

export class GravitySimulation {
    private readonly particles: Particle[] = [];
    private pauseTime = 0;
    public lastTime = 0;
    public accumulatedTime = 0;
    public readonly display: Display;

    constructor() {
        this.display = new Display();
    }

    public start() {
        requestAnimationFrame(this.loop)
    }

    private readonly loop = (timestamp: number): void => {
        this.update(timestamp);
        requestAnimationFrame(this.loop);
    }

    public update(timestamp: number): void {
        if (!GlobalConfig.isPlaying()) {
            if (this.lastTime !== 0 && this.pauseTime === 0) {
                this.pauseTime = timestamp;
            }
            return;
        }
        if (GlobalConfig.isReset()) {
            GlobalConfig.toggleReset();
            this.reset();
        }
        if (this.lastTime === 0) {
            this.initialize();
            this.lastTime = timestamp;
        }
        if (this.pauseTime > 0) {
            const pauseDelta = timestamp - this.pauseTime;
            this.lastTime += pauseDelta;
            this.pauseTime = 0;
        }

        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;
        this.accumulatedTime += deltaTime;

        while (this.accumulatedTime >= GlobalConfig.FIXED_TIME_STEP) {
            for (let i = 0; i < this.particles.length; i++) {
                for (let j = i + 1; j < this.particles.length; j++) {
                    this.particles[i].applyInteraction(this.particles[j]);
                }
            }
            this.particles.forEach((p) => p.integrateAcceleration(GlobalConfig.FIXED_TIME_STEP));
            this.particles.forEach((p) => p.updatePosition(GlobalConfig.FIXED_TIME_STEP));
            this.accumulatedTime -= GlobalConfig.FIXED_TIME_STEP;
        }
        this.display.renderParticles(this.particles, this.accumulatedTime / GlobalConfig.FIXED_TIME_STEP);
    }

    private initialize(): void {
        for (let i = 0; i < GlobalConfig.getParticlesCount(); i++) {
            this.particles.push(new Particle({ radius: GlobalConfig.getParticleRadius() }));
        }
    }

    private reset(): void {
        this.particles.length = 0;
        this.initialize();
    }
}
