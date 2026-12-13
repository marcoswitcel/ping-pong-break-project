import { PhysicalEntity } from './physical-entity.js';
import { calculateIntersectionOfLineSegments, isLineSegmentIntersecting, rotatePoint } from './math.js';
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
    // @wip João, a constraint de linha é sensível e facilmente a bola atravessa a linha.
    // Um exemplo é quando a bola está perto da borda e a bola branca a atinge com velocidade elevada.
    // Acredito que o sistema de colisão das bolas a empurra para fora da constraint da linha...
    // @note 19/02/2025 Foi invertido a ordem das validações e a questão supracitada parece ter se resolvido...
    // No entando outro tipo de defeito foi observador com relação a aplicação de restrições de linhas em casos onde
    // mais de uma linha é cruzada simultâneamente.
    for (const entity of entities) {
      const radiusDir =  entity.currentPosition.copy().sub(entity.oldPosition).normalize().mul(entity.shape.radius);
      // @todo João, avaliar como considerar a borda do círculo. Por hora fiz assim.
      // @todo João, tentar dessa forma https://stackoverflow.com/questions/61429553/how-to-find-perpendicular-line-of-given-2-point
      const currentPositionPlusRadius = entity.currentPosition.copy().add(radiusDir); 
      if (isLineSegmentIntersecting(this.start, this.end, entity.oldPosition, currentPositionPlusRadius)) {
        const pi = calculateIntersectionOfLineSegments(this.start, this.end, entity.oldPosition, currentPositionPlusRadius);
        
        console.assert(pi !== null, "não deveria ser nullo");
        if (pi === null) throw new Error("não deveria ser nullo")
        
        // @url https://stackoverflow.com/questions/1211212/how-to-calculate-an-angle-from-three-points#31334882
        const quarterOfCircle = Math.PI / 2;
        const lineSegmentPart = this.start.copy();
        const result = Math.atan2(lineSegmentPart.y - pi.y, lineSegmentPart.x - pi.x) - Math.atan2(entity.oldPosition.y - pi.y, entity.oldPosition.x - pi.x);

        const angle = (result > quarterOfCircle) ? Math.PI + (result - quarterOfCircle) * 2 : Math.PI - (quarterOfCircle - result) * 2;
        
        const currentPosition = entity.currentPosition.copy();
        // antes era rotacionado ao redor de 'pi' (point of intersection)
        rotatePoint(currentPosition, entity.currentPosition, angle);
        rotatePoint(currentPosition, entity.oldPosition, angle);

        const force = entity.oldPosition.copy().sub(entity.currentPosition);
        const length = force.length();
        force.normalize().mul(length * this.collisionElasticity);

        entity.oldPosition = entity.currentPosition.copy().add(force);

        /**
         * @note Mesmo problema do report de colisão, deve duplicar... resolver isso.
         */
        if (reportConstraint) {
          reportConstraint(entity, this);
        }
      }
    }
  }
}

