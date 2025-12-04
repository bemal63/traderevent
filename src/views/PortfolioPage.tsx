import { useMemo, useState } from "react";
import styles from "./PortfolioPage.module.scss";
import { PageTabs } from "../components/PageTabs";

type EntryType = "income" | "expense";

interface BalanceEntry {
  id: number;
  date: string;
  type: EntryType;
  amount: number;
  comment: string;
}

interface BalanceFormState {
  date: string;
  type: EntryType;
  amount: string;
  comment: string;
}

export const PortfolioPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("balance"); // пока один таб
  const [entries, setEntries] = useState<BalanceEntry[]>([]);
  const [form, setForm] = useState<BalanceFormState>({
    date: "",
    type: "income",
    amount: "",
    comment: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.date || !form.amount) {
      return;
    }

    const newEntry: BalanceEntry = {
      id: Date.now(),
      date: form.date,
      type: form.type,
      amount: Number(form.amount),
      comment: form.comment,
    };

    setEntries((prev) => [newEntry, ...prev]);

    setForm({
      date: "",
      type: "income",
      amount: "",
      comment: "",
    });
  };

  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;

    entries.forEach((e) => {
      if (e.type === "income") income += e.amount;
      else expense += e.amount;
    });

    return {
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
    };
  }, [entries]);

  return (
    <>
      <PageTabs
        tabs={[{ id: "balance", label: "Баланс" }]}
        activeId={activeTab}
        onChange={setActiveTab}
      />

      <section className={styles.section}>
        <h2>Общий баланс</h2>

        <div style={{ margin: "16px 0", display: "flex", gap: 24 }}>
          <div>
            <div>Доходы</div>
            <strong>{totalIncome.toLocaleString("ru-RU")} ₽</strong>
          </div>
          <div>
            <div>Расходы</div>
            <strong>{totalExpense.toLocaleString("ru-RU")} ₽</strong>
          </div>
          <div>
            <div>Баланс</div>
            <strong>{balance.toLocaleString("ru-RU")} ₽</strong>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleAddEntry}>
          <div className={styles.formRow}>
            <label>
              Дата
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleFormChange}
              />
            </label>

            <label>
              Тип
              <select name="type" value={form.type} onChange={handleFormChange}>
                <option value="income">Доход</option>
                <option value="expense">Расход</option>
              </select>
            </label>

            <label>
              Сумма
              <input
                type="number"
                name="amount"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={handleFormChange}
              />
            </label>
          </div>

          <div className={styles.formRow}>
            <label style={{ flex: 1 }}>
              Комментарий
              <input
                type="text"
                name="comment"
                placeholder="Зарплата / аренда / пополнение брокерского счёта..."
                value={form.comment}
                onChange={handleFormChange}
              />
            </label>

            <button type="submit" className={styles.primaryButton}>
              Добавить запись
            </button>
          </div>
        </form>

        <div className={styles.tradesList}>
          {entries.length === 0 ? (
            <p>Пока нет записей. Добавь доход или расход 👇</p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} className={styles.tradeCard}>
                <div className={styles.tradeHeader}>
                  <span>{entry.date}</span>
                  <span
                    className={
                      entry.type === "income"
                        ? styles.tradeTypeBuy
                        : styles.tradeTypeSell
                    }
                  >
                    {entry.type === "income" ? "Доход" : "Расход"}
                  </span>
                </div>
                <div className={styles.tradeBody}>
                  <span>{entry.comment || "Без комментария"}</span>
                  <span>{entry.amount.toLocaleString("ru-RU")} ₽</span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
};
