
/**
 * A classe `Scene` representa views de tela cheia, como páginas inteiras ou um jogo fullscreen.
 * 
 * @template AppContext o tipo concreto que será usado como contexto nessa cena.
 */
export class Scene<AppContext> {

  context: AppContext;

  templateElement: HTMLTemplateElement;

  rootElement: HTMLElement;

  readonly sceneName: string;

  readonly title: string;

  /**
   * Construtor base das cenas
   * 
   * @param context 
   * @param sceneName 
   * @param title 
   * @param template 
   */
  constructor(context: AppContext, sceneName: string, title: string, template: HTMLTemplateElement) {
    this.context = context;
    this.sceneName = sceneName;
    this.title = title;
    this.templateElement = template;
    // @todo João, incluir um check para ver se é um HTMLElement mesmo...
    this.rootElement = this.templateElement.content.cloneNode(true) as HTMLElement;
  }

  public setup(): void {}

  public cleanUp(): void {}

  public update(timestamp: number): void {}

  public render(timestamp: number): void {}

  /**
   * 
   * @returns retorna `true` para previnir o pop do state e o fechamento da página caso seja o último state
   */
  public onBackPressed(): boolean {
    return true;
  }

  /**
   * Chamado no resize da tela
   */
  public onResize(): void {}

  /**
   * Busca elementos que batem com o padrão
   * @param selector seletor usado para agregar os elementos
   * @returns lista de elementos
   */
  public query(selector: string): HTMLElement[] {
    return Array.from(this.rootElement.querySelectorAll(selector));
  }
}
