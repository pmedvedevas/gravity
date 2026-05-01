import { GlobalConfig } from "./GlobalConfig.ts";
import { Vector2D } from "./Vector2D.ts";

export type ParticleConstructorParams = Readonly<{
    x?: number;
    y?: number;
    speed?: number;
    angle?: number;
    radius?: number;
    mass?: number;
}>

export class Particle {
    private readonly position: Vector2D;
    private readonly prevPosition: Vector2D;
    private readonly velocity: Vector2D;
    private readonly radius: number;
    private readonly mass: number;
    private readonly acceleration: Vector2D;

    constructor(params?: ParticleConstructorParams) {
        const { x, y, angle, speed, radius, mass } = params ?? {};
        this.radius = radius ?? this.generateRandomNumber(10, 70);
        this.mass = mass ?? this.radius;
        this.position = this.getInitialPosition(x, y);
        this.prevPosition = new Vector2D(this.position.x, this.position.y);
        this.velocity = this.getInitialVelocity(angle, speed);
        this.acceleration = new Vector2D(0, 0);

        if (params && !this.isParticleConstructorParamsValid(params)) {
            throw new Error("Particle constructor params are not valid")
        }
    }

    public integrateAcceleration(dt: number): void {
        this.velocity.x += this.acceleration.x * dt;
        this.velocity.y += this.acceleration.y * dt;
        this.resetAcceleration();
    }

    public updatePosition(deltaTime: number): void {
        this.prevPosition.copy(this.position);
        const deltaDistance = this.velocity.getMultiplied(deltaTime);
        this.position.add(deltaDistance);

        if (this.position.x - this.radius <= 0) {
            this.velocity.invertX(GlobalConfig.getRestitution());
            this.position.x = this.radius;
        }

        if (this.position.x + this.radius >= GlobalConfig.canvasWidth) {
            this.velocity.invertX(GlobalConfig.getRestitution());
            this.position.x = GlobalConfig.canvasWidth - this.radius;
        }

        if (this.position.y - this.radius <= 0) {
            this.velocity.invertY(GlobalConfig.getRestitution());
            this.position.y = this.radius;
        }

        if (this.position.y + this.radius >= GlobalConfig.canvasHeight) {
            this.velocity.invertY(GlobalConfig.getRestitution());
            this.position.y = GlobalConfig.canvasHeight - this.radius;
        }
    };

    public resolveCollisions(other: Particle): void {
        const collisionNormal = other.position.getSubtracted(this.position);
        const distance = collisionNormal.magnitude();
        const minDistance = this.getRadius() + other.getRadius();

        if (distance === 0 || distance >= minDistance) {
            return;
        }

        collisionNormal.normalize();
        const unitNormal = collisionNormal;
        const relativeVelocity = this.velocity.getSubtracted(other.velocity);
        const velocityAlongCollisionNormal = relativeVelocity.dotProduct(unitNormal);
        if (velocityAlongCollisionNormal < 0) {
            return;
        }

        const impulseMagnitude = (-(1 + GlobalConfig.getRestitution()) * velocityAlongCollisionNormal) / ((1 / this.mass) + (1 / other.mass));
        const impulse = unitNormal.getMultiplied(impulseMagnitude);
        const thisParticleImpulse = impulse.getMultiplied(1 / this.mass);
        const otherParticleImpulse = impulse.getMultiplied(1 / other.mass);

        this.velocity.add(thisParticleImpulse);
        other.velocity.subtract(otherParticleImpulse);

        const overlap = minDistance - distance;
        const correction = unitNormal.getMultiplied(overlap / 2);
        this.position.subtract(correction);
        other.position.add(correction);
    }

    public applyInteraction(other: Particle): void {
        const delta = other.position.getSubtracted(this.position);
        const distance = delta.magnitude();
        const minDistance = other.getRadius() + this.getRadius();

        if (distance <= minDistance) {
            this.resolveCollisions(other);
            return;
        }

        if (GlobalConfig.isGravityOn()) {
            const accelerationAppliedOnThis = delta.getMultiplied(GlobalConfig.getG() * Math.pow(distance, -3) * other.mass)
            const accelerationAppliedOnOther = delta.getMultiplied(GlobalConfig.getG() * Math.pow(distance, -3) * this.mass)
            this.acceleration.add(accelerationAppliedOnThis);
            other.acceleration.subtract(accelerationAppliedOnOther);
        }
    }

    public getRadius(): number {
        return this.radius;
    }

    public getAdjustedPosition(shiftRatio: number): Vector2D {
        const deltaPosition = this.position.getSubtracted(this.prevPosition);
        deltaPosition.multiply(shiftRatio);
        this.prevPosition.add(deltaPosition);
        return this.prevPosition;
    }

    private getInitialPosition(x?: number, y?: number): Vector2D {
        const positionX = x ?? this.generateRandomNumber(this.radius, GlobalConfig.canvasWidth - this.radius);
        const positionY = y ?? this.generateRandomNumber(this.radius, GlobalConfig.canvasHeight - this.radius);
        return new Vector2D(positionX, positionY);
    }

    private getInitialVelocity(angle?: number, speed?: number): Vector2D {
        const angleInRadians = this.convertToRadians(angle ?? this.generateRandomNumber(0, 360));
        const speedValue = speed ?? this.generateRandomNumber(100, 400);
        const velocityX = Math.cos(angleInRadians) * speedValue;
        const velocityY = Math.sin(angleInRadians) * speedValue;
        return new Vector2D(velocityX, velocityY);
    }

    private generateRandomNumber(min: number, max: number): number {
        return Math.random() * (max - min) + min;
    }

    private convertToRadians(angle: number): number {
        return angle * (Math.PI / 180);
    }

    private isParticleConstructorParamsValid({ x, y, radius, mass, angle }: ParticleConstructorParams): boolean {
        return (!x || x > 0 && x <= GlobalConfig.canvasWidth - this.radius) &&
            (!y || y > 0 && y <= GlobalConfig.canvasHeight - this.radius) &&
            (!angle || angle > 0 && angle <= 360) &&
            (!radius || radius > 0 && radius < (Math.min(GlobalConfig.canvasHeight, GlobalConfig.canvasWidth) / 4)) &&
            (!mass || mass > 0 && mass !== Infinity)
    }

    private resetAcceleration(): void {
        this.acceleration.x = 0;
        this.acceleration.y = 0;
    }
}