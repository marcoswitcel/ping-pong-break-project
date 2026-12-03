

export class Scene<AppContext> {

  appContext: AppContext;

  rootElement?: HTMLElement;

  readonly sceneName: string;

  readonly title: string;

  /**
   * Construtor base das cenas
   * 
   * @param appContext 
   * @param sceneName 
   * @param title 
   */
  constructor(appContext: AppContext, sceneName: string, title: string) {
    this.appContext = appContext;
    this.sceneName = sceneName;
    this.title = title;
  }

  public setup(): void {}

  public cleanUp(): void {}

  public update(timestamp: number): void {}

  public render(timestamp: number): void {}
}
