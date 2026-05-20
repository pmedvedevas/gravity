export class Vector2D {
    public x: number;
    public y: number;

    constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
    }

    public copy(other: Vector2D): void {
        this.x = other.x;
        this.y = other.y;
    }

    public add(other: Vector2D): void {
        this.x += other.x;
        this.y += other.y;
    }

    public subtract(other: Vector2D): void {
        this.x -= other.x;
        this.y -= other.y;
    }

    public multiply(k: number): void {
        this.x *= k;
        this.y *= k;
    }

    public invertX(restitution: number = 1): void {
        this.x *= -restitution;
    }

    public invertY(restitution: number = 1): void {
        this.y *= -restitution;
    }

    public normalize(): void {
        this.multiply(1 / this.magnitude());
    }

    public magnitude(): number {
        return Math.hypot(this.x, this.y);
    }

    public dotProduct(other: Vector2D): number {
        return this.x * other.x + this.y * other.y;
    }

    public getSubtracted(other: Vector2D): Vector2D {
        return new Vector2D(this.x - other.x, this.y - other.y);
    }

    public getMultiplied(k: number): Vector2D {
        return new Vector2D(this.x * k, this.y * k);
    }
}
