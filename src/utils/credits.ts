export interface CreditsState {
  remaining: number;
  maxDaily: number;
  lastResetDate: string; // YYYY-MM-DD
  totalUsed: number;
}

const STORAGE_KEY = 'memeai_daily_credits_v1';
const MAX_DAILY_CREDITS = 11;

// Helper to get today's date string YYYY-MM-DD in local time
function getTodayString(): string {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Get current daily credits state. Automatically resets if a new day has started.
 */
export function getCreditsState(): CreditsState {
  const today = getTodayString();

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: CreditsState = JSON.parse(raw);
      // Check if day changed
      if (parsed.lastResetDate !== today) {
        const resetState: CreditsState = {
          remaining: MAX_DAILY_CREDITS,
          maxDaily: MAX_DAILY_CREDITS,
          lastResetDate: today,
          totalUsed: parsed.totalUsed || 0,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(resetState));
        return resetState;
      }
      return {
        remaining: typeof parsed.remaining === 'number' ? parsed.remaining : MAX_DAILY_CREDITS,
        maxDaily: MAX_DAILY_CREDITS,
        lastResetDate: today,
        totalUsed: parsed.totalUsed || 0,
      };
    }
  } catch (e) {
    console.warn('Error reading credits from localStorage:', e);
  }

  // Default initial state for first time user
  const initialState: CreditsState = {
    remaining: MAX_DAILY_CREDITS,
    maxDaily: MAX_DAILY_CREDITS,
    lastResetDate: today,
    totalUsed: 0,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialState));
  } catch (e) {
    // Ignore storage errors
  }

  return initialState;
}

/**
 * Consume 1 AI credit if available. Returns true if successful, false if out of credits.
 */
export function consumeCredit(cost: number = 1): { success: boolean; state: CreditsState } {
  const state = getCreditsState();

  if (state.remaining < cost) {
    return { success: false, state };
  }

  const newState: CreditsState = {
    ...state,
    remaining: state.remaining - cost,
    totalUsed: state.totalUsed + cost,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  } catch (e) {
    console.warn('Failed to persist consumed credit:', e);
  }

  return { success: true, state: newState };
}

/**
 * Grant bonus credits (e.g. after watching a rewarded ad or completing an offer).
 */
export function addBonusCredits(amount: number = 2): CreditsState {
  const state = getCreditsState();
  const newState: CreditsState = {
    ...state,
    remaining: state.remaining + amount,
  };

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newState));
  } catch (e) {
    console.warn('Failed to add bonus credits:', e);
  }

  return newState;
}

/**
 * Calculates time remaining until midnight local time (e.g., "5h 23m").
 */
export function getTimeUntilResetFormatted(): string {
  const now = new Date();
  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const diffMs = tomorrow.getTime() - now.getTime();

  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
}
