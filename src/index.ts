import { makeDefaultApp } from './defaut-app.js';

console.log('Olá mundo do Ping Pong Breaker Project');

const appElement = document.getElementById('app-root');

if (!appElement) throw Error('Não pode encontrar o elemento #app-root');

const appLoop = makeDefaultApp(appElement);

appLoop.start();
