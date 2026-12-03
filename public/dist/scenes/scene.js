export class Scene {
    /**
     * Construtor base das cenas
     *
     * @param appContext
     * @param sceneName
     * @param title
     */
    constructor(appContext, sceneName, title) {
        this.appContext = appContext;
        this.sceneName = sceneName;
        this.title = title;
    }
    setup() { }
    cleanUp() { }
    update(timestamp) { }
    render(timestamp) { }
}
