'use client';

export const OPEN_PRIVACY_SETTINGS_EVENT = 'ttacademy:open-privacy-settings';

export function PrivacySettingsButton({ className }: { className: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_PRIVACY_SETTINGS_EVENT))}
    >
      Privacy settings
    </button>
  );
}
