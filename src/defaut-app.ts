import { AppContext } from './app-context.js';
import { AppLoop } from './app-loop.js';
import { drawText } from './render.js';
import { SceneManager } from './scene-manager.js';
import { InGameScene } from './scenes/in-game-scene.js';
import { isFullScreen } from './utils.js';
import { version } from './version.generated.js';

const FULL_SCREEN_CLASS_NAME = 'fullscreen-mode';

export const makeDefaultApp = (appElement: HTMLElement): AppLoop<AppContext> => {
  const sceneManager = new SceneManager<AppContext>(appElement, null);
  const appContext = new AppContext(sceneManager);
  const appLoop = new AppLoop(appContext);

  // @todo João, preciso implementar um classe para gerenciar o input da tela touch, tipo um 'touchController'
  // isso para normalizar multiplos toques simultâneos e padrozinar o pointer event no navegador...

  appElement.addEventListener('dblclick', () => {
    if (isFullScreen()) {
      document.body.classList.remove(FULL_SCREEN_CLASS_NAME);
      document.exitFullscreen();
    } else {
      document.body.classList.add(FULL_SCREEN_CLASS_NAME);
      document.body.requestFullscreen();
    }
  });

  document.addEventListener('fullscreenchange', () => {
    if (isFullScreen()) {
      document.body.classList.add(FULL_SCREEN_CLASS_NAME);
    } else {
      document.body.classList.remove(FULL_SCREEN_CLASS_NAME);
    }
  });

  window.addEventListener('resize', () => {
    sceneManager.resize();
  });

  window.addEventListener('popstate', (event) => {
    sceneManager.backPressed();
  });

  // history state temporário
  history.pushState({ view: '[]' }, '');
  
  // @todo João, não esquecer de pegar a parte sobre a history que foi implementado no jogo da velha
  appLoop.add((appContext: AppContext, timestamp: number, deltaTime: number) => {
    appContext.sceneManager.changeIfNeeds()
    appContext.sceneManager.execute(timestamp)
  });

  // @todo João, condicionar esse draw...
  appLoop.add((appContext: AppContext, timestamp: number, deltaTime: number) => {
    // @tdo João, avaliar como fazer isso...
    // drawText(ctx, 'version: ' + version, 12, 12, 12, 'white', 'monospace', 'left', 'top');
  });

  // @note João, avaliar isso aqui...
  appContext.changeTo(new InGameScene(appContext));

  return appLoop;
}

