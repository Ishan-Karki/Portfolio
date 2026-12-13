import { useTheme } from '../theme';

export const ThemeToggle = ({ className = '' }) => {
  const { isDark, toggle } = useTheme();
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      className={`theme-btn${className ? ` ${className}` : ''}`}
      onClick={toggle}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
    >
      <iconify-icon icon={isDark ? 'ph:sun-bold' : 'ph:moon-bold'} aria-hidden="true"></iconify-icon>
    </button>
  );
};
