import { AppContext } from '../app-context.js';
import { getTemplateById } from '../utils.js';
import { InGameScene } from './in-game-scene.js';
import { Scene } from './scene.js';

export class MenuScene extends Scene<AppContext> {
  constructor(appContext: AppContext) {
    super(appContext, 'menu-scene', 'Ping Pong Breaker - Menu', getTemplateById('app-menu-scene'));
  }

  public setup(): void {
    const [ button ] = this.query('#btn-action-play');
    const [ buttonUpdate ] = this.query('#btn-action-update');

    button.addEventListener('click', () => {
      this.context.changeTo(new InGameScene(this.context));
    });

    buttonUpdate.addEventListener('click', () => {
      const url = new URL(window.location.href);
      url.searchParams.set('timestamp', Date.now().toString());
      window.location.href = url.toString();
    })
  }

  /**
   * O menu deixa fechar no mobile, por isso não bloqueia o retorno
   * @returns false
   */
  public onBackPressed(): boolean {
    return false;
  }
}