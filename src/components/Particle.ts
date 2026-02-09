import { GlobalConfig } from "./GlobalConfig.ts";

export class Particle {
    private readonly circleRadius: number = 0;
    private x: number;
    private y: number;
    private prevX: number;
    private prevY: number;
    private velocityX: number;
    private velocityY: number;

    constructor() {
        while(this.circleRadius < 10) {
            this.circleRadius = Math.random() * 70;
        }
        this.x = this.generateRandomNumber(this.circleRadius, GlobalConfig.canvasWidth - this.circleRadius);
        this.y = this.generateRandomNumber(this.circleRadius, GlobalConfig.canvasHeight - this.circleRadius);
        this.prevX = this.x;
        this.prevY= this.y;
        const randomAngle = this.generateRandomNumber(0, Math.PI * 2);
        this.velocityX = Math.cos(randomAngle) * GlobalConfig.SPEED;
        this.velocityY = Math.sin(randomAngle) * GlobalConfig.SPEED;
    }

    public updatePosition(deltaTime: number): void {
        this.prevX = this.x;
        this.prevY = this.y;
        this.x += this.velocityX * deltaTime;
        this.y += this.velocityY * deltaTime;

        if (this.x - this.circleRadius <= 0) {
            this.velocityX *= -1;
            this.x = this.circleRadius;
        }

        if (this.x + this.circleRadius >= GlobalConfig.canvasWidth) {
            this.velocityX *= -1;
            this.x = GlobalConfig.canvasWidth - this.circleRadius;
        }

        if (this.y - this.circleRadius <= 0) {
            this.velocityY *= -1;
            this.y = this.circleRadius;
        }

        if (this.y + this.circleRadius >= GlobalConfig.canvasHeight) {
            this.velocityY *= -1;
            this.y = GlobalConfig.canvasHeight - this.circleRadius;
        }
    };

    public resolveCollisions(other: Particle): void {
        const dx = other.x - this.x;
        const dy = other.y - this.y;
        const distance = Math.hypot(dx, dy);
        const minDistance = this.getRadius() + other.getRadius();

        if (distance === 0 || distance >= minDistance) {
            return;
        }

        const normalX = dx / distance;
        const normalY = dy / distance;

        const relativeVelocityX = this.velocityX - other.velocityX;
        const relativeVelocityY = this.velocityY - other.velocityY;

        const velocityAlongNormal = normalX * relativeVelocityX + normalY * relativeVelocityY;

        // if (velocityAlongNormal > 0) {
        //     return;
        // }

        const impulse = -velocityAlongNormal;

        const impulseX = impulse * normalX;
        const impulseY = impulse * normalY;

        this.velocityX += impulseX;
        this.velocityY += impulseY;
        other.velocityX -= impulseX;
        other.velocityY -= impulseY;

        const overlap = minDistance - distance;
        const correctionX = Math.ceil(normalX * (overlap / 2));
        const correctionY = Math.ceil(normalY * (overlap / 2));

        this.x -= correctionX;
        this.y -= correctionY;
        other.x += correctionX;
        other.y += correctionY;
    }

    public getRadius(): number {
        return this.circleRadius;
    }

    public getAdjustedX(shiftRatio: number): number {
        return this.prevX + (this.x - this.prevX) * shiftRatio;
    }

    public getAdjustedY(shiftRatio: number): number {
        return this.prevY + (this.y - this.prevY) * shiftRatio;
    }

    private generateRandomNumber(min: number, max: number): number {
        return Math.random() * (max - min) + min;
    }
}