import { Display } from "./Display.ts";

export abstract class Simulation {
    public lastTime = 0;
    public accumulatedTime = 0;
    public readonly display: Display;

    protected constructor() {
        this.display = new Display();
    }

    public start() {
        requestAnimationFrame(this.loop)
    }

    private readonly loop = (timestamp: number): void => {
        this.update(timestamp);
        requestAnimationFrame(this.loop);
    }

    public abstract update(timestamp: number): void
}