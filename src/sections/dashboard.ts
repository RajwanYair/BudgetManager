import { storeGet, storeSubscribe } from '../core/store.js';
import { formatCurrency } from '../utils/currency.js';
import { relativeDate } from '../utils/date.js';
import { sanitize } from '../utils/sanitize.js';
import { EXPENSE_CATEGORIES } from '../core/constants.js';
import { monthlyBalance, topCategories, dailyTrend, dailyInsight, forecastMonthlySpend } from '../engine/insights-engine.js';
import { calcAllBudgets, totalBudgetLimit, totalBudgetSpent } from '../engine/budget-engine.js';
import { totalGoalsProgress } from '../engine/goal-engine.js';

let _unsub: (() => void) | null = null;

function getCategoryEmoji(id: string): string {
    return EXPENSE_CATEGORIES.find(c => c.id === id)?.emoji ?? '📦';
}

function renderDashboard(): void {
    const transactions = storeGet('transactions');
    const budgets = storeGet('budgets');
    const goals = storeGet('goals');
    const currency = storeGet('config').currency;

    // Balance card
    const balance = monthlyBalance(transactions);
    const balanceEl = document.getElementById('dashboard-balance');
    const incomeEl = document.getElementById('dashboard-income');
    const expenseEl = document.getElementById('dashboard-expenses');

    if (balanceEl) {
        balanceEl.textContent = formatCurrency(balance.net, currency);
        balanceEl.style.color = balance.net >= 0 ? 'var(--color-success)' : 'var(--color-danger)';
    }
    if (incomeEl) incomeEl.textContent = `+${formatCurrency(balance.income, currency)}`;
    if (expenseEl) expenseEl.textContent = `-${formatCurrency(balance.expense, currency)}`;

    // Daily insight
    const insightEl = document.getElementById('insight-text');
    if (insightEl) insightEl.textContent = dailyInsight(transactions);

    // Forecast
    const forecastEl = document.getElementById('daily-insight');
    if (forecastEl) {
        const forecast = forecastMonthlySpend(transactions);
        const forecastP = forecastEl.querySelector('p:last-child');
        if (forecastP) forecastP.textContent = `${dailyInsight(transactions)} | צפי: ${formatCurrency(forecast, currency)}`;
    }

    // Budget health
    const budgetStatuses = calcAllBudgets(budgets, transactions);
    const totalLimit = totalBudgetLimit(budgets);
    const totalSpent = totalBudgetSpent(budgetStatuses);
    const budgetHealthFill = document.getElementById('budget-health-fill');
    const budgetHealthText = document.getElementById('budget-health-text');
    if (budgetHealthFill) {
        const pct = totalLimit > 0 ? Math.min(100, Math.round((totalSpent / totalLimit) * 100)) : 0;
        budgetHealthFill.style.width = `${pct}%`;
        budgetHealthFill.style.background = pct > 100 ? 'var(--color-danger)' : pct > 80 ? 'var(--color-warning)' : 'var(--color-success)';
    }
    if (budgetHealthText) {
        const overCount = budgetStatuses.filter(s => s.isOver).length;
        budgetHealthText.textContent = overCount > 0 ? `⚠️ ${overCount} תקציבים בחריגה` : `${formatCurrency(totalSpent, currency)} / ${formatCurrency(totalLimit, currency)}`;
    }

    // Goals preview
    const goalsEl = document.getElementById('active-goals');
    if (goalsEl) {
        const pct = totalGoalsProgress(goals);
        if (goals.length === 0) {
            goalsEl.innerHTML = '<p style="color:var(--text-secondary);text-align:center">אין יעדים פעילים</p>';
        } else {
            goalsEl.innerHTML = `
                <div class="card">
                    <div style="display:flex;justify-content:space-between;margin-bottom:var(--sp-1)">
                        <span style="font-weight:600">🎯 ${goals.length} יעדים</span>
                        <span>${pct}%</span>
                    </div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width:${pct}%;background:var(--color-primary)"></div>
                    </div>
                </div>
            `;
        }
    }

    // Gamification strip
    const gamification = storeGet('gamification');
    const levelEl = document.getElementById('dash-level');
    const xpFillEl = document.getElementById('dash-xp-fill');
    const xpTextEl = document.getElementById('dash-xp-text');
    const streakEl = document.getElementById('dash-streak');
    if (gamification) {
        if (levelEl) levelEl.textContent = `⭐ Lv.${gamification.level}`;
        if (xpFillEl) xpFillEl.style.width = `${Math.min(100, gamification.xp % 100)}%`;
        if (xpTextEl) xpTextEl.textContent = `${gamification.xp} XP`;
        if (streakEl) streakEl.textContent = `🔥 ${gamification.streak}`;
    }

    // Recent transactions
    const recentEl = document.getElementById('recent-transactions');
    if (recentEl) {
        const recent = [...transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
        if (recent.length === 0) {
            recentEl.innerHTML = '<p style="color:var(--text-secondary);text-align:center">אין עסקאות אחרונות</p>';
        } else {
            recentEl.innerHTML = recent.map(tx => `
                <div class="tx-item">
                    <span>${getCategoryEmoji(tx.category)}</span>
                    <div style="flex:1;min-width:0">
                        <div style="font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${sanitize(tx.note || tx.category)}</div>
                        <div style="font-size:var(--font-size-xs);color:var(--text-secondary)">${relativeDate(tx.date)}</div>
                    </div>
                    <span style="font-weight:600;color:${tx.type === 'income' ? 'var(--color-success)' : 'var(--color-danger)'}">
                        ${tx.type === 'income' ? '+' : '-'}${formatCurrency(tx.amount, currency)}
                    </span>
                </div>
            `).join('');
        }
    }

    // Top categories mini chart (vertical bars)
    const topCatEl = document.getElementById('dash-top-categories');
    if (topCatEl) {
        const top = topCategories(transactions, 5);
        if (top.length === 0) {
            topCatEl.innerHTML = '<p style="color:var(--text-secondary);text-align:center">אין מספיק נתונים</p>';
        } else {
            const maxAmount = Math.max(...top.map(t => t.amount));
            topCatEl.innerHTML = `
                <div style="display:flex;justify-content:space-around;align-items:flex-end;height:80px;gap:var(--sp-2)">
                    ${top.map(t => {
                        const height = maxAmount > 0 ? Math.round((t.amount / maxAmount) * 100) : 0;
                        return `
                        <div style="display:flex;flex-direction:column;align-items:center;flex:1">
                            <span style="font-size:var(--font-size-xs)">${formatCurrency(t.amount, currency)}</span>
                            <div style="width:100%;height:${height}%;min-height:4px;background:var(--color-primary);border-radius:var(--radius-sm) var(--radius-sm) 0 0;transition:height 0.3s"></div>
                            <span style="font-size:var(--font-size-xs);margin-top:var(--sp-1)">${getCategoryEmoji(t.category)}</span>
                        </div>`;
                    }).join('')}
                </div>
            `;
        }
    }

    // 7-day trend sparkline (SVG)
    const trendEl = document.getElementById('dash-trend');
    if (trendEl) {
        const trend = dailyTrend(transactions, 7);
        const max = Math.max(...trend.map(d => d.amount), 1);
        const w = 200, h = 60;
        const points = trend.map((d, i) => {
            const x = (i / (trend.length - 1)) * w;
            const y = h - (d.amount / max) * h;
            return `${x},${y}`;
        }).join(' ');

        trendEl.innerHTML = `
            <svg viewBox="0 0 ${w} ${h}" style="width:100%;height:60px" aria-label="גרף מגמה 7 ימים">
                <polyline points="${points}" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                ${trend.map((d, i) => {
                    const x = (i / (trend.length - 1)) * w;
                    const y = h - (d.amount / max) * h;
                    return `<circle cx="${x}" cy="${y}" r="3" fill="var(--color-primary)" />`;
                }).join('')}
            </svg>
            <div style="display:flex;justify-content:space-between;font-size:var(--font-size-xs);color:var(--text-secondary)">
                ${trend.map(d => `<span>${d.date.slice(8)}</span>`).join('')}
            </div>
        `;
    }
}

export function mount(): void {
    _unsub = storeSubscribe('transactions', () => renderDashboard());
    // Also re-render when budgets/goals change
    const _unsubB = storeSubscribe('budgets', () => renderDashboard());
    const _unsubG = storeSubscribe('goals', () => renderDashboard());

    const origUnsub = _unsub;
    _unsub = () => { origUnsub(); _unsubB(); _unsubG(); };

    renderDashboard();
}

export function unmount(): void {
    _unsub?.();
    _unsub = null;
}
