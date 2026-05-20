export class SimulationConfig {
    public static readonly CANVAS = document.getElementById("canvas") as HTMLCanvasElement;
    public static readonly FIXED_TIME_STEP = 1 / 60;
    public static readonly CANVAS_WIDTH = SimulationConfig.CANVAS.width;
    public static readonly CANVAS_HEIGHT = SimulationConfig.CANVAS.height;

    public particlesCount = 10;
    public gravityOn = false;
    public playing = false;
    public reset = false;
    public particleRadius: number | undefined = undefined;
    public restitution = 0.8;
    public g = 20000;
}
