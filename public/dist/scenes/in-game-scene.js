import { drawRect, drawText } from '../render.js';
import { getTemplateById } from '../utils.js';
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
        this.pointer = { x: 0, y: 0, };
        this.marginY = 0;
        this.isUserInteractionRegistered = false;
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
            this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointerenter', (event) => {
            this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointerout', (event) => {
            this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
        canvas.addEventListener('pointermove', (event) => {
            this.isUserInteractionRegistered = true;
            this.pointer.x = event.clientX;
            this.pointer.y = event.clientY;
        });
    }
    cleanUp() {
    }
    update(timestamp) {
        this.paddleRect.x = this.pointer.x;
        this.paddleRect.y = this.pointer.y - this.marginY;
    }
    render(timestamp) {
        if (!this.ctx)
            return;
        // background
        drawRect(this.ctx, 0, 0, this.ctx.canvas.width, this.ctx.canvas.height, 'blue');
        if (this.isUserInteractionRegistered) {
            // paddle (renderiza centralizado)
            drawRect(this.ctx, this.paddleRect.x - this.paddleRect.width / 2, this.paddleRect.y - this.paddleRect.height / 2, this.paddleRect.width, this.paddleRect.height, 'white');
        }
        else {
            drawText(this.ctx, 'Por favor, toque na tela', 250, 250, 18);
        }
    }
    onResize() {
        if (!this.canvas)
            return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
}
