import { Vector2 } from './vec2.js';


export class Circle {
  /**
   * Posição do centro do círculo
   */
  position: Vector2;
  
  /**
   * Raio
   */
  radius: number;

  /**
   * Cor de preenchimento do círculo
   */
  color: string;

  /**
   * 
   * @param position 
   * @param radius 
   * @param color 
   */
  constructor(position: Vector2, radius: number, color: string) {
    this.position = position;
    this.radius = radius;
    this.color = color;
  }
}
