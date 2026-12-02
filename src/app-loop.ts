
/**
 * @param appContext cintexto do app
 * @param timestamp timestamp acumulado desde a inicialização da página, gerenciado pelo navegador
 * @param deltaTime valor calculado para o frame atual
 */
export type HandleLoop<AppContext> = (appContext: AppContext, timestamp: number, deltaTime: number) => void; 

export class AppLoop<AppContext> {

  /**
   * Contexto da aplicação
   */
  public appContext: AppContext;

  /**
   * RequestAnimationFrame handleId para cancelamento
   */
  private handleId = 0;

  /**
   * Handles que serão executados, em ordem para cada frame
   */
  private handles: HandleLoop<AppContext>[]  = [];

  /**
   * controle interno para calcular o deltaTime
   */
  private lastTimestmap = 0;

  constructor(appContext: AppContext) {
    this.appContext = appContext;
  }

  /**
   * Inicializa o "loop da aplicação"
   */
  public start(): void {
    if (this.handleId === 0) {
      this.handleId = requestAnimationFrame(this.handleLoop)
    }
  }

  /** 
   * @param currentTimestamp 
   */
  private handleLoop = (currentTimestamp: number) => {

    const currentDt = currentTimestamp - this.lastTimestmap;
    this.lastTimestmap = currentTimestamp;

    for (let i = 0; i < this.handles.length; i++) {
      try {
        const handle = this.handles[i];
        
        handle(this.appContext, currentTimestamp, currentDt);
      } catch (ex) {
        console.error('Erro no handler', ex);
      }
    }

    this.handleId = requestAnimationFrame(this.handleLoop)
  }
  
  /**
   * 
   * @param handler 
   */
  public add(handler: HandleLoop<AppContext>) {
    this.handles.push(handler);
  }
}