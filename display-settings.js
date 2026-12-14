// CareerPath Solutions – Display settings
// Background (light/dark), background shade, text size, high contrast and line spacing.
// Settings are saved in this browser (localStorage). A small inline script in <head>
// applies the saved settings before the first paint; keep its limits in step with these.
(() => {
    const STORAGE_KEY = 'careerpath-display-settings';
    const TEXT_MIN = 90;   // %: smallest text the layout is designed for
    const TEXT_MAX = 130;  // %: largest text before boxes start to crowd on a 320px phone
    const root = document.documentElement;
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');

    const prefersDark = () => typeof window.matchMedia === 'function' && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const isNumber = (value) => typeof value === 'number' && Number.isFinite(value);

    const defaults = () => ({
        theme: prefersDark() ? 'dark' : 'light',
        shade: 100,
        textSize: 100,
        highContrast: false,
        wideSpacing: false,
    });

    function readSettings() {
        try {
            const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
            if (!saved || typeof saved !== 'object') return defaults();
            const base = defaults();
            return {
                theme: saved.theme === 'dark' || saved.theme === 'light' ? saved.theme : base.theme,
                shade: isNumber(saved.shade) ? clamp(saved.shade, 0, 100) : base.shade,
                textSize: isNumber(saved.textSize) ? clamp(saved.textSize, TEXT_MIN, TEXT_MAX) : base.textSize,
                highContrast: saved.highContrast === true,
                wideSpacing: saved.wideSpacing === true,
            };
        } catch (error) {
            return defaults();
        }
    }

    function saveSettings() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch (error) {
            // Storage can be unavailable (private mode, blocked cookies); settings still apply for this visit.
        }
    }

    function applySettings() {
        const isDark = settings.theme === 'dark';
        root.classList.toggle('dark', isDark);
        root.classList.toggle('high-contrast', settings.highContrast);
        root.classList.toggle('spacing-wide', settings.wideSpacing);
        root.style.setProperty('--shade', String(settings.shade));
        root.style.setProperty('--text-scale', String(settings.textSize / 100));
        if (themeColorMeta) themeColorMeta.content = isDark ? '#172033' : '#ffffff';
    }

    let settings = readSettings();
    applySettings();

    // ----- Panel -----
    const toggleButton = document.getElementById('display-settings-toggle');
    const panel = document.getElementById('display-settings-panel');
    if (!toggleButton || !panel) return;

    const closeButton = document.getElementById('display-settings-close');
    const lightButton = document.getElementById('ds-theme-light');
    const darkButton = document.getElementById('ds-theme-dark');
    const shadeInput = document.getElementById('ds-shade');
    const shadeValue = document.getElementById('ds-shade-value');
    const textSizeInput = document.getElementById('ds-text-size');
    const textSizeValue = document.getElementById('ds-text-size-value');
    const contrastToggle = document.getElementById('ds-contrast');
    const spacingToggle = document.getElementById('ds-spacing');
    const resetButton = document.getElementById('ds-reset');
    const status = document.getElementById('ds-status');
    let announceTimer;

    textSizeInput.min = String(TEXT_MIN);
    textSizeInput.max = String(TEXT_MAX);

    const shadeLabel = (shade) => (shade < 35 ? 'Dark' : shade < 70 ? 'Medium' : 'Light');

    function syncControls() {
        const isDark = settings.theme === 'dark';
        lightButton.setAttribute('aria-pressed', String(!isDark));
        darkButton.setAttribute('aria-pressed', String(isDark));
        shadeInput.value = String(settings.shade);
        shadeValue.textContent = shadeLabel(settings.shade);
        textSizeInput.value = String(settings.textSize);
        textSizeValue.textContent = `${settings.textSize}%`;
        contrastToggle.checked = settings.highContrast;
        spacingToggle.checked = settings.wideSpacing;
    }

    function update(changes, message) {
        settings = { ...settings, ...changes };
        applySettings();
        syncControls();
        saveSettings();
        if (message) announce(message);
    }

    // Clear then set, so screen readers repeat identical messages.
    function announce(message) {
        window.clearTimeout(announceTimer);
        status.textContent = '';
        announceTimer = window.setTimeout(() => { status.textContent = message; }, 30);
    }

    function setPanelOpen(open, returnFocus) {
        panel.hidden = !open;
        toggleButton.setAttribute('aria-expanded', String(open));
        if (!open && returnFocus) toggleButton.focus();
    }

    toggleButton.addEventListener('click', () => setPanelOpen(panel.hidden, false));
    closeButton.addEventListener('click', () => setPanelOpen(false, true));
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden) setPanelOpen(false, true);
    });
    document.addEventListener('click', (event) => {
        if (!panel.hidden && !panel.contains(event.target) && !toggleButton.contains(event.target)) setPanelOpen(false, false);
    });

    lightButton.addEventListener('click', () => update({ theme: 'light', shade: Math.max(settings.shade, 70) }, 'Light background selected.'));
    darkButton.addEventListener('click', () => update({ theme: 'dark', shade: Math.min(settings.shade, 35) }, 'Dark background selected.'));

    shadeInput.addEventListener('input', () => update({ shade: Number(shadeInput.value) }));
    shadeInput.addEventListener('change', () => announce(`Background shade: ${shadeLabel(settings.shade)}.`));

    textSizeInput.addEventListener('input', () => update({ textSize: clamp(Number(textSizeInput.value), TEXT_MIN, TEXT_MAX) }));
    textSizeInput.addEventListener('change', () => announce(`Text size: ${settings.textSize} percent.`));

    contrastToggle.addEventListener('change', () => update({ highContrast: contrastToggle.checked }, `High contrast ${contrastToggle.checked ? 'on' : 'off'}.`));
    spacingToggle.addEventListener('change', () => update({ wideSpacing: spacingToggle.checked }, `More line spacing ${spacingToggle.checked ? 'on' : 'off'}.`));

    resetButton.addEventListener('click', () => {
        settings = defaults();
        applySettings();
        syncControls();
        try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
        announce('Display settings reset.');
    });

    syncControls();
})();
