export const PODIUM_RANK_THRESHOLD = 3;

export const PODIUM_CONFIG: Record<
  number,
  {
    bg: string;
    border: string;
    glow: string;
    text: string;
    label: string;
    ring: string;
    badgeVariant: 'warning' | 'info' | 'outline';
  }
> = {
  1: {
    bg: 'bg-gradient-to-b from-amber-500/10 to-amber-500/5 dark:from-amber-400/10 dark:to-transparent',
    border: 'border-amber-400/50 dark:border-amber-400/30',
    glow: 'shadow-amber-400/10',
    text: 'text-amber-500 dark:text-amber-300',
    label: 'Thủ Khoa Toàn Quốc',
    ring: 'ring-amber-400/30',
    badgeVariant: 'warning',
  },
  2: {
    bg: 'bg-gradient-to-b from-slate-400/10 to-slate-400/5 dark:from-slate-400/10 dark:to-transparent',
    border: 'border-slate-300 dark:border-slate-500/30',
    glow: 'shadow-slate-400/5',
    text: 'text-slate-400 dark:text-slate-300',
    label: 'Á Khoa 1',
    ring: 'ring-slate-300/30',
    badgeVariant: 'info',
  },
  3: {
    bg: 'bg-gradient-to-b from-amber-700/10 to-amber-700/5 dark:from-amber-600/10 dark:to-transparent',
    border: 'border-amber-600/40 dark:border-amber-600/30',
    glow: 'shadow-amber-600/5',
    text: 'text-amber-700 dark:text-amber-500',
    label: 'Á Khoa 2',
    ring: 'ring-amber-600/30',
    badgeVariant: 'outline',
  },
};
