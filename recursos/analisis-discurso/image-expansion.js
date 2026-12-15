import {esc} from './export.js';
import {uiIcon} from './ui-icons.js';

// Native disclosure keeps the image in the reading flow and works with touch or keyboard.
// Its state is deliberately transient: opening an image never writes to the student's notebook.
export function imageExpansionHtml(content,label){
 return `<details class="image-zoom"><summary class="image-zoom-toggle" aria-label="Ampliar o reducir imagen: ${esc(label)}"><span class="vi-document-link image-expand-label">${uiIcon('zoomIn')}<span>Ampliar imagen</span></span><span class="vi-document-link image-reduce-label">${uiIcon('zoomOut')}<span>Reducir imagen</span></span>${content}</summary></details>`;
}
