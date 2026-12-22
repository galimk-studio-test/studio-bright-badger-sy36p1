import './styles.css';

const app = document.querySelector('#app');
const heading = document.createElement('h1');
heading.textContent = 'Studio Two';

const loadingPanel = document.createElement('section');
loadingPanel.className = 'state-panel';
loadingPanel.setAttribute('aria-label', 'Loading');
const skeleton = document.createElement('div');
skeleton.className = 'skeleton';
skeleton.setAttribute('aria-hidden', 'true');
loadingPanel.append(skeleton);

const emptyPanel = document.createElement('section');
emptyPanel.className = 'state-panel';
emptyPanel.setAttribute('aria-label', 'Empty');
const emptyMessage = document.createElement('p');
emptyMessage.textContent = 'Nothing to show yet.';
emptyPanel.append(emptyMessage);

const errorPanel = document.createElement('section');
errorPanel.className = 'state-panel';
errorPanel.setAttribute('role', 'status');
errorPanel.setAttribute('aria-label', 'Error');
const errorMessage = document.createElement('p');
errorMessage.textContent = 'This widget could not be displayed.';
errorPanel.append(errorMessage);

const stalePanel = document.createElement('section');
stalePanel.className = 'stale-indicator';
stalePanel.setAttribute('role', 'status');
stalePanel.textContent = 'Showing saved content';

const contentPanel = document.createElement('section');
contentPanel.className = 'state-panel';
contentPanel.setAttribute('aria-label', 'Content');
contentPanel.append(heading);

const body = document.createElement('main');
body.className = 'widget-body';
body.append(loadingPanel, emptyPanel, errorPanel, stalePanel, contentPanel);
app.replaceChildren(body);

const panels = { loading: loadingPanel, empty: emptyPanel, error: errorPanel, data: contentPanel };
function showState(state) {
    for (const [name, panel] of Object.entries(panels)) {
        panel.classList.toggle('is-visible', name === state);
    }
}

function applyThemeColor() {
    heading.style.color = getComputedStyle(document.documentElement).getPropertyValue('--color-destructive').trim();
}

showState('data');
applyThemeColor();

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
colorScheme.addEventListener?.('change', applyThemeColor);
const themeObserver = new MutationObserver(applyThemeColor);
themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

function initFdc3() {
    if (typeof window.fdc3 === 'undefined') return;
    try {
        window.fdc3.addContextListener('fdc3.instrument', (context) => {
            try {
                // This static heading has no instrument-specific content to update.
                void context;
            } catch {
                // Keep the widget usable if context handling fails.
            }
        });
    } catch {
        // FDC3 is optional in preview and standalone contexts.
    }
}

initFdc3();
