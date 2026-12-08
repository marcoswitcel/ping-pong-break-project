export class SceneManager {
    /**
     *
     * @param rootElement
     * @param entering
     */
    constructor(rootElement, entering = null) {
        /**
         * Elemento raíz
         */
        this.rootElement = null;
        this.current = null;
        this.entering = null;
        this.rootElement = rootElement;
        this.entering = entering;
        this.styleElement = document.createElement('style');
        this.styleElement.setAttribute('data-managed', 'scene-manager');
    }
    setup() {
        // seguro fazer o append mais de uma vez sendo o mesmo elemento
        document.head.append(this.styleElement);
    }
    changeIfNeeds() {
        // roda cleanUp e setup fazendo assim o swap da cena
        if (this.entering) {
            if (this.current) {
                console.log('[SceneManager] cleanUp: ' + this.current.constructor.name);
                this.current.cleanUp();
            }
            else {
                history.pushState({ sceneName: this.entering.sceneName }, '');
            }
            this.current = this.entering;
            this.entering = null;
            console.log('[SceneManager] setup: ' + this.current.constructor.name);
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
    updateTitle(title) {
        document.title = title;
    }
    /**
     *
     * @param style css style
     */
    updateStyle(style) {
        this.styleElement.innerHTML = style;
    }
    /**
     *
     * @param timestamp
     * @returns
     */
    execute(timestamp) {
        if (!this.current)
            return;
        this.current.update(timestamp);
        this.current.render(timestamp);
    }
    resize() {
        if (!this.current)
            return;
        this.current.onResize();
    }
    backPressed() {
        if (!this.current)
            return;
        if (this.current.onBackPressed()) {
            history.pushState({ sceneName: this.current.sceneName }, '');
            this.updateTitle(this.current.title);
        }
    }
    setEntering(scene) {
        this.entering = scene;
    }
    attachElementsToContainer() {
        var _a, _b;
        if (!this.rootElement)
            return;
        this.rootElement.setAttribute('class', `app-root ${(_a = this.current) === null || _a === void 0 ? void 0 : _a.sceneName}`);
        // @todo joão, avaliar se o canvas vai ter tratamento especial ou se as cenas do jogo vão setar seus canvas
        if ((_b = this.current) === null || _b === void 0 ? void 0 : _b.rootElement) {
            this.rootElement.innerHTML = '';
            this.rootElement.appendChild(this.current.rootElement);
        }
    }
}
