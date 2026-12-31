import { Circle } from '../circle.js';
import { LineSegmentConstraint } from '../constraints.js';
import { PhysicalEntity } from '../physical-entity.js';
import { PhysicsSolver } from '../physics-solver.js';
import { drawCircle, drawLine, drawRect, drawText } from '../render.js';
import { getTemplateById } from '../utils.js';
import { Vec2 } from '../vec2.js';
import { Scene } from './scene.js';
export class InGameScene extends Scene {
    /**
     * Construtor
     *
     * @param appContext
     */
    constructor(appContext) {
        super(appContext, 'in-game-scene', 'Ping Pong Breaker - Jogando', getTemplateById('app-in-game-scene'));
        this.paddleRect = { x: 0, y: 0, width: 0, height: 0 };
        this.paddleLineSegment = null;
        this.pointer = { x: 0, y: 0, };
        this.marginY = 0;
        this.isUserInteractionRegistered = false;
        this.physicsSolver = new PhysicsSolver();
        // this.physicsSolver.substepping = 1;
        // this.physicsSolver.gravity.set(0, .001);
        // this.physicsSolver.friction = 30;
        const elements = this.query('.canvas-display');
        if (!(elements[0] instanceof HTMLCanvasElement)) {
            console.assert(false, 'Não era um canvas....');
            return;
        }
        this.canvas = elements[0];
        const ctx = this.canvas.getContext('2d');
        if (!ctx) {
            console.assert(false, 'Não obteve o contexto 2d....');
            return;
        }
        this.ctx = ctx;
    }
    setup() {
        if (!this.canvas)
            return;
        const canvas = this.canvas;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        this.paddleRect = { x: canvas.width * .5, y: canvas.height * .8, width: canvas.width * .10, height: canvas.width * .03 };
        this.pointer = { x: 0, y: 0, };
        this.marginY = canvas.height * .08;
        this.isUserInteractionRegistered = false;
        canvas.addEventListener('pointerdown', (event) => {
            this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointerup', (event) => {
            //this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointerenter', (event) => {
            // @note pointer enter dispara logo ao clicar, 
            // this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointerout', (event) => {
            // this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointermove', (event) => {
            // this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('dblclick', () => {
            if (window.confirm('Recarregar?')) {
                window.location.reload();
            }
        });
        // @todo joão, apenas código de teste
        this.physicsSolver.entities.push(new PhysicalEntity(new Vec2(265, 200), new Vec2(), new Circle(new Vec2(250, 200), 10, '#FFF')));
        this.physicsSolver.constraints.push(new LineSegmentConstraint(new Vec2(225, 450), new Vec2(305, 450), 1));
        this.paddleLineSegment = new LineSegmentConstraint(new Vec2(225, 600), new Vec2(305, 600), 1);
        this.physicsSolver.constraints.push(this.paddleLineSegment);
    }
    cleanUp() {
    }
    update(timestamp) {
        this.paddleRect.x = this.pointer.x;
        this.paddleRect.y = this.pointer.y - this.marginY;
        if (this.paddleLineSegment) {
            this.paddleLineSegment.start.x = this.paddleRect.x - 40;
            this.paddleLineSegment.start.y = this.paddleRect.y;
            this.paddleLineSegment.end.x = this.paddleRect.x + 40;
            this.paddleLineSegment.end.y = this.paddleRect.y;
        }
        if (this.isUserInteractionRegistered) {
            this.physicsSolver.update(this.context.currentDeltaTime / 1000);
        }
    }
    render(timestamp) {
        if (!this.ctx)
            return;
        // background
        drawRect(this.ctx, 0, 0, this.ctx.canvas.width, this.ctx.canvas.height, 'blue');
        if (this.isUserInteractionRegistered) {
            // paddle (renderiza centralizado)
            // drawRect(this.ctx, this.paddleRect.x - this.paddleRect.width / 2, this.paddleRect.y - this.paddleRect.height / 2, this.paddleRect.width, this.paddleRect.height, 'white');
        }
        else {
            drawText(this.ctx, 'Por favor, toque na tela', 250, 250, 18);
        }
        if (!this.isUserInteractionRegistered)
            return;
        for (let i = 0; i < this.physicsSolver.entities.length; i++) {
            const entity = this.physicsSolver.entities[i];
            drawCircle(this.ctx, entity.currentPosition.x, entity.currentPosition.y, entity.shape.radius, entity.shape.color);
        }
        for (let i = 0; i < this.physicsSolver.constraints.length; i++) {
            const constraint = this.physicsSolver.constraints[i];
            if (!(constraint instanceof LineSegmentConstraint))
                continue;
            drawLine(this.ctx, constraint.start, constraint.end, 'white', 2);
        }
    }
    onResize() {
        if (!this.canvas)
            return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
}
