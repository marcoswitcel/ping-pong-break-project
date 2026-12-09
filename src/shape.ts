
/**
 * Dimensões do objeto
 */
export type Sized = { width: number, height: number, };

/**
 * Posição do objeto
 */
export type Position = { x: number, y: number, };

/**
 * Como o ponto não tem dimensão ele acaba sendo equivalente a posição.
 */
export type Point = Position;

/**
 * Retângulo
 */
export type Rect = Position & Sized;
