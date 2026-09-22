import { LEVEL_THRESHOLDS, LEVEL_TITLES } from "../core/constants.js";
import type {
  Achievement,
  Challenge,
  GamificationState,
} from "../types/gamification.js";
import { today } from "../utils/date.js";

// ─── 30+ pre-defined achievements ───

export const ACHIEVEMENTS_CATALOG: Omit<Achievement, "unlockedAt">[] = [
  {
    id: "first_tx",
    name: "First Step",
    nameHe: "צעד ראשון",
    description: "Add your first transaction",
    descriptionHe: "הוסף את התנועה הראשונה שלך",
    icon: "🚀",
    condition: "tx_count>=1",
  },
  {
    id: "tx_10",
    name: "Regular Tracker",
    nameHe: "מתעד קבוע",
    description: "Record 10 transactions",
    descriptionHe: "תעד 10 תנועות",
    icon: "📝",
    condition: "tx_count>=10",
  },
  {
    id: "tx_50",
    name: "Dedicated",
    nameHe: "מסור",
    description: "Record 50 transactions",
    descriptionHe: "תעד 50 תנועות",
    icon: "🏋️",
    condition: "tx_count>=50",
  },
  {
    id: "tx_100",
    name: "Century",
    nameHe: "מאה",
    description: "Record 100 transactions",
    descriptionHe: "תעד 100 תנועות",
    icon: "💯",
    condition: "tx_count>=100",
  },
  {
    id: "first_budget",
    name: "Budget Planner",
    nameHe: "מתכנן תקציב",
    description: "Create your first budget",
    descriptionHe: "צור את התקציב הראשון שלך",
    icon: "📊",
    condition: "budget_count>=1",
  },
  {
    id: "budget_5",
    name: "Full Control",
    nameHe: "שליטה מלאה",
    description: "Set 5 budget categories",
    descriptionHe: "הגדר 5 קטגוריות תקציב",
    icon: "🎛️",
    condition: "budget_count>=5",
  },
  {
    id: "first_goal",
    name: "Dreamer",
    nameHe: "חולם",
    description: "Create your first savings goal",
    descriptionHe: "צור את יעד החיסכון הראשון שלך",
    icon: "🎯",
    condition: "goal_count>=1",
  },
  {
    id: "goal_complete",
    name: "Goal Crusher",
    nameHe: "שובר יעדים",
    description: "Complete a savings goal",
    descriptionHe: "השלם יעד חיסכון",
    icon: "🏆",
    condition: "goals_completed>=1",
  },
  {
    id: "goal_3_complete",
    name: "Triple Win",
    nameHe: "שלושה ניצחונות",
    description: "Complete 3 goals",
    descriptionHe: "השלם 3 יעדים",
    icon: "3️⃣",
    condition: "goals_completed>=3",
  },
  {
    id: "streak_3",
    name: "Getting Started",
    nameHe: "מתחילים",
    description: "3-day streak",
    descriptionHe: "רצף של 3 ימים",
    icon: "🔥",
    condition: "streak>=3",
  },
  {
    id: "streak_7",
    name: "Week Warrior",
    nameHe: "לוחם שבועי",
    description: "7-day streak",
    descriptionHe: "רצף של 7 ימים",
    icon: "⚡",
    condition: "streak>=7",
  },
  {
    id: "streak_14",
    name: "Two Weeks Strong",
    nameHe: "שבועיים חזק",
    description: "14-day streak",
    descriptionHe: "רצף של 14 ימים",
    icon: "💪",
    condition: "streak>=14",
  },
  {
    id: "streak_30",
    name: "Monthly Master",
    nameHe: "אדון חודשי",
    description: "30-day streak",
    descriptionHe: "רצף של 30 ימים",
    icon: "👑",
    condition: "streak>=30",
  },
  {
    id: "level_5",
    name: "Rising Star",
    nameHe: "כוכב עולה",
    description: "Reach level 5",
    descriptionHe: "הגעה לרמה 5",
    icon: "⭐",
    condition: "level>=5",
  },
  {
    id: "level_10",
    name: "Pro",
    nameHe: "מקצוען",
    description: "Reach level 10",
    descriptionHe: "הגעה לרמה 10",
    icon: "🌟",
    condition: "level>=10",
  },
  {
    id: "level_25",
    name: "Expert",
    nameHe: "מומחה",
    description: "Reach level 25",
    descriptionHe: "הגעה לרמה 25",
    icon: "💎",
    condition: "level>=25",
  },
  {
    id: "under_budget_week",
    name: "Budget Keeper",
    nameHe: "שומר תקציב",
    description: "Stay under budget for a week",
    descriptionHe: "שמור על התקציב למשך שבוע",
    icon: "🛡️",
    condition: "under_budget_week>=1",
  },
  {
    id: "under_budget_month",
    name: "Monthly Saver",
    nameHe: "חוסך חודשי",
    description: "Stay under budget for a month",
    descriptionHe: "שמור על התקציב למשך חודש",
    icon: "🏅",
    condition: "under_budget_month>=1",
  },
  {
    id: "no_spend_day",
    name: "Zero Day",
    nameHe: "יום אפס",
    description: "A day with no expenses",
    descriptionHe: "יום ללא הוצאות",
    icon: "🧘",
    condition: "no_spend_days>=1",
  },
  {
    id: "no_spend_3",
    name: "Minimalist",
    nameHe: "מינימליסט",
    description: "3 no-spend days",
    descriptionHe: "3 ימים ללא הוצאות",
    icon: "🌿",
    condition: "no_spend_days>=3",
  },
  {
    id: "income_first",
    name: "Earner",
    nameHe: "משתכר",
    description: "Record first income",
    descriptionHe: "תעד הכנסה ראשונה",
    icon: "💰",
    condition: "income_count>=1",
  },
  {
    id: "save_1000",
    name: "First Grand",
    nameHe: "האלף הראשון",
    description: "Save ₪1,000 total in goals",
    descriptionHe: "חסוך ₪1,000 ביעדים",
    icon: "💵",
    condition: "total_saved>=1000",
  },
  {
    id: "save_5000",
    name: "Big Saver",
    nameHe: "חוסך גדול",
    description: "Save ₪5,000 total in goals",
    descriptionHe: "חסוך ₪5,000 ביעדים",
    icon: "🏦",
    condition: "total_saved>=5000",
  },
  {
    id: "category_all",
    name: "Explorer",
    nameHe: "חוקר",
    description: "Use all expense categories",
    descriptionHe: "השתמש בכל קטגוריות ההוצאה",
    icon: "🗺️",
    condition: "categories_used>=10",
  },
  {
    id: "first_fund",
    name: "Investor",
    nameHe: "משקיע",
    description: "Fund a goal for the first time",
    descriptionHe: "הפקד ליעד בפעם הראשונה",
    icon: "📈",
    condition: "fund_count>=1",
  },
  {
    id: "tag_user",
    name: "Organized",
    nameHe: "מסודר",
    description: "Use tags on a transaction",
    descriptionHe: "השתמש בתגיות בתנועה",
    icon: "🏷️",
    condition: "tagged_tx>=1",
  },
  {
    id: "dark_mode",
    name: "Night Owl",
    nameHe: "ינשוף לילה",
    description: "Switch to dark theme",
    descriptionHe: "עבור לנושא כהה",
    icon: "🌙",
    condition: "theme_dark>=1",
  },
  {
    id: "amoled_mode",
    name: "True Dark",
    nameHe: "חושך אמיתי",
    description: "Try AMOLED theme",
    descriptionHe: "נסה נושא AMOLED",
    icon: "🖤",
    condition: "theme_amoled>=1",
  },
  {
    id: "english_mode",
    name: "Bilingual",
    nameHe: "דו-לשוני",
    description: "Switch to English",
    descriptionHe: "עבור לאנגלית",
    icon: "🌐",
    condition: "locale_en>=1",
  },
  {
    id: "xp_500",
    name: "XP Collector",
    nameHe: "אספן XP",
    description: "Earn 500 XP",
    descriptionHe: "צבור 500 XP",
    icon: "✨",
    condition: "xp>=500",
  },
  {
    id: "xp_2000",
    name: "XP Master",
    nameHe: "אדון XP",
    description: "Earn 2,000 XP",
    descriptionHe: "צבור 2,000 XP",
    icon: "🎆",
    condition: "xp>=2000",
  },
];

// ─── Weekly challenges ───

export function generateWeeklyChallenge(): Challenge {
  const challenges: Omit<
    Challenge,
    "id" | "startDate" | "endDate" | "completed"
  >[] = [
    {
      title: "No Coffee Week",
      titleHe: "שבוע בלי קפה",
      description: "Skip coffee purchases for a week",
      descriptionHe: "ויתור על קניית קפה למשך שבוע",
      xpReward: 75,
    },
    {
      title: "Track Every Day",
      titleHe: "תיעוד כל יום",
      description: "Log at least one transaction every day this week",
      descriptionHe: "תעד לפחות תנועה אחת כל יום השבוע",
      xpReward: 50,
    },
    {
      title: "Under Budget",
      titleHe: "בתוך התקציב",
      description: "Stay under budget in all categories this week",
      descriptionHe: "שמור על התקציב בכל הקטגוריות השבוע",
      xpReward: 100,
    },
    {
      title: "Save ₪100",
      titleHe: "חסוך ₪100",
      description: "Add ₪100 to a savings goal",
      descriptionHe: "הפקד ₪100 ליעד חיסכון",
      xpReward: 60,
    },
    {
      title: "Zero Spend Day",
      titleHe: "יום אפס הוצאה",
      description: "Have at least one day with no expenses",
      descriptionHe: "יום אחד לפחות ללא הוצאות",
      xpReward: 40,
    },
  ];

  const pick = challenges[Math.floor(Math.random() * challenges.length)]!;
  const now = new Date();
  const start = now.toISOString().slice(0, 10);
  const end = new Date(now.getTime() + 7 * 86_400_000)
    .toISOString()
    .slice(0, 10);

  return {
    ...pick,
    id: `challenge_${start}`,
    startDate: start,
    endDate: end,
    completed: false,
  };
}

// ─── Core XP / level engine ───

/** Add XP and return updated state + newly unlocked achievements */
export function addXP(
  state: GamificationState,
  amount: number,
  context: Record<string, number>,
): { state: GamificationState; unlocked: Achievement[] } {
  const newXP = state.xp + amount;
  const newLevel = calcLevel(newXP);
  const unlocked: Achievement[] = [];

  const updatedAchievements = state.achievements.map((a) => {
    if (a.unlockedAt) return a; // already unlocked
    if (
      checkCondition(a.condition, {
        ...context,
        xp: newXP,
        level: newLevel,
        streak: state.streak,
      })
    ) {
      const unlockedA = { ...a, unlockedAt: today() };
      unlocked.push(unlockedA);
      return unlockedA;
    }
    return a;
  });

  return {
    state: {
      ...state,
      xp: newXP,
      level: newLevel,
      achievements: updatedAchievements,
    },
    unlocked,
  };
}

/** Calculate level from total XP */
export function calcLevel(xp: number): number {
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]!) level = i + 2;
    else break;
  }
  return Math.min(level, LEVEL_THRESHOLDS.length + 1);
}

/** Get level title */
export function levelTitle(level: number): string {
  const idx = Math.min(Math.floor((level - 1) / 5), LEVEL_TITLES.length - 1);
  return LEVEL_TITLES[idx] ?? LEVEL_TITLES[0]!;
}

/** XP needed for next level */
export function xpForNextLevel(level: number): number {
  const idx = level - 1;
  if (idx >= LEVEL_THRESHOLDS.length) return Infinity;
  return LEVEL_THRESHOLDS[idx]!;
}

/** XP progress within current level (0–1) */
export function levelProgress(xp: number, level: number): number {
  const prevThreshold = level >= 2 ? (LEVEL_THRESHOLDS[level - 2] ?? 0) : 0;
  const nextThreshold = xpForNextLevel(level);
  if (nextThreshold === Infinity) return 1;
  const range = nextThreshold - prevThreshold;
  return range > 0 ? Math.min(1, (xp - prevThreshold) / range) : 0;
}

/** Update daily streak */
export function updateStreak(state: GamificationState): GamificationState {
  const todayStr = today();
  if (state.lastActiveDate === todayStr) return state;

  const yesterday = new Date(Date.now() - 86_400_000)
    .toISOString()
    .slice(0, 10);
  const isConsecutive = state.lastActiveDate === yesterday;

  return {
    ...state,
    streak: isConsecutive ? state.streak + 1 : 1,
    lastActiveDate: todayStr,
  };
}

/** Initialize achievements from catalog */
export function initAchievements(): Achievement[] {
  return ACHIEVEMENTS_CATALOG.map((a) => ({ ...a, unlockedAt: null }));
}

// ─── Internal: condition parser ───

function checkCondition(
  condition: string,
  context: Record<string, number>,
): boolean {
  const match = condition.match(/^(\w+)(>=|<=|==|>|<)(\d+)$/);
  if (!match) return false;

  const [, key, op, valStr] = match;
  const actual = context[key!] ?? 0;
  const threshold = parseInt(valStr!, 10);

  switch (op) {
    case ">=":
      return actual >= threshold;
    case "<=":
      return actual <= threshold;
    case "==":
      return actual === threshold;
    case ">":
      return actual > threshold;
    case "<":
      return actual < threshold;
    default:
      return false;
  }
}
