// @todo João, os projetos flying bird e jogo da velha são referências
export class AppContext {
    constructor(sceneManager, ctx) {
        this.sceneManager = sceneManager;
        this.ctx = ctx;
    }
    /**
     *
     * @param scene
     */
    changeTo(scene) {
        this.sceneManager.setEntering(scene);
    }
}
