import { offAction, onAction } from "../core/events.js";
import { storeGet, storeSet, storeSubscribe } from "../core/store.js";
import { hideModal, showModal, showToast } from "../core/ui.js";
import {
  calcAllGoals,
  fundGoal,
  getReachedMilestones,
} from "../engine/goal-engine.js";
import type { Goal, GoalStatus } from "../types/budget.js";
import { formatCurrency } from "../utils/currency.js";
import { sanitize } from "../utils/sanitize.js";
import { isValidAmount } from "../utils/validators.js";

let _unsub: (() => void) | null = null;

const GOAL_ICONS = [
  "🎮",
  "📱",
  "✈️",
  "🎸",
  "👟",
  "💻",
  "🎧",
  "📚",
  "🏠",
  "🚗",
  "💍",
  "🎓",
];

function renderGoals(): void {
  const goals = storeGet("goals");
  const currency = storeGet("config").currency;
  const progresses = calcAllGoals(goals);

  const container = document.getElementById("goals-list");
  if (!container) return;

  if (progresses.length === 0) {
    container.innerHTML = `
            <div class="empty-state">
                <span class="empty-state-icon">🎯</span>
                <p>עדיין אין יעדי חיסכון. התחל לחסוך למשהו שחלמת עליו!</p>
            </div>`;
    return;
  }

  container.innerHTML = progresses
    .map((p) => {
      const milestones = getReachedMilestones(p.percentage);
      const statusLabel = p.isComplete
        ? "🎉 הושלם!"
        : p.goal.status === "paused"
          ? "⏸️ מושהה"
          : `${p.daysLeft} ימים נותרו`;
      const fillColor = p.isComplete
        ? "var(--color-success)"
        : "var(--color-primary)";

      return `
        <div class="goal-jar ${p.isComplete ? "animate-bounce" : ""}">
            <div class="goal-jar-fill" style="height:${p.percentage}%;background:${fillColor}"></div>
            <div class="goal-jar-content">
                <div style="display:flex;justify-content:space-between;align-items:center">
                    <span style="font-size:var(--font-size-xl)">${sanitize(p.goal.icon)}</span>
                    <div style="display:flex;gap:var(--sp-1)">
                        <button class="icon-btn" data-action="fund-goal" data-id="${sanitize(p.goal.id)}" aria-label="הפקדה">💰</button>
                        <button class="icon-btn" data-action="toggle-goal-status" data-id="${sanitize(p.goal.id)}" aria-label="מצב">
                            ${p.goal.status === "paused" ? "▶️" : "⏸️"}
                        </button>
                        <button class="icon-btn" data-action="delete-goal" data-id="${sanitize(p.goal.id)}" aria-label="מחיקה">🗑️</button>
                    </div>
                </div>
                <h4 style="margin:var(--sp-1) 0">${sanitize(p.goal.name)}</h4>
                <div class="progress-bar" style="margin:var(--sp-2) 0">
                    <div class="progress-fill" style="width:${p.percentage}%;background:${fillColor}"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:var(--font-size-xs);color:var(--text-secondary)">
                    <span>${formatCurrency(p.goal.currentAmount, currency)} / ${formatCurrency(p.goal.targetAmount, currency)}</span>
                    <span>${p.percentage}%</span>
                </div>
                <div style="display:flex;justify-content:space-between;font-size:var(--font-size-xs);margin-top:var(--sp-1)">
                    <span style="color:var(--text-secondary)">${statusLabel}</span>
                    ${!p.isComplete && p.dailyTarget > 0 ? `<span style="color:var(--color-primary)">${formatCurrency(p.dailyTarget, currency)}/יום</span>` : ""}
                </div>
                <div style="display:flex;gap:var(--sp-1);margin-top:var(--sp-2)">
                    ${[25, 50, 75, 100].map((m) => `<span class="milestone ${milestones.includes(m) ? "reached" : ""}">${m}%</span>`).join("")}
                </div>
            </div>
        </div>`;
    })
    .join("");
}

function openAddGoalModal(): void {
  const today = new Date().toISOString().slice(0, 10);
  const html = `
        <h3 style="margin-bottom:var(--sp-4)">יעד חיסכון חדש</h3>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">אייקון</label>
            <div class="category-grid" id="modal-goal-icons">
                ${GOAL_ICONS.map(
                  (icon) => `
                    <div class="category-item" data-action="select-goal-icon" data-icon="${icon}">
                        <span class="category-emoji">${icon}</span>
                    </div>
                `,
                ).join("")}
            </div>
            <input type="hidden" id="modal-goal-icon" value="🎯" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">שם היעד</label>
            <input type="text" id="modal-goal-name" placeholder="למשל: אייפון חדש" maxlength="50" style="width:100%" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">סכום יעד (₪)</label>
            <input type="number" id="modal-goal-target" min="1" step="100" placeholder="5000" style="width:100%;text-align:center;font-size:var(--font-size-lg)" inputmode="decimal" />
        </div>
        <div style="margin-bottom:var(--sp-3)">
            <label style="font-size:var(--font-size-sm);color:var(--text-secondary)">תאריך יעד</label>
            <input type="date" id="modal-goal-deadline" min="${today}" style="width:100%" />
        </div>
        <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-4)">
            <button class="btn btn-primary" style="flex:1" data-action="save-goal">שמירה</button>
            <button class="btn btn-ghost" data-action="close-modal">ביטול</button>
        </div>
    `;
  showModal(html);
}

function openFundModal(goalId: string): void {
  const goal = storeGet("goals").find((g) => g.id === goalId);
  if (!goal) return;
  const currency = storeGet("config").currency;
  const remaining = goal.targetAmount - goal.currentAmount;

  const html = `
        <h3 style="margin-bottom:var(--sp-4)">💰 הפקדה ל${sanitize(goal.name)}</h3>
        <p style="color:var(--text-secondary);margin-bottom:var(--sp-3)">נותר ${formatCurrency(remaining, currency)}</p>
        <div style="margin-bottom:var(--sp-3)">
            <input type="number" id="modal-fund-amount" min="1" max="${remaining}" step="10" placeholder="100" style="width:100%;text-align:center;font-size:var(--font-size-xl)" inputmode="decimal" />
        </div>
        <div style="display:flex;gap:var(--sp-2);margin-top:var(--sp-4)">
            <button class="btn btn-primary" style="flex:1" data-action="confirm-fund" data-id="${sanitize(goalId)}">הפקדה</button>
            <button class="btn btn-ghost" data-action="close-modal">ביטול</button>
        </div>
    `;
  showModal(html);
}

export function mount(): void {
  _unsub = storeSubscribe("goals", () => renderGoals());

  onAction("open-add-goal", () => openAddGoalModal());

  onAction("select-goal-icon", (target) => {
    document
      .querySelectorAll("#modal-goal-icons .category-item")
      .forEach((el) => el.classList.remove("selected"));
    target.classList.add("selected");
    const input = document.getElementById(
      "modal-goal-icon",
    ) as HTMLInputElement | null;
    if (input) input.value = target.dataset["icon"] ?? "🎯";
  });

  onAction("save-goal", () => {
    const icon =
      (document.getElementById("modal-goal-icon") as HTMLInputElement)?.value ??
      "🎯";
    const name =
      (
        document.getElementById("modal-goal-name") as HTMLInputElement
      )?.value?.trim() ?? "";
    const target = parseFloat(
      (document.getElementById("modal-goal-target") as HTMLInputElement)
        ?.value ?? "0",
    );
    const deadline =
      (document.getElementById("modal-goal-deadline") as HTMLInputElement)
        ?.value ?? "";

    if (!name) {
      showToast("⚠️ נא להזין שם");
      return;
    }
    if (!isValidAmount(target)) {
      showToast("⚠️ נא להזין סכום");
      return;
    }
    if (!deadline) {
      showToast("⚠️ נא לבחור תאריך");
      return;
    }

    const goal: Goal = {
      id: crypto.randomUUID(),
      name,
      targetAmount: target,
      currentAmount: 0,
      deadline,
      icon,
      status: "active",
    };
    storeSet("goals", [...storeGet("goals"), goal]);
    hideModal();
    showToast("🎯 יעד חדש נוצר!");
  });

  onAction("fund-goal", (target) => {
    const id = target.dataset["id"];
    if (id) openFundModal(id);
  });

  onAction("confirm-fund", (target) => {
    const goalId = target.dataset["id"];
    const amount = parseFloat(
      (document.getElementById("modal-fund-amount") as HTMLInputElement)
        ?.value ?? "0",
    );
    if (!goalId || !isValidAmount(amount)) {
      showToast("⚠️ סכום לא תקין");
      return;
    }

    const goals = storeGet("goals");
    const goal = goals.find((g) => g.id === goalId);
    if (!goal) return;

    const updated = fundGoal(goal, amount);
    storeSet(
      "goals",
      goals.map((g) => (g.id === goalId ? updated : g)),
    );
    hideModal();

    if (updated.status === "completed") {
      showToast("🎉 השגת את היעד! כל הכבוד!");
      // Trigger confetti
      document
        .getElementById("confetti-canvas")
        ?.classList.add("confetti-active");
      setTimeout(
        () =>
          document
            .getElementById("confetti-canvas")
            ?.classList.remove("confetti-active"),
        3000,
      );
    } else {
      showToast(
        `✅ הופקד ${formatCurrency(amount, storeGet("config").currency)}`,
      );
    }
  });

  onAction("toggle-goal-status", (target) => {
    const id = target.dataset["id"];
    if (!id) return;
    const goals = storeGet("goals");
    storeSet(
      "goals",
      goals.map((g) => {
        if (g.id !== id) return g;
        const newStatus: GoalStatus =
          g.status === "active" ? "paused" : "active";
        return { ...g, status: newStatus };
      }),
    );
  });

  onAction("delete-goal", (target) => {
    const id = target.dataset["id"];
    if (!id) return;
    storeSet(
      "goals",
      storeGet("goals").filter((g) => g.id !== id),
    );
    showToast("🗑️ יעד נמחק");
  });

  renderGoals();
}

export function unmount(): void {
  _unsub?.();
  _unsub = null;
  offAction("open-add-goal");
  offAction("select-goal-icon");
  offAction("save-goal");
  offAction("fund-goal");
  offAction("confirm-fund");
  offAction("toggle-goal-status");
  offAction("delete-goal");
}
