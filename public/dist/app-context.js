// @todo João, os projetos flying bird e jogo da velha são referências
export class AppContext {
    constructor(sceneManager) {
        this.currentTimestamp = 0;
        this.currentDeltaTime = 0;
        this.sceneManager = sceneManager;
    }
    /**
     *
     * @param scene
     */
    changeTo(scene) {
        this.sceneManager.setEntering(scene);
    }
}
