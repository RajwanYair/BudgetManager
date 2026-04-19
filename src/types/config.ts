import type { CurrencyCode } from './currency.js';

export interface AppConfig {
    userName: string;
    currency: CurrencyCode;
    displayCurrency: CurrencyCode;
    locale: 'he' | 'en';
    theme: 'light' | 'dark' | 'amoled' | 'auto';
    themeSchedule: { enabled: boolean; darkFrom: string; darkTo: string };
    monthlyIncome: number;
    onboardingDone: boolean;
    soundEnabled: boolean;
    hapticEnabled: boolean;
    notificationsEnabled: boolean;
    autoConvertCurrency: boolean;
    familyMode: boolean;
    familyId: string;
}

export const DEFAULT_CONFIG: AppConfig = {
    userName: '',
    currency: 'ILS',
    displayCurrency: 'ILS',
    locale: 'he',
    theme: 'auto',
    themeSchedule: { enabled: false, darkFrom: '20:00', darkTo: '07:00' },
    monthlyIncome: 0,
    onboardingDone: false,
    soundEnabled: true,
    hapticEnabled: true,
    notificationsEnabled: false,
    autoConvertCurrency: false,
    familyMode: false,
    familyId: '',
};
