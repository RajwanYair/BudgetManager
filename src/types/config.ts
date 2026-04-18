export interface AppConfig {
    userName: string;
    currency: 'ILS' | 'USD' | 'EUR';
    locale: 'he' | 'en';
    theme: 'light' | 'dark' | 'amoled' | 'auto';
    monthlyIncome: number;
    onboardingDone: boolean;
    soundEnabled: boolean;
    hapticEnabled: boolean;
}

export const DEFAULT_CONFIG: AppConfig = {
    userName: '',
    currency: 'ILS',
    locale: 'he',
    theme: 'auto',
    monthlyIncome: 0,
    onboardingDone: false,
    soundEnabled: true,
    hapticEnabled: true,
};
