export class GlobalConfig {
    public static readonly CANVAS = document.getElementById('canvas') as HTMLCanvasElement;
    public static readonly FIXED_TIME_STEP = 1 / 60;
    public static readonly canvasWidth = GlobalConfig.CANVAS.width;
    public static readonly canvasHeight = GlobalConfig.CANVAS.height;
    private static particlesCount = 10;
    private static gravityOn = false;
    private static playing = false;
    private static reset = false;
    private static particleRadius: number | undefined;
    private static restitution = 0.8;
    private static g = 20000;

    public static toggleGravity() {
        return GlobalConfig.gravityOn = !GlobalConfig.gravityOn;
    }

    public static isGravityOn() {
        return GlobalConfig.gravityOn;
    }

    public static getParticlesCount() {
        return GlobalConfig.particlesCount;
    }

    public static setParticlesCount(count: number) {
        GlobalConfig.particlesCount = count;
    }

    public static isPlaying() {
        return GlobalConfig.playing;
    }

    public static toggleIsPlaying() {
        GlobalConfig.playing = !GlobalConfig.playing;
    }

    public static isReset() {
        return GlobalConfig.reset;
    }

    public static toggleReset() {
        GlobalConfig.reset = !GlobalConfig.reset;
    }

    public static getParticleRadius() {
        return GlobalConfig.particleRadius;
    }

    public static setParticleRadius(radius: number | undefined) {
        return GlobalConfig.particleRadius = radius;
    }

    public static getRestitution() {
        return GlobalConfig.restitution;
    }

    public static setRestitution(restitution: number) {
        GlobalConfig.restitution = restitution;
    }

    public static getG() {
        return this.g;
    }

    public static setG(g: number) {
        this.g = g;
    }
}

(window as unknown as { GlobalConfig: GlobalConfig }).GlobalConfig = GlobalConfig;