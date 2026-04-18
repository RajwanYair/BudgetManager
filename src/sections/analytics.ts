import { storeGet, storeSubscribe } from '../core/store.js';
import { formatCurrency } from '../utils/currency.js';
import { EXPENSE_CATEGORIES } from '../core/constants.js';
import { topCategories, dailyTrend, monthlyBalance, dailyAverage, forecastMonthlySpend } from '../engine/insights-engine.js';

let _unsub: (() => void) | null = null;

function getCategoryEmoji(id: string): string {
    return EXPENSE_CATEGORIES.find(c => c.id === id)?.emoji ?? '📦';
}

function getCategoryName(id: string): string {
    return EXPENSE_CATEGORIES.find(c => c.id === id)?.nameHe ?? id;
}

function renderAnalytics(): void {
    const transactions = storeGet('transactions');
    const currency = storeGet('config').currency;

    // Summary stats
    const balance = monthlyBalance(transactions);
    const avg = dailyAverage(transactions);
    const forecast = forecastMonthlySpend(transactions);

    const summaryEl = document.getElementById('insights-list');
    if (summaryEl) {
        summaryEl.innerHTML = `
            <div class="card" style="display:grid;grid-template-columns:1fr 1fr;gap:var(--sp-3)">
                <div style="text-align:center">
                    <p style="font-size:var(--font-size-xs);color:var(--text-secondary)">הכנסות</p>
                    <p style="font-weight:700;color:var(--color-success)">${formatCurrency(balance.income, currency)}</p>
                </div>
                <div style="text-align:center">
                    <p style="font-size:var(--font-size-xs);color:var(--text-secondary)">הוצאות</p>
                    <p style="font-weight:700;color:var(--color-danger)">${formatCurrency(balance.expense, currency)}</p>
                </div>
                <div style="text-align:center">
                    <p style="font-size:var(--font-size-xs);color:var(--text-secondary)">ממוצע יומי</p>
                    <p style="font-weight:700">${formatCurrency(avg, currency)}</p>
                </div>
                <div style="text-align:center">
                    <p style="font-size:var(--font-size-xs);color:var(--text-secondary)">צפי חודשי</p>
                    <p style="font-weight:700">${formatCurrency(forecast, currency)}</p>
                </div>
            </div>
        `;
    }

    // Donut chart (SVG) - top categories
    const donutEl = document.getElementById('donut-chart');
    if (donutEl) {
        const top = topCategories(transactions);
        if (top.length === 0) {
            donutEl.innerHTML = '<p style="color:var(--text-secondary);text-align:center">אין מספיק נתונים</p>';
        } else {
            const total = top.reduce((s, t) => s + t.amount, 0);
            const colors = ['var(--color-primary)', 'var(--color-accent)', 'var(--color-success)', 'var(--color-warning)', 'var(--color-danger)'];
            const size = 120, cx = size / 2, cy = size / 2, r = 45;
            const circumference = 2 * Math.PI * r;
            let offset = 0;

            const segments = top.map((t, i) => {
                const pct = t.amount / total;
                const dasharray = `${pct * circumference} ${circumference}`;
                const seg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i % colors.length]}" stroke-width="16" stroke-dasharray="${dasharray}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})" />`;
                offset += pct * circumference;
                return seg;
            });

            donutEl.innerHTML = `
                <div style="display:flex;align-items:center;gap:var(--sp-3)">
                    <svg viewBox="0 0 ${size} ${size}" style="width:120px;height:120px;flex-shrink:0" role="img" aria-label="התפלגות הוצאות">
                        ${segments.join('')}
                        <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" style="font-size:12px;fill:var(--text-primary);font-weight:600">${formatCurrency(total, currency)}</text>
                    </svg>
                    <div style="display:flex;flex-direction:column;gap:var(--sp-1)">
                        ${top.map((t, i) => `
                            <div style="display:flex;align-items:center;gap:var(--sp-1)">
                                <span style="width:10px;height:10px;border-radius:50%;background:${colors[i % colors.length]};flex-shrink:0"></span>
                                <span style="font-size:var(--font-size-xs)">${getCategoryEmoji(t.category)} ${getCategoryName(t.category)}</span>
                                <span style="font-size:var(--font-size-xs);color:var(--text-secondary);margin-inline-start:auto">${Math.round((t.amount / total) * 100)}%</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }
    }

    // 7-day trend
    const trendSvg = document.getElementById('trend-chart') as unknown as SVGElement | null;
    if (trendSvg) {
        const trend = dailyTrend(transactions, 7);
        const max = Math.max(...trend.map(d => d.amount), 1);
        const w = 400, h = 150;
        const points = trend.map((d, i) => {
            const x = (i / Math.max(trend.length - 1, 1)) * w;
            const y = h - (d.amount / max) * (h - 20) - 10;
            return `${x},${y}`;
        }).join(' ');

        const areaPoints = `0,${h} ${points} ${w},${h}`;

        trendSvg.innerHTML = `
            <polygon points="${areaPoints}" fill="color-mix(in oklch, var(--color-primary) 15%, transparent)" />
            <polyline points="${points}" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            ${trend.map((d, i) => {
                const x = (i / Math.max(trend.length - 1, 1)) * w;
                const y = h - (d.amount / max) * (h - 20) - 10;
                return `<circle cx="${x}" cy="${y}" r="4" fill="var(--color-primary)" />
                    <text x="${x}" y="${y - 10}" text-anchor="middle" style="font-size:10px;fill:var(--text-secondary)">${d.amount > 0 ? formatCurrency(d.amount, currency) : ''}</text>`;
            }).join('')}
        `;
    }

    // Top categories bar chart
    const barsEl = document.getElementById('top-categories');
    if (barsEl) {
        const top = topCategories(transactions, 5);
        if (top.length === 0) {
            barsEl.innerHTML = '<p style="color:var(--text-secondary);text-align:center">אין מספיק נתונים</p>';
        } else {
            const maxAmount = Math.max(...top.map(t => t.amount));
            barsEl.innerHTML = top.map(t => {
                const pct = maxAmount > 0 ? Math.round((t.amount / maxAmount) * 100) : 0;
                return `
                <div style="display:flex;align-items:center;gap:var(--sp-2);margin-bottom:var(--sp-2)">
                    <span style="width:24px;text-align:center">${getCategoryEmoji(t.category)}</span>
                    <div style="flex:1">
                        <div style="height:20px;background:var(--bg-secondary);border-radius:var(--radius-sm);overflow:hidden">
                            <div style="height:100%;width:${pct}%;background:var(--color-primary);border-radius:var(--radius-sm);transition:width 0.3s"></div>
                        </div>
                    </div>
                    <span style="font-size:var(--font-size-xs);min-width:60px;text-align:end">${formatCurrency(t.amount, currency)}</span>
                </div>`;
            }).join('');
        }
    }
}

export function mount(): void {
    _unsub = storeSubscribe('transactions', () => renderAnalytics());
    renderAnalytics();
}

export function unmount(): void {
    _unsub?.();
    _unsub = null;
}
