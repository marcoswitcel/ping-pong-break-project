

export class Scene<AppContext> {

  private appContext: AppContext;

  private readonly title: string;

  /**
   * Construtor base das cenas
   * 
   * @param appContext 
   * @param title 
   */
  constructor(appContext: AppContext, title: string) {
    this.appContext = appContext;
    this.title = title;
  }

  public setup(): void {}

  public cleanUp(): void {}

  public update(timestamp: number): void {}

  public render(timestamp: number): void {}
}
