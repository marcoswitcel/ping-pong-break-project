import { AppContext } from './app-context.js';
import { AppLoop } from './app-loop.js';
import { drawRect, drawText } from './render.js';
import { SceneManager } from './scene-manager.js';
import { Scene } from './scenes/scene.js';
import { isFullScreen } from './utils.js';
import { version } from './version.generated.js';

const FULL_SCREEN_CLASS_NAME = 'fullscreen-mode';

export const makeDefaultApp = (canvas: HTMLCanvasElement): AppLoop<AppContext> => {
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error('ctx não criado com sucesso!');

  const rect = { x: canvas.width * .5, y: canvas.height * .8, width: canvas.width * .10, height: canvas.width * .03 };
  const point = { x: 0, y: 0, };
  const marginY = canvas.height * .08;
  let isUserInteractionRegistered = false;
  
  const appLoop = new AppLoop(new AppContext(new SceneManager<AppContext>(null, null)));

  // @todo João, preciso implementar um classe para gerenciar o input da tela touch, tipo um 'touchController'
  // isso para normalizar multiplos toques simultâneos e padrozinar o pointer event no navegador...

  canvas.addEventListener('pointerdown', (event) => {
    isUserInteractionRegistered = true;

    point.x = event.clientX;
    point.y = event.clientY;
  });
  
  canvas.addEventListener('pointerup', (event) => {
    isUserInteractionRegistered = true;

    point.x = event.clientX;
    point.y = event.clientY;
  });
  
  canvas.addEventListener('pointerenter', (event) => {
    isUserInteractionRegistered = true;

    point.x = event.clientX;
    point.y = event.clientY;
  });
  
  canvas.addEventListener('pointerout', (event) => {
    isUserInteractionRegistered = true;

    point.x = event.clientX;
    point.y = event.clientY;
  });
  
  canvas.addEventListener('pointermove', (event) => {
    isUserInteractionRegistered = true;

    point.x = event.clientX;
    point.y = event.clientY;
  });

  canvas.addEventListener('dblclick', () => {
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
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
  
  
  appLoop.add((appContext: AppContext, timestamp: number, deltaTime: number) => {

    appContext.sceneManager.changeIfNeeds()
    appContext.sceneManager.execute(timestamp)
    
    // @todo João, quando tiver o scene maneger implementado mover esse código para 'cena in-game'
    // @todo João, não esquecer de pegar a parte sobre a history que foi implementado no jogo da velha

    // update
    rect.x = point.x;
    rect.y = point.y - marginY;
    
    // background
    drawRect(ctx, 0, 0, ctx.canvas.width, ctx.canvas.height, 'blue');
  
    if (isUserInteractionRegistered)
    {
      // paddle (renderiza centralizado)
      drawRect(ctx, rect.x - rect.width / 2, rect.y - rect.height / 2, rect.width, rect.height, 'white');
    }
    else
    {
      drawText(ctx, 'Por favor, toque na tela', 250, 250, 18);
    }

    drawText(ctx, 'version: ' + version, 12, 12, 12, 'white', 'monospace', 'left', 'top');
  })

  return appLoop;
}

