import { GlobalConfig } from "./GlobalConfig.ts";
import type { Particle } from "./Particle.ts";

export class Display {
    private readonly context = GlobalConfig.CANVAS.getContext('2d') as CanvasRenderingContext2D;

    public renderParticles(particles: Particle[], shiftRatio: number) {
        if (!this.context) {
            throw new Error("Canvas context not found!");
        }

        this.clearCanvas();

        for (const particle of particles) {
            this.drawParticle(particle, shiftRatio);
        }
    };

    private drawParticle(particle: Particle, shiftRatio: number): void {
        this.context.beginPath();
        this.context.fillStyle = '#ffffff';
        this.context.arc(particle.getAdjustedX(shiftRatio), particle.getAdjustedY(shiftRatio), particle.getRadius(), 0, Math.PI * 2);
        this.context.fill();
    }

    private clearCanvas(): void {
        this.context.fillStyle = '#2e2e2e';
        this.context.fillRect(0, 0, GlobalConfig.canvasWidth, GlobalConfig.canvasHeight);
    };
}