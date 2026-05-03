import { Position } from '../types';

export class Player {
  private element: HTMLElement;
  private position: Position = { x: 0, y: 0 };
  private targetPosition: Position | null = null;
  private isMoving: boolean = false;
  private speed: number = 3;
  private animationFrameId: number | null = null;
  private onArriveCallback: (() => void) | null = null;

  constructor() {
    this.element = document.getElementById('player')!;
    this.position = { x: 400, y: 400 };
    this.updatePosition();
  }

  getPosition(): Position {
    return { ...this.position };
  }

  setPosition(x: number, y: number): void {
    this.position = { x, y };
    this.updatePosition();
  }

  moveTo(x: number, y: number, onArrive?: () => void): void {
    this.targetPosition = { x, y };
    this.onArriveCallback = onArrive || null;
    
    if (!this.isMoving) {
      this.isMoving = true;
      this.element.classList.add('walking');
      this.animate();
    }
  }

  stop(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.isMoving = false;
    this.targetPosition = null;
    this.element.classList.remove('walking');
    
    if (this.onArriveCallback) {
      const callback = this.onArriveCallback;
      this.onArriveCallback = null;
      callback();
    }
  }

  private animate(): void {
    if (!this.targetPosition) {
      this.stop();
      return;
    }

    const dx = this.targetPosition.x - this.position.x;
    const dy = this.targetPosition.y - this.position.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < this.speed) {
      this.position = { ...this.targetPosition };
      this.updatePosition();
      this.stop();
      return;
    }

    const vx = (dx / distance) * this.speed;
    const vy = (dy / distance) * this.speed;

    this.position.x += vx;
    this.position.y += vy;
    this.updatePosition();

    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  private updatePosition(): void {
    this.element.style.left = `${this.position.x - 25}px`;
    this.element.style.top = `${this.position.y - 40}px`;
  }

  isMovingState(): boolean {
    return this.isMoving;
  }

  distanceTo(x: number, y: number): number {
    const dx = x - this.position.x;
    const dy = y - this.position.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}
