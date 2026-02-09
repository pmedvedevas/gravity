export class GlobalConfig {
    public static readonly CANVAS = document.getElementById('canvas') as HTMLCanvasElement;
    public static readonly SPEED = 100;
    public static readonly FIXED_TIME_STEP = 1 / 60;
    public static readonly canvasWidth = GlobalConfig.CANVAS.width;
    public static readonly canvasHeight = GlobalConfig.CANVAS.height;
}