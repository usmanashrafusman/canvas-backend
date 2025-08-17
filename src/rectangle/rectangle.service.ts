import { Injectable } from '@nestjs/common';
import { Rectangle } from './types';

@Injectable()
export class RectangleService {
  private rectangles: Map<string, Rectangle> = new Map();

  private getRandomColor() {
    const hues = [0, 30, 60, 120, 180, 210, 240, 270, 300];
    const h = hues[Math.floor(Math.random() * hues.length)];
    return `hsl(${h} 70% 55%)`;
  }

  getAll(): Rectangle[] {
    return Array.from(this.rectangles.values());
  }

  add(): Rectangle {
    const id = crypto.randomUUID();
    const rect: Rectangle = {
      id,
      x: 40 + Math.round(Math.random() * 400),
      y: 40 + Math.round(Math.random() * 200),
      width: 120,
      height: 80,
      fill: this.getRandomColor(),
    };
    this.rectangles.set(id, rect);
    return rect;
  }

  move(id: string, x: number, y: number): Rectangle | undefined {
    const rect = this.rectangles.get(id);
    if (!rect) return undefined;
    rect.x = x;
    rect.y = y;
    this.rectangles.set(id, rect);
    return rect;
  }
}
