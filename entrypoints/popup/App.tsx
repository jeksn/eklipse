import { useState, useEffect } from 'react';
import { featureGroups, type FeatureToggle, type FeatureGroup, type NumericFeatureToggle, type FeatureSubgroup } from '@/utils/storage';
import { Switch } from '@/components/ui/switch';
import './App.css';

type TabKey = 'home' | 'shorts' | 'ai' | 'global' | 'video' | 'settings';

interface Tab {
  key: TabKey;
  label: string;
}

const tabs: Tab[] = [
  { key: 'home', label: 'Home' },
  { key: 'shorts', label: 'Shorts' },
  { key: 'ai', label: 'AI' },
  { key: 'global', label: 'Global' },
  { key: 'video', label: 'Video Page' },
  { key: 'settings', label: 'Settings' },
];

function Toggle({ feature }: { feature: FeatureToggle }) {
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    feature.storageItem.getValue().then((val) => {
      setEnabled(val);
      setLoading(false);
    });
    const unwatch = feature.storageItem.watch((newVal) => {
      setEnabled(newVal);
    });
    return unwatch;
  }, [feature]);

  const toggle = async () => {
    const newVal = !enabled;
    setEnabled(newVal);
    await feature.storageItem.setValue(newVal);
  };

  return (
    <div className="toggle-row">
      <span className="toggle-label">{feature.label}</span>
      <Switch
        checked={enabled}
        onCheckedChange={toggle}
        disabled={loading}
      />
    </div>
  );
}

function NumericSelect({ feature }: { feature: NumericFeatureToggle }) {
  const [value, setValue] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    feature.storageItem.getValue().then((val) => {
      setValue(val);
      setLoading(false);
    });
    const unwatch = feature.storageItem.watch((newVal) => {
      setValue(newVal);
    });
    return unwatch;
  }, [feature]);

  const handleChange = async (newValue: string) => {
    const numValue = parseInt(newValue, 10);
    setValue(numValue);
    await feature.storageItem.setValue(numValue);
  };

  return (
    <div className="toggle-row">
      <span className="toggle-label">{feature.label}</span>
      <select
        className="native-select w-24"
        value={value.toString()}
        disabled={loading}
        onChange={(e) => handleChange(e.target.value)}
      >
        <option value="0">Unlimited</option>
        {feature.options.filter((o) => o > 0).map((opt) => (
          <option key={opt} value={opt.toString()}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function Subgroup({ subgroup }: { subgroup: FeatureSubgroup }) {
  return (
    <div className="subgroup">
      <div className="subgroup-header">{subgroup.label}</div>
      {subgroup.features.map((f) => (
        <Toggle key={f.key} feature={f} />
      ))}
    </div>
  );
}

function FeatureList({ group }: { group: FeatureGroup }) {
  return (
    <div className="toggles">
      {group.features.map((f) => (
        <Toggle key={f.key} feature={f} />
      ))}
      {group.numericFeatures?.map((f) => (
        <NumericSelect key={f.key} feature={f} />
      ))}
      {group.subgroups?.map((sg) => (
        <Subgroup key={sg.label} subgroup={sg} />
      ))}
    </div>
  );
}

function SettingsTab() {
  const [password, setPassword] = useState('');

  return (
    <div className="settings-panel">
      <div className="settings-row">
        <label className="settings-label" htmlFor="password">
          Extension Password (Coming Soon)
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password..."
          className="settings-input"
          disabled
        />
      </div>
      <p className="settings-hint">Password protection feature coming in a future update.</p>
    </div>
  );
}

function detectTabFromUrl(url: string): TabKey {
  try {
    const u = new URL(url);
    if (u.pathname.startsWith('/watch')) return 'video';
    if (u.pathname.startsWith('/shorts/')) return 'shorts';
  } catch {}
  return 'home';
}

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [tabResolved, setTabResolved] = useState(false);

  useEffect(() => {
    browser.tabs.query({ active: true, currentWindow: true }).then((tabs) => {
      const url = tabs[0]?.url ?? '';
      if (url) setActiveTab(detectTabFromUrl(url));
      setTabResolved(true);
    });
  }, []);

  const activeGroup = featureGroups.find((g) => g.key === activeTab);

  return (
    <div className="popup">
      <header className="popup-header">
        <img src="/eklipse.svg" alt="Eklipse" className="popup-icon" />
        <h1>Eklipse</h1>
      </header>

      <div className="tab-selector">
        <select
          className="native-select w-full"
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value as TabKey)}
        >
          {tabs.map((tab) => (
            <option key={tab.key} value={tab.key}>
              {tab.label}
            </option>
          ))}
        </select>
      </div>

      <div className="tab-content">
        {!tabResolved ? null : activeTab === 'settings' ? (
          <SettingsTab />
        ) : activeGroup ? (
          <FeatureList group={activeGroup} />
        ) : null}
      </div>
    </div>
  );
}

export default App;
