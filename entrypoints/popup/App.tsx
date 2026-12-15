import { useEffect, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  featureGroups,
  type FeatureGroup,
  type FeatureSubgroup,
  type FeatureToggle,
  type NumericFeatureToggle,
} from '@/utils/storage';
import { Switch } from '@/components/ui/switch';
import './App.css';

type TabKey = 'home' | 'shorts' | 'video' | 'ai' | 'global';

interface Tab {
  key: TabKey;
  label: string;
  icon: ReactNode;
}

const iconProps = {
  viewBox: '0 0 20 20',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className: 'tab-icon',
  'aria-hidden': true,
};

const tabs: Tab[] = [
  {
    key: 'home',
    label: 'Home',
    icon: (
      <svg {...iconProps}>
        <path d="M3.5 9.5 10 4l6.5 5.5" />
        <path d="M5 8.5V16h3.5v-4h3v4H15V8.5" />
      </svg>
    ),
  },
  {
    key: 'shorts',
    label: 'Shorts',
    icon: (
      <svg {...iconProps}>
        <rect x="6.5" y="2.5" width="7" height="15" rx="2" />
        <path d="m9 7.5 3.5 2.5L9 12.5v-5Z" />
      </svg>
    ),
  },
  {
    key: 'video',
    label: 'Watch',
    icon: (
      <svg {...iconProps}>
        <rect x="2.5" y="4" width="15" height="12" rx="3" />
        <path d="m8.5 7.5 4.5 2.5-4.5 2.5v-5Z" />
      </svg>
    ),
  },
  {
    key: 'ai',
    label: 'AI',
    icon: (
      <svg {...iconProps}>
        <path d="M10 2.5l1.6 4.4 4.4 1.6-4.4 1.6L10 14.5l-1.6-4.4L4 8.5l4.4-1.6L10 2.5Z" />
        <path d="m15.2 12.8.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
      </svg>
    ),
  },
  {
    key: 'global',
    label: 'General',
    icon: (
      <svg {...iconProps}>
        <path d="M3 6h7M14.5 6H17M3 10h2.5M8.5 10H17M3 14h10M16.5 14H17" />
        <circle cx="12.5" cy="6" r="1.5" />
        <circle cx="7" cy="10" r="1.5" />
        <circle cx="14.5" cy="14" r="1.5" />
      </svg>
    ),
  },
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
    if (loading) return;
    const newVal = !enabled;
    setEnabled(newVal);
    await feature.storageItem.setValue(newVal);
  };

  return (
    <div
      className="toggle-row"
      onClick={(event) => {
        if ((event.target as HTMLElement).closest('button')) return;
        void toggle();
      }}
    >
      <div className="toggle-info">
        <span className="toggle-label">{feature.label}</span>
        {feature.description && <span className="toggle-description">{feature.description}</span>}
      </div>
      <Switch
        checked={enabled}
        onCheckedChange={() => void toggle()}
        disabled={loading}
        aria-label={feature.label}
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
      <div className="toggle-info">
        <span className="toggle-label">{feature.label}</span>
        {feature.description && <span className="toggle-description">{feature.description}</span>}
      </div>
      <select
        className="native-select"
        value={value.toString()}
        disabled={loading}
        aria-label={feature.label}
        onChange={(e) => handleChange(e.target.value)}
      >
        <option value="0">Unlimited</option>
        {feature.options.filter((o) => o > 0).map((opt) => (
          <option key={opt} value={opt.toString()}>
            {opt} items
          </option>
        ))}
      </select>
    </div>
  );
}

function Subgroup({ subgroup }: { subgroup: FeatureSubgroup }) {
  return (
    <section className="subgroup">
      <h2 className="subgroup-header">{subgroup.label}</h2>
      <div className="feature-card">
        {subgroup.features.map((f) => (
          <Toggle key={f.key} feature={f} />
        ))}
      </div>
    </section>
  );
}

function FeatureList({ group }: { group: FeatureGroup }) {
  const hasFlatFeatures = group.features.length > 0 || (group.numericFeatures?.length ?? 0) > 0;

  return (
    <div className="feature-list">
      {hasFlatFeatures && (
        <div className="feature-card">
          {group.features.map((f) => (
            <Toggle key={f.key} feature={f} />
          ))}
          {group.numericFeatures?.map((f) => (
            <NumericSelect key={f.key} feature={f} />
          ))}
        </div>
      )}
      {group.subgroups?.map((sg) => (
        <Subgroup key={sg.label} subgroup={sg} />
      ))}
    </div>
  );
}

function detectTabFromUrl(url: string): TabKey {
  try {
    const u = new URL(url);
    if (u.pathname.startsWith('/watch')) return 'video';
    if (u.pathname.startsWith('/shorts/')) return 'shorts';
    if (u.pathname.startsWith('/feed/subscriptions')) return 'global';
    if (/^\/(@[^/]+|channel\/[^/]+|c\/[^/]+|user\/[^/]+)/.test(u.pathname)) return 'global';
  } catch {}
  return 'home';
}

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [tabResolved, setTabResolved] = useState(false);

  useEffect(() => {
    browser.tabs.query({ active: true, currentWindow: true }).then((activeTabs) => {
      const url = activeTabs[0]?.url ?? '';
      if (url) setActiveTab(detectTabFromUrl(url));
      setTabResolved(true);
    });
  }, []);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = tabs.findIndex((tab) => tab.key === activeTab);
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveTab(nextTab.key);
    document.getElementById(`tab-${nextTab.key}`)?.focus();
  };

  const activeGroup = featureGroups.find((g) => g.key === activeTab);

  return (
    <div className="popup">
      <header className="popup-header">
        <img src="/eklipse.svg" alt="" className="popup-icon" />
        <div className="popup-header-copy">
          <h1>Eklipse</h1>
          <span className="popup-subtitle">YouTube, minus the noise</span>
        </div>
      </header>

      <div className="tab-bar" role="tablist" aria-label="Settings sections" onKeyDown={handleTabKeyDown}>
        {tabs.map((tab) => (
          <button
            key={tab.key}
            id={`tab-${tab.key}`}
            type="button"
            role="tab"
            className="tab-button"
            aria-selected={activeTab === tab.key}
            aria-controls="settings-panel"
            tabIndex={activeTab === tab.key ? 0 : -1}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      <div id="settings-panel" className="tab-content" role="tabpanel" aria-labelledby={`tab-${activeTab}`}>
        {!tabResolved ? null : activeGroup ? <FeatureList group={activeGroup} /> : null}
      </div>
    </div>
  );
}

export default App;
