import { AppContext } from './app-context.js';
import { AppLoop } from './app-loop.js';
import { SceneManager } from './scene-manager.js';
import { MenuScene } from './scenes/menu-scene.js';
import { isFullScreen } from './utils.js';
import { version } from './version.generated.js';
const FULL_SCREEN_CLASS_NAME = 'fullscreen-mode';
export const makeDefaultApp = (appElement) => {
    const sceneManager = new SceneManager(appElement, null);
    const appContext = new AppContext(sceneManager);
    const appLoop = new AppLoop(appContext);
    // @todo João, preciso implementar um classe para gerenciar o input da tela touch, tipo um 'touchController'
    // isso para normalizar multiplos toques simultâneos e padrozinar o pointer event no navegador...
    appElement.addEventListener('dblclick', () => {
        if (isFullScreen()) {
            document.body.classList.remove(FULL_SCREEN_CLASS_NAME);
            document.exitFullscreen();
        }
        else {
            document.body.classList.add(FULL_SCREEN_CLASS_NAME);
            document.body.requestFullscreen({ navigationUI: 'hide' });
        }
    });
    document.addEventListener('fullscreenchange', () => {
        if (isFullScreen()) {
            document.body.classList.add(FULL_SCREEN_CLASS_NAME);
        }
        else {
            document.body.classList.remove(FULL_SCREEN_CLASS_NAME);
        }
    });
    window.addEventListener('resize', () => {
        sceneManager.resize();
    });
    window.addEventListener('popstate', (event) => {
        sceneManager.backPressed();
    });
    // @todo João, não esquecer de pegar a parte sobre a history que foi implementado no jogo da velha
    appLoop.add((appContext, timestamp, deltaTime) => {
        appContext.currentTimestamp = timestamp;
        appContext.currentDeltaTime = deltaTime;
        appContext.sceneManager.changeIfNeeds();
        appContext.sceneManager.execute(timestamp);
    });
    // @todo João, condicionar esse draw...
    {
        const divVersion = document.createElement('div');
        divVersion.classList.add('version-display');
        divVersion.innerText = 'version: ' + version;
        document.body.appendChild(divVersion);
    }
    ;
    // @note João, avaliar isso aqui...
    appContext.changeTo(new MenuScene(appContext));
    return appLoop;
};
