/**
 * A classe `Scene` representa views de tela cheia, como páginas inteiras ou um jogo fullscreen.
 *
 * @template AppContext o tipo concreto que será usado como contexto nessa cena.
 */
export class Scene {
    /**
     * Construtor base das cenas
     *
     * @param context
     * @param sceneName
     * @param title
     * @param template
     */
    constructor(context, sceneName, title, template) {
        this.context = context;
        this.sceneName = sceneName;
        this.title = title;
        this.templateElement = template;
        // @todo João, incluir um check para ver se é um HTMLElement mesmo...
        this.rootElement = this.templateElement.content.cloneNode(true);
    }
    setup() { }
    cleanUp() { }
    update(timestamp) { }
    render(timestamp) { }
    /**
     *
     * @returns retorna `true` para previnir o pop do state e o fechamento da página caso seja o último state
     */
    onBackPressed() {
        return true;
    }
    /**
     * Chamado no resize da tela
     */
    onResize() { }
    /**
     * Busca elementos que batem com o padrão
     * @param selector seletor usado para agregar os elementos
     * @returns lista de elementos
     */
    query(selector) {
        return Array.from(this.rootElement.querySelectorAll(selector));
    }
}
