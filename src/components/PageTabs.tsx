import styles from "./PageTabs.module.scss";

export interface TabItem {
  id: string;
  label: string;
}

interface PageTabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}

export const PageTabs: React.FC<PageTabsProps> = ({
  tabs,
  activeId,
  onChange,
}) => {
  return (
    <header className={styles.tabs}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={activeId === tab.id ? styles.tabActive : styles.tab}
          onClick={() => onChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </header>
  );
};
