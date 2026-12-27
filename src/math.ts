import { Vec2, Vector2 } from './vec2.js';

/**
 * Restringe um 'valor' entre dois limites: valor mínimo e máximo
 * @param value 
 * @param min 
 * @param max 
 * @returns 
 */
export function between(value: number, min: number, max: number): number {
  return Math.max(Math.min(value, max), min);
}

/**
 * 
 * @param s0 
 * @param e0 
 * @param o 
 * @returns 
 */
export function orientationOfTriplet(s0: Vector2, e0: Vector2, o: Vector2): 0|1|2 {
  const result = (e0.y - s0.y) * (o.x - e0.x) - (e0.x - s0.x) * (o.y - e0.y); 

  if (result === 0) return 0;

  return (result > 0) ? 1 : 2;
}

/**
 * 
 * @param s0 
 * @param e0 
 * @param point 
 * @returns {boolean}
 */
export function isPointOnSegment(s0: Vector2, e0: Vector2, point: Vector2) { 
  return e0.x <= Math.max(s0.x, point.x) &&
         e0.x >= Math.min(s0.x, point.x) && 
         e0.y <= Math.max(s0.y, point.y) &&
         e0.y >= Math.min(s0.y, point.y);
} 

/**
 * @references
 * @url https://www.geeksforgeeks.org/check-if-two-given-line-segments-intersect/
 * @url https://www.geeksforgeeks.org/orientation-3-ordered-points/
 * 
 * @param s0 
 * @param e0 
 * @param s1 
 * @param e1 
 * @returns 
 */
export function isLineSegmentIntersecting(s0: Vector2, e0: Vector2, s1: Vector2, e1: Vector2): boolean {

  const o1 = orientationOfTriplet(s0, e0, s1); 
  const o2 = orientationOfTriplet(s0, e0, e1); 
  const o3 = orientationOfTriplet(s1, e1, s0); 
  const o4 = orientationOfTriplet(s1, e1, e0); 
  
  if (o1 != o2 && o3 != o4) return true; 
  
  if (o1 == 0 && isPointOnSegment(s0, s1, e0)) return true; 
  
  if (o2 == 0 && isPointOnSegment(s0, e1, e0)) return true; 
  
  if (o3 == 0 && isPointOnSegment(s1, s0, e1)) return true; 
  
  if (o4 == 0 && isPointOnSegment(s1, e0, e1)) return true; 
  
  return false;
} 

/**
 * @reference https://www.inf.pucrs.br/~pinho/CG/Aulas/OpenGL/Interseccao/CalcIntersec.html
 * 
 * @param s0 
 * @param e0 
 * @param s1 
 * @param e1 
 * @returns 
 */
export function calculateIntersectionOfLineSegments(s0: Vector2, e0: Vector2, s1: Vector2,  e1: Vector2): (null | Vector2) {
  const det = (e1.x - s1.x) * (e0.y - s0.y) - (e1.y - s1.y) * (e0.x - s0.x);
  
  if (det === 0.0) { // @todo João, não funciona dessa forma, verificar se não é por causa da ordem dos pontos...
    return null;
  }

  const s = ((e1.x - s1.x) * (s1.y - s0.y) - (e1.y - s1.y) * (s1.x - s0.x)) / det;
  // const t = ((e0.x - s0.x) * (s1.y - s0.y) - (e0.y - s0.y) * (s1.x - s0.x)) / det;

  const intersection = new Vector2(0, 0);

  intersection.x = s0.x + (e0.x-s0.x) * s;
  intersection.y = s0.y + (e0.y-s0.y) * s;

  return intersection;
}


/**
 * @url https://stackoverflow.com/questions/2259476/rotating-a-point-about-another-point-2d#answer-2259502
 * 
 * @param origin 
 * @param point 
 * @param angle ângulo em radianos
 * @returns 
 */
export function rotatePoint(origin: Vector2, point: Vector2, angle: number): Vector2 {
  const s = Math.sin(angle);
  const c = Math.cos(angle);

  // deixa ponto relativo a origem
  point.x -= origin.x;
  point.y -= origin.y;

  // rotaciona o ponto
  const newX = point.x * c - point.y * s;
  const newY = point.x * s + point.y * c;

  // faz a translação de volta ao sistema de coordenadas original
  point.x = newX + origin.x;
  point.y = newY + origin.y;

  return point;
}


/**
 * @url https://stackoverflow.com/questions/135909/what-is-the-method-for-converting-radians-to-degrees
 * @param radians 
 * @returns 
 */
export function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}


/**
 * Retorna o ponto mais próximo do segmento através de `closestX` e `closestY` e o fator `t` para indicar
 * a posição ao longo do segmento.
 * 
 * @param p 
 * @param a 
 * @param b
 * 
 * @returns `closestX` e `closestY` definem o ponto mais próximo de P,
 * dentro do segmento, com a informação de T é possível saber se esse ponto é A ou B.
 */
export function closestPointOnSegment(p: Readonly<Vector2>, a: Readonly<Vector2>, b: Readonly<Vector2>): { closestX: number, closestY: number, t: number } {
  const ab = b.copy().sub(a);
  
  // lenth mas sem a raíz quadrada, por isso não usamos `ab.length()`
  const abLenSq = ab.x * ab.x + ab.y * ab.y;

  if (abLenSq === 0) {
    return { closestX: a.x, closestY: a.y, t: 0 };
  }

  const ap = p.copy().sub(a);
  // se no futuro precisar posso expor a posição sem o clamp
  const rawT = (ap.x * ab.x + ap.y * ab.y) / abLenSq;
  const t = Math.max(0, Math.min(1, rawT));

  return {
    closestX: a.x + t * ab.x,
    closestY: a.y + t * ab.y,
    t,
  };
}
