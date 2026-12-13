/**
 *
 * @param ctx
 * @param x
 * @param y
 * @param w
 * @param h
 * @param color
 */
export const drawRect = (ctx, x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
};
/**
 * @note links úteis:
 * * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/textAlign}
 * * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/textBaseline}
 * * {@link https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/textRendering}
 *
 * @param ctx contexto atual
 * @param text texto a ser exibido
 * @param x posição x do texto
 * @param y posição y do texto
 * @param size tamanho do texto de 0 a 1, será mapeado para uma fração do tamanho do canvas
 * @param fillStyle cor de preenchimento
 * @param fontFamily fonta desejada
 * @param textAlign alinhamento horizontal do texto
 * @param textBaseline alinhamento vertical do texto
 */
export function drawText(ctx, text, x, y, size, fillStyle = '#FFFFFF', fontFamily = 'monospace', textAlign = 'center', textBaseline = 'middle') {
    const { width, height } = ctx.canvas;
    const sizeInPixels = size;
    ctx.font = `${sizeInPixels}px ${fontFamily}`;
    ctx.fillStyle = fillStyle;
    /**
     * @note no geral os métodos de renderização estão sempre renderizando o elemento centralizado,
     * por isso por padrão o texto também estará centralizado vertical e horizontalmente
     */
    ctx.textAlign = textAlign;
    ctx.textBaseline = textBaseline;
    ctx.fillText(text, x, y);
}
/**
 * @param ctx
 * @param x
 * @param y
 * @param radius
 * @param color
 * @param strokeStyle
 * @param lineWidth
 */
export function drawCircle(ctx, x, y, radius, color = null, strokeStyle = null, lineWidth = 0) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    if (color) {
        ctx.fillStyle = color;
        ctx.fill();
    }
    if (strokeStyle && lineWidth) {
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = strokeStyle;
        ctx.stroke();
    }
}
/**
 *
 * @param ctx
 * @param pointA
 * @param pointB
 * @param strokeStyle
 * @param lineWidth
 */
export function drawLine(ctx, pointA, pointB, strokeStyle = '#FFFFFF', lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(pointA.x, pointA.y);
    ctx.lineTo(pointB.x, pointB.y);
    ctx.lineWidth = lineWidth;
    ctx.strokeStyle = strokeStyle;
    ctx.stroke();
}
