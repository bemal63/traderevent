import styles from "./Sidebar.module.scss";
import type { Page } from "../types";

interface SidebarProps {
  activePage: Page;
  onChangePage: (page: Page) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onChangePage,
}) => {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>Trader Event</div>

      <button
        className={
          activePage === "trades"
            ? styles.sidebarItemActive
            : styles.sidebarItem
        }
        onClick={() => onChangePage("trades")}
      >
        Trade&apos;s
      </button>

      <button
        className={
          activePage === "portfolio"
            ? styles.sidebarItemActive
            : styles.sidebarItem
        }
        onClick={() => onChangePage("portfolio")}
      >
        Портфель
      </button>
    </aside>
  );
};
