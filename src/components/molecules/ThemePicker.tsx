import { THEMES, type ThemeId } from '../../constants/themes';

export function ThemePicker({ theme, choose }: { theme: ThemeId; choose: (theme: ThemeId) => void }) {
  return (
    <div className="theme-picker" role="group" aria-label="Chat theme">
      {THEMES.map(({ id, name, icon: Icon }) => (
        <button key={id} type="button" aria-pressed={theme === id} onClick={() => choose(id)}>
          <Icon size={15} aria-hidden="true" />{name}
        </button>
      ))}
    </div>
  );
}
