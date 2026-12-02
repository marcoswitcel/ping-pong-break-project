import { SceneManager } from "./scene-manager";
import { Scene } from "./scenes/scene";

// @todo João, os projetos flying bird e jogo da velha são referências
export class AppContext {

  sceneManager: SceneManager<AppContext>;

  ctx: CanvasRenderingContext2D;


  constructor(sceneManager: SceneManager<AppContext>, ctx: CanvasRenderingContext2D) {
    this.sceneManager = sceneManager;
    this.ctx = ctx;
  }

  /**
   * 
   * @param scene 
   */
  changeTo(scene: Scene<AppContext>) {
    this.sceneManager.setEntering(scene);
  }
}
