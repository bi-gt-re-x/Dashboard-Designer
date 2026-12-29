import AppShell from '../../components/layout/AppShell.jsx'
import PageContainer from '../../components/layout/PageContainer.jsx'
import TopBar from '../../components/layout/TopBar.jsx'
import SegmentedControl from '../../components/ui/SegmentedControl.jsx'
import { useSettingsStore } from '../../store/settingsStore.js'

const THEMES = [
  { value: 'dark', label: 'Dark' },
  { value: 'light', label: 'Light' },
  { value: 'system', label: 'System' },
]

const ACCENTS = [
  { value: 'purple', label: 'Purple' },
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'orange', label: 'Orange' },
  { value: 'pink', label: 'Pink' },
]

export default function SettingsPage() {
  const { theme, accent, showGuides, setTheme, setAccent, setShowGuides } = useSettingsStore()

  // TODO: add the other settings as you build what they control: default
  // dashboard, autosave, undo history, grid size, export and import.
  // Their markup is in html/settings.html.
  return (
    <AppShell topBar={<TopBar title="Settings" />}>
      <PageContainer>
        <div className="settings__sections">
          <section className="settings__section">
            <h3>Appearance</h3>
            <p>How Dashboard Studio looks on this device.</p>
            <div className="setting">
              <SettingText name="Theme" hint="System follows your device." />
              <SegmentedControl label="Theme" options={THEMES} value={theme} onChange={setTheme} />
            </div>
            <div className="setting">
              <SettingText name="Accent color" hint="Used for buttons, links and selection." />
              <fieldset>
                <legend className="visually-hidden">Accent color</legend>
                <div className="swatches">
                  {ACCENTS.map(({ value, label }) => (
                    <label
                      key={value}
                      className="swatch"
                      style={{ '--swatch': `var(--${value})` }}
                      title={label}
                    >
                      <input
                        className="visually-hidden"
                        type="radio"
                        name="accent"
                        aria-label={label}
                        checked={accent === value}
                        onChange={() => setAccent(value)}
                      />
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
          </section>

          <section className="settings__section">
            <h3>Editor</h3>
            <p>How the editor behaves while you work.</p>
            <label className="setting">
              <SettingText name="Show grid guides" hint="Draw the columns behind your widgets." />
              <input
                className="switch"
                type="checkbox"
                role="switch"
                checked={showGuides}
                onChange={(event) => setShowGuides(event.target.checked)}
              />
            </label>
          </section>
        </div>
      </PageContainer>
    </AppShell>
  )
}

function SettingText({ name, hint }) {
  return (
    <div>
      <span className="setting__name">{name}</span> <span className="setting__hint">{hint}</span>
    </div>
  )
}
