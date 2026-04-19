/**
 * PWA install prompt handler.
 * Captures the beforeinstallprompt event and provides a UI for installing the app.
 */

let _deferredPrompt: BeforeInstallPromptEvent | null = null;
let _installBtn: HTMLElement | null = null;

interface BeforeInstallPromptEvent extends Event {
    prompt(): Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function initInstallPrompt(): void {
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        _deferredPrompt = e as BeforeInstallPromptEvent;
        _showInstallButton();
    });

    window.addEventListener('appinstalled', () => {
        _deferredPrompt = null;
        _hideInstallButton();
    });
}

export function canInstall(): boolean {
    return _deferredPrompt !== null;
}

export async function promptInstall(): Promise<boolean> {
    if (!_deferredPrompt) return false;
    await _deferredPrompt.prompt();
    const { outcome } = await _deferredPrompt.userChoice;
    _deferredPrompt = null;
    _hideInstallButton();
    return outcome === 'accepted';
}

function _showInstallButton(): void {
    _installBtn = document.getElementById('install-btn');
    if (_installBtn) {
        _installBtn.classList.remove('hidden');
        _installBtn.addEventListener('click', () => void promptInstall());
    }
}

function _hideInstallButton(): void {
    _installBtn?.classList.add('hidden');
}
