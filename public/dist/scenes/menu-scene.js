import { getTemplateById } from '../utils.js';
import { InGameScene } from './in-game-scene.js';
import { Scene } from './scene.js';
export class MenuScene extends Scene {
    constructor(appContext) {
        super(appContext, 'menu-scene', 'Ping Pong Breaker - Menu', getTemplateById('app-menu-scene'));
    }
    setup() {
        const [button] = this.query('#btn-action-play');
        button.addEventListener('click', () => {
            this.context.changeTo(new InGameScene(this.context));
        });
    }
    /**
     * O menu deixa fechar no mobile, por isso não bloqueia o retorno
     * @returns false
     */
    onBackPressed() {
        return false;
    }
}
