import { useState } from "react";
import styles from "./App.module.scss";
import type { Page } from "./types";
import { Sidebar } from "./components/Sidebar";
import { TradesPage } from "./views/TradesPage";
import { PortfolioPage } from "./views/PortfolioPage";

export function App() {
  const [activePage, setActivePage] = useState<Page>("trades");

  return (
    <div className={styles.app}>
      <Sidebar activePage={activePage} onChangePage={setActivePage} />

      <main className={styles.main}>
        {activePage === "trades" ? <TradesPage /> : <PortfolioPage />}
      </main>
    </div>
  );
}
