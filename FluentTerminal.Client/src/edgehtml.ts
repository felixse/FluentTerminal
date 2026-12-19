// Load before xterm evaluates its modules in the UWP WebView.
import 'core-js/actual/global-this';

// EdgeHTML exposes only the older MediaQueryList listener API.
const mediaQuery = Object.getPrototypeOf(window.matchMedia('all'));
if (!mediaQuery.addEventListener) {
  mediaQuery.addEventListener = function (type: string, listener: EventListener) {
    if (type === 'change') this.addListener(listener);
  };
  mediaQuery.removeEventListener = function (type: string, listener: EventListener) {
    if (type === 'change') this.removeListener(listener);
  };
}

// EdgeHTML lacks the DOM method used by xterm's row renderer.
if (!Element.prototype.replaceChildren) {
  Element.prototype.replaceChildren = function (...nodes: (Node | string)[]) {
    this.textContent = '';
    for (const node of nodes) {
      this.appendChild(typeof node === 'string' ? this.ownerDocument.createTextNode(node) : node);
    }
  };
}
