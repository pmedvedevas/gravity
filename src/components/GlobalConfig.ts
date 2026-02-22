export class GlobalConfig {
    public static readonly CANVAS = document.getElementById('canvas') as HTMLCanvasElement;
    public static readonly FIXED_TIME_STEP = 1 / 60;
    public static readonly canvasWidth = GlobalConfig.CANVAS.width;
    public static readonly canvasHeight = GlobalConfig.CANVAS.height;
    public static gravityOn = false;

    public static toggleGravity() {
        return GlobalConfig.gravityOn = !GlobalConfig.gravityOn;
    }

    public static isGravityOn() {
        return GlobalConfig.gravityOn;
    }
}

window.GlobalConfig = GlobalConfig;