var _a;
import { IN_MOVEMENT_THREASHOLD } from './physics-solver.js';
import { Vector2 } from './vec2.js';
export const symMarkedForRemoval = Symbol('Entity@markedForRemoval:boolean');
const IdGenerator = {
    id: Math.round(Math.random() * 1000),
    generate() {
        return this.id++;
    }
};
export class PhysicalEntity {
    /**
     *
     * @param currentPosition
     * @param acceleration
     * @param shape
     */
    constructor(currentPosition, acceleration, shape) {
        this.wasMoving = false;
        /**
         * @note Número único usado para identificar a entidade
         * @type {number}
         * @readonly
         */
        this.id = IdGenerator.generate();
        /**
         *
         */
        this[_a] = false;
        this.currentPosition = currentPosition;
        this.oldPosition = currentPosition;
        this.lastDt = 0;
        this.acceleration = acceleration;
        this.shape = shape;
    }
    /**
     * @param deltaTime
     */
    updatePosition(deltaTime) {
        // calcula velocidade
        const velocity = this.getCurrentVelocity();
        this.lastDt = deltaTime;
        // salva a posição atual
        this.oldPosition = this.currentPosition.copy();
        // realiza o cálculo usando o método de Verlet
        this.currentPosition
            .add(velocity.mul(deltaTime))
            .add(this.acceleration.mul(deltaTime));
        // @todo João, analisar a diferença, não lembro porque era dt ao quadrado
        //.add(this.acceleration.mul(deltaTime * deltaTime));
        // reseta aceleração
        this.acceleration.set(0, 0);
    }
    /**
     *
     * @param acc
     */
    accelerate(acc) {
        this.acceleration.add(acc);
    }
    /**
     * @returns
     */
    getCurrentVelocity() {
        return this.lastDt === 0 ? new Vector2() : this.currentPosition.copy().sub(this.oldPosition).div(this.lastDt);
    }
    /**
     * reporta se a entidade está em estado 'estacionário'
     * @returns
     */
    isStoped() {
        return this.getCurrentVelocity().length() <= IN_MOVEMENT_THREASHOLD;
    }
    /**
     * Para fins de depuração a descrição da classe contém o ID
     *
     * @return descrição para depuração da entidade
     */
    toString() {
        return `Entity@${this.id}`;
    }
}
_a = symMarkedForRemoval;
