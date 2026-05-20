import { Display } from "./Display";
import { SimulationConfig } from "./GlobalConfig";
import { Particle } from "./Particle";

export class GravitySimulation {
    private readonly particles: Particle[] = [];
    private pauseTime = 0;
    public lastTime = 0;
    public accumulatedTime = 0;
    public readonly display: Display;

    constructor(private readonly config: SimulationConfig) {
        this.display = new Display();
    }

    public start() {
        requestAnimationFrame(this.loop);
    }

    private readonly loop = (timestamp: number): void => {
        this.update(timestamp);
        requestAnimationFrame(this.loop);
    };

    public update(timestamp: number): void {
        if (!this.config.playing) {
            if (this.lastTime !== 0 && this.pauseTime === 0) {
                this.pauseTime = timestamp;
            }
            return;
        }
        if (this.config.reset) {
            this.config.reset = false;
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

        while (this.accumulatedTime >= SimulationConfig.FIXED_TIME_STEP) {
            for (let i = 0; i < this.particles.length; i++) {
                for (let j = i + 1; j < this.particles.length; j++) {
                    this.particles[i].applyInteraction(this.particles[j]);
                }
            }
            for (const p of this.particles) {
                p.integrateAcceleration(SimulationConfig.FIXED_TIME_STEP);
            }
            for (const p of this.particles) {
                p.updatePosition(SimulationConfig.FIXED_TIME_STEP);
            }
            this.accumulatedTime -= SimulationConfig.FIXED_TIME_STEP;
        }
        this.display.renderParticles(
            this.particles,
            this.accumulatedTime / SimulationConfig.FIXED_TIME_STEP,
        );
    }

    private initialize(): void {
        for (let i = 0; i < this.config.particlesCount; i++) {
            this.particles.push(new Particle({ radius: this.config.particleRadius }, this.config));
        }
    }

    private reset(): void {
        this.particles.length = 0;
        this.initialize();
    }
}
