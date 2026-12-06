import { AppContext } from './app-context.js';
import { Scene } from './scenes/scene.js';

export class SceneManager<AppContext> {


  /**
   * Elemento raíz
   */
  private rootElement: HTMLElement | null = null;

  private current: Scene<AppContext> | null = null;

  private entering: Scene<AppContext> | null = null;

  private styleElement: HTMLStyleElement;
  
  /**
   * 
   * @param rootElement 
   * @param entering 
   */
  constructor(rootElement: HTMLElement | null, entering = null) {
    this.rootElement = rootElement;
    this.entering = entering;
    this.styleElement = document.createElement('style');
    this.styleElement.setAttribute('data-managed', 'scene-manager')
  }

  setup() {
    // seguro fazer o append mais de uma vez sendo o mesmo elemento
    document.head.append(this.styleElement);
  }

  changeIfNeeds() {
    // roda cleanUp e setup fazendo assim o swap da cena
    if (this.entering) {
      if (this.current) {
        console.log('[SceneManager] cleanUp: ' + this.current.constructor.name)
        this.current.cleanUp();
      } else {
        history.pushState({ sceneName: this.entering.sceneName }, '');
      }
      
      this.current = this.entering;
      this.entering = null;

      console.log('[SceneManager] setup: ' + this.current.constructor.name)
      this.current.setup();
      
      // atualiza título da página
      this.updateTitle(this.current.title);

      // @todo João, avaliar se vai precisar do css...

      this.attachElementsToContainer();
    }
  }

  /**
   * 
   * @param title 
   */
  updateTitle(title: string) {
    document.title = title;
  }

  /**
   * 
   * @param style css style
   */
  updateStyle(style: string) {
    this.styleElement.innerHTML = style;
  }

  /**
   * 
   * @param timestamp 
   * @returns 
   */
  execute(timestamp: number) {

    if (!this.current) return

    this.current.update(timestamp);
    this.current.render(timestamp);
  }

  resize() {
    if (!this.current) return;
    
    this.current.onResize();
  }

  backPressed() {
    if (!this.current) return;
    
    if (this.current.onBackPressed()) {
      history.pushState({ sceneName: this.current.sceneName }, '');

      this.updateTitle(this.current.title);
    }
  }

  setEntering(scene: Scene<AppContext>) {
    this.entering = scene;
  }

  attachElementsToContainer() {
    if (!this.rootElement) return; 

    this.rootElement.setAttribute('class', `app-root ${this.current?.sceneName}`);
    
    // @todo joão, avaliar se o canvas vai ter tratamento especial ou se as cenas do jogo vão setar seus canvas
    if (this.current?.rootElement) {
      this.rootElement.innerHTML = '';
      this.rootElement.appendChild(this.current.rootElement);
    }
  }
}
