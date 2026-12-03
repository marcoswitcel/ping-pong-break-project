import { makeDefaultApp } from './defaut-app.js';
import { createCanvas } from './utils.js';

console.log('Olá mundo do Ping Pong Breaker Project');

const appElement = document.getElementById('app-root');

if (!appElement) throw Error('Não pode encontrar o elemento #app-root');

const canvas = createCanvas(window.innerWidth, window.innerHeight);

canvas.classList.add('canvas-display');

appElement.appendChild(canvas);

const appLoop = makeDefaultApp(appElement, canvas);

appLoop.start();
