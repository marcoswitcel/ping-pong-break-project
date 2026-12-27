import { PhysicalEntity } from './physical-entity.js';
import { calculateIntersectionOfLineSegments, closestPointOnSegment, isLineSegmentIntersecting, rotatePoint } from './math.js';
import { Vector2 } from './vec2.js';

export type ConstraintReportHandler =  (a: PhysicalEntity, c: Constraint) => void;

export class Constraint {

  /**
   * 
   * @param entities 
   * @param reportConstraint
   */
  applyConstraint(entities: PhysicalEntity[], reportConstraint: ConstraintReportHandler | null = null) {}
}

export class CircleConstraint extends Constraint {

  position: Vector2;

  radius: number;

  /**
   * 
   * @param position 
   * @param radius 
   */
  constructor(position: Vector2, radius: number) {
    super();

    this.position = position;
    this.radius = radius;
  }

  /**
   * 
   * @param entities 
   */
  applyConstraint(entities: PhysicalEntity[]) {
    for (const entity of entities) {
      const toObj = entity.currentPosition.copy().sub(this.position);
      const dist = toObj.length();

      if (dist > this.radius - entity.shape.radius) {
        const n = toObj.normalized();
        entity.currentPosition = this.position.copy().add(n.mul(this.radius - entity.shape.radius));
      }
    }  
  }
}

export class RectangleConstraint extends Constraint {
  
  /**
   * position - centro do retângulo 
   */
  position: Vector2;
  
  /**
   * width  
   */
  width: number;
  
  /**
   * height 
   */
  height: number;
  
  /**
   * rotation 
   */
  rotation: number;
  
  /**
   * rotation 
   */
  collisionElasticity: number;

  /**
   * 
   * @param position 
   * @param width
   * @param height
   * @param rotation
   */
  constructor(position: Vector2, width: number, height: number, rotation: number, collisionElasticity: number = 1) {
    super();

    this.position = position;
    this.width = width;
    this.height = height;
    this.rotation = rotation;
    this.collisionElasticity = collisionElasticity;
  }

  /**
   * @note João, por hora esse método só funciona pra retângulo aonde as bordas estejam paralelas
   * às bordas da tela.
   * 
   * @param entities 
   */
  applyConstraint(entities: PhysicalEntity[]) {
    for (const entity of entities) {
      if (entity.currentPosition.y + entity.shape.radius > this.position.y + this.height / 2) {
        entity.oldPosition.y = this.position.y + this.height / 2 - entity.shape.radius + (entity.currentPosition.y - entity.oldPosition.y) * this.collisionElasticity;
        entity.currentPosition.y = this.position.y + this.height / 2 - entity.shape.radius;
      }

      if (entity.currentPosition.y - entity.shape.radius < this.position.y - this.height / 2) {
        entity.oldPosition.y = this.position.y - this.height / 2 + entity.shape.radius + (entity.currentPosition.y - entity.oldPosition.y) * this.collisionElasticity;
        entity.currentPosition.y = this.position.y - this.height / 2 + entity.shape.radius;
      }

      if (entity.currentPosition.x + entity.shape.radius > this.position.x + this.width / 2) {
        entity.oldPosition.x = this.position.x + this.width / 2 - entity.shape.radius + (entity.currentPosition.x - entity.oldPosition.x) * this.collisionElasticity;
        entity.currentPosition.x = this.position.x + this.width / 2 - entity.shape.radius;
      }

      if (entity.currentPosition.x - entity.shape.radius < this.position.x - this.width / 2) {
        entity.oldPosition.x = this.position.x - this.width / 2 + entity.shape.radius + (entity.currentPosition.x - entity.oldPosition.x) * this.collisionElasticity;
        entity.currentPosition.x = this.position.x - this.width / 2 + entity.shape.radius;
      }
    }  
  }
}

/**
 * @note João, talvez será necessário fazer uma variante da 'LineSegmentConstraint' que considere o raios das esferas...
 */
export class LineSegmentConstraint extends Constraint {
  /**
   * start 
   */
  start: Vector2;
  /**
   * end 
   */
  end: Vector2;
  /**
   * rotation 
   */
  collisionElasticity: number;

  /**
   * 
   * @param start 
   * @param end 
   * @param collisionElasticity
   */
  constructor(start: Vector2, end: Vector2, collisionElasticity: number = 1) {
    super();

    this.start = start;
    this.end = end;
    this.collisionElasticity = collisionElasticity;
  }

  /**
   * 
   * @param entities 
   * @param reportConstraint
   */
  applyConstraint(entities: PhysicalEntity[], reportConstraint: ((a: PhysicalEntity, c: Constraint) => void)|null): void {
    const abX = this.end.x - this.start.x;
    const abY = this.end.y - this.start.y;
    const len = Math.hypot(abX, abY) || 1;
    
    // @wip João, a constraint de linha é sensível e facilmente a bola atravessa a linha.
    // Um exemplo é quando a bola está perto da borda e a bola branca a atinge com velocidade elevada.
    // Acredito que o sistema de colisão das bolas a empurra para fora da constraint da linha...
    // @note 19/02/2025 Foi invertido a ordem das validações e a questão supracitada parece ter se resolvido...
    // No entando outro tipo de defeito foi observador com relação a aplicação de restrições de linhas em casos onde
    // mais de uma linha é cruzada simultâneamente.
    for (let i = 0; i < entities.length; i++) {
      const entity = entities[i];
      const radius = entity.shape.radius;
      const currentPosition = entity.currentPosition;
      const { closestX, closestY } = closestPointOnSegment(currentPosition, this.start, this.end);

      let nx = currentPosition.x - closestX;
      let ny = currentPosition.y - closestY;

      let distSq = nx * nx + ny * ny;

      if (distSq <= radius * radius) {
        let dist = Math.sqrt(distSq);

        // Fallback se o centro estiver exatamente sobre o segmento
        if (dist === 0) {
          nx = -abY / len;
          ny = abX / len;
          dist = 0;
        } else {
          nx /= dist;
          ny /= dist;
        }

        // 1. Despenetração (empurra para fora da borda do segmento)
        const penetration = radius - dist;
        currentPosition.x += nx * penetration;
        currentPosition.y += ny * penetration;

        // 2. Reflexão da velocidade implícita (Verlet: v = pos - old)
        const vx = currentPosition.x - entity.oldPosition.x;
        const vy = currentPosition.y - entity.oldPosition.y;
        const vn = vx * nx + vy * ny;

        // Só reflete se estiver indo contra a normal
        if (vn < 0) {
          const e = this.collisionElasticity;
          const rvx = vx - (1 + e) * vn * nx;
          const rvy = vy - (1 + e) * vn * ny;
          entity.oldPosition.x = currentPosition.x - rvx;
          entity.oldPosition.y = currentPosition.y - rvy;
        }

        if (reportConstraint) {
          reportConstraint(entity, this);
        }
      }
    }
  }
}

