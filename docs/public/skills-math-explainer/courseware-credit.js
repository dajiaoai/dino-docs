(() => {
  const script = document.currentScript;
  const assetBase = script.src;
  const dark = script.dataset.theme === 'dark';
  const footerId = 'math-courseware-credit';
  const stylesId = `${footerId}-styles`;
  if (document.getElementById(stylesId)) return;

  const styles = document.createElement('style');
  styles.id = stylesId;
  styles.textContent = `
    #math-courseware-credit {
      box-sizing: border-box;
      position: fixed;
      right: max(8px, env(safe-area-inset-right, 0px));
      bottom: calc(2px + env(safe-area-inset-bottom, 0px));
      z-index: 60;
      display: inline-flex;
      align-items: center;
      padding: 1px 5px;
      border: 1px solid #e2e8f0;
      border-radius: 999px;
      background: rgb(248 250 252 / 96%);
      color: #475569;
      font: 600 10.5px/12px "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
      white-space: nowrap;
      pointer-events: none;
    }

    #math-courseware-credit[data-theme="dark"] {
      background: #111827;
      border-color: #334155;
      color: #e2e8f0;
    }

    #math-courseware-credit .credit-brand {
      display: inline-flex;
      align-items: center;
      gap: 3px;
    }

    #math-courseware-credit img {
      display: block;
      width: 12px;
      height: 12px;
    }

    #math-courseware-credit .credit-cross {
      margin: 0 4px;
      color: #64748b;
    }

    #math-courseware-credit .credit-ai {
      color: #64748b;
    }

    #math-courseware-credit[data-theme="dark"] .credit-cross,
    #math-courseware-credit[data-theme="dark"] .credit-ai {
      color: #94a3b8;
    }
  `;
  document.head.append(styles);

  function brand(name, logo) {
    const item = document.createElement('span');
    item.className = 'credit-brand';
    const image = document.createElement('img');
    image.src = new URL(logo, assetBase).href;
    image.alt = '';
    item.append(image, name);
    return item;
  }

  function addCredit() {
    const footer = document.createElement('footer');
    footer.id = footerId;
    if (dark) footer.dataset.theme = 'dark';

    const cross = document.createElement('span');
    cross.className = 'credit-cross';
    cross.setAttribute('aria-hidden', 'true');
    cross.textContent = ' x ';

    const comma = document.createElement('span');
    comma.textContent = '， ';
    comma.setAttribute('aria-hidden', 'true');

    const ai = document.createElement('span');
    ai.className = 'credit-ai';
    ai.textContent = 'AI生成';

    footer.append(
      brand('WorkBuddy', '../images/math-explainer-platforms/workbuddy-color.svg'),
      cross,
      brand('大角几何', '../logo.svg'),
      comma,
      ai,
    );
    document.body.append(footer);
  }

  if (document.body) addCredit();
  else document.addEventListener('DOMContentLoaded', addCredit, { once: true });
})();
