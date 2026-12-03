import { drawRect, drawText } from '../render.js';
import { Scene } from './scene.js';
export class InGameScene extends Scene {
    /**
     * Construtor
     *
     * @param appContext
     */
    constructor(appContext) {
        super(appContext, 'in-game-scene', 'Ping Pon Breaker - Jogando');
        // @todo João, refatorar esses quatro campos aqui...
        this.rect = { x: 0, y: 0, width: 0, height: 0 };
        this.point = { x: 0, y: 0, };
        this.marginY = 0;
        this.isUserInteractionRegistered = false;
    }
    setup() {
        const canvas = this.appContext.ctx.canvas;
        this.rect = { x: canvas.width * .5, y: canvas.height * .8, width: canvas.width * .10, height: canvas.width * .03 };
        this.point = { x: 0, y: 0, };
        this.marginY = canvas.height * .08;
        this.isUserInteractionRegistered = false;
        canvas.addEventListener('pointerdown', (event) => {
            this.isUserInteractionRegistered = true;
            this.point.x = event.clientX;
            this.point.y = event.clientY;
        });
        canvas.addEventListener('pointerup', (event) => {
            this.isUserInteractionRegistered = true;
            this.point.x = event.clientX;
            this.point.y = event.clientY;
        });
        canvas.addEventListener('pointerenter', (event) => {
            this.isUserInteractionRegistered = true;
            this.point.x = event.clientX;
            this.point.y = event.clientY;
        });
        canvas.addEventListener('pointerout', (event) => {
            this.isUserInteractionRegistered = true;
            this.point.x = event.clientX;
            this.point.y = event.clientY;
        });
        canvas.addEventListener('pointermove', (event) => {
            this.isUserInteractionRegistered = true;
            this.point.x = event.clientX;
            this.point.y = event.clientY;
        });
    }
    cleanUp() {
    }
    update(timestamp) {
        this.rect.x = this.point.x;
        this.rect.y = this.point.y - this.marginY;
    }
    render(timestamp) {
        // background
        drawRect(this.appContext.ctx, 0, 0, this.appContext.ctx.canvas.width, this.appContext.ctx.canvas.height, 'blue');
        if (this.isUserInteractionRegistered) {
            // paddle (renderiza centralizado)
            drawRect(this.appContext.ctx, this.rect.x - this.rect.width / 2, this.rect.y - this.rect.height / 2, this.rect.width, this.rect.height, 'white');
        }
        else {
            drawText(this.appContext.ctx, 'Por favor, toque na tela', 250, 250, 18);
        }
    }
}
