import { SceneManager } from "./scene-manager";
import { Scene } from "./scenes/scene";

// @todo João, os projetos flying bird e jogo da velha são referências
export class AppContext {

  currentTimestamp: number = 0;
  currentDeltaTime: number = 0;

  sceneManager: SceneManager<AppContext>;

  constructor(sceneManager: SceneManager<AppContext>) {
    this.sceneManager = sceneManager;
  }

  /**
   * 
   * @param scene 
   */
  changeTo(scene: Scene<AppContext>) {
    this.sceneManager.setEntering(scene);
  }
}
