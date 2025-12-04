import { useState } from "react";
import styles from "./TradesPage.module.scss";
import { PageTabs } from "../components/PageTabs";

type TradeType = "buy" | "sell";

interface Trade {
  id: number;
  date: string;
  asset: string;
  type: TradeType;
  quantity: number;
  price: number;
}

interface TradeFormState {
  date: string;
  asset: string;
  type: TradeType;
  quantity: string;
  price: string;
}

export const TradesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("deals"); // пока один таб
  const [trades, setTrades] = useState<Trade[]>([]);
  const [form, setForm] = useState<TradeFormState>({
    date: "",
    asset: "",
    type: "buy",
    quantity: "",
    price: "",
  });

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddTrade = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.date || !form.asset || !form.quantity || !form.price) {
      return;
    }

    const newTrade: Trade = {
      id: Date.now(),
      date: form.date,
      asset: form.asset,
      type: form.type,
      quantity: Number(form.quantity),
      price: Number(form.price),
    };

    setTrades((prev) => [newTrade, ...prev]);

    setForm({
      date: "",
      asset: "",
      type: "buy",
      quantity: "",
      price: "",
    });
  };

  return (
    <>
      <PageTabs
        tabs={[{ id: "deals", label: "Сделки" }]}
        activeId={activeTab}
        onChange={setActiveTab}
      />

      {/* пока только один таб, поэтому без switch-case */}
      <section className={styles.section}>
        <h2>Дневник сделок</h2>

        <form className={styles.form} onSubmit={handleAddTrade}>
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
              Актив
              <input
                type="text"
                name="asset"
                placeholder="BTCUSDT"
                value={form.asset}
                onChange={handleFormChange}
              />
            </label>

            <label>
              Тип
              <select name="type" value={form.type} onChange={handleFormChange}>
                <option value="buy">Покупка</option>
                <option value="sell">Продажа</option>
              </select>
            </label>
          </div>

          <div className={styles.formRow}>
            <label>
              Кол-во
              <input
                type="number"
                name="quantity"
                min="0"
                step="0.0001"
                value={form.quantity}
                onChange={handleFormChange}
              />
            </label>

            <label>
              Цена
              <input
                type="number"
                name="price"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleFormChange}
              />
            </label>

            <button type="submit" className={styles.primaryButton}>
              Добавить сделку
            </button>
          </div>
        </form>

        <div className={styles.tradesList}>
          {trades.length === 0 ? (
            <p>Пока нет сделок. Добавь первую 👇</p>
          ) : (
            trades.map((trade) => (
              <div key={trade.id} className={styles.tradeCard}>
                <div className={styles.tradeHeader}>
                  <span className={styles.tradeAsset}>{trade.asset}</span>
                  <span
                    className={
                      trade.type === "buy"
                        ? styles.tradeTypeBuy
                        : styles.tradeTypeSell
                    }
                  >
                    {trade.type === "buy" ? "Покупка" : "Продажа"}
                  </span>
                </div>

                <div className={styles.tradeBody}>
                  <span>{trade.date}</span>
                  <span>
                    {trade.quantity} @ {trade.price}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  );
};
