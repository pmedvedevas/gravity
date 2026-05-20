import { SimulationConfig } from "./GlobalConfig";
import type { Particle } from "./Particle";

export class Display {
    private readonly context = SimulationConfig.CANVAS.getContext("2d") as CanvasRenderingContext2D;

    public renderParticles(particles: Particle[], shiftRatio: number) {
        if (!this.context) {
            throw new Error("Canvas context not found!");
        }
        this.clearCanvas();
        for (const particle of particles) {
            this.drawParticle(particle, shiftRatio);
        }
    }

    private drawParticle(particle: Particle, shiftRatio: number): void {
        this.context.beginPath();
        this.context.fillStyle = "#ffffff";
        const { x, y } = particle.getAdjustedPosition(shiftRatio);
        this.context.arc(x, y, particle.getRadius(), 0, Math.PI * 2);
        this.context.fill();
    }

    private clearCanvas(): void {
        this.context.fillStyle = "#2e2e2e";
        this.context.fillRect(0, 0, SimulationConfig.CANVAS_WIDTH, SimulationConfig.CANVAS_HEIGHT);
    }
}
