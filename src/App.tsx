import { useEffect, useMemo, useState } from "react";

const API = "http://localhost:3000";

export default function App() {
  const [data, setData] = useState<any>(null);

  const bids = useMemo(() => {
    if (!data) {
      return [];
    }
    return [...data.bids].sort((a: any, b: any) => b[0] - a[0]).slice(0, 10);
  }, [data]);

  const asks = useMemo(() => {
    if (!data) {
      return [];
    }
    return [...data.asks].sort((a: any, b: any) => a[0] - b[0]).slice(0, 10);
  }, [data]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(`${API}/api/orderbook`);
      const json = await res.json();
      setData(json);
    };

    fetchData();
    const interval = setInterval(fetchData, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!data) return <div>Loading...</div>;

  const bestBidPrice = bids[0]?.[0];
  const bestAskPrice = asks[0]?.[0];

  return (
    <div style={{ display: "flex", gap: "40px", fontFamily: "Arial" }}>
      {/* BIDS */}
      <div style={{ flex: 1 }}>
        <h2>Bids</h2>

        <div style={{ display: "flex", fontWeight: "bold" }}>
          <div style={{ width: 100 }}>Price</div>
          <div style={{ width: 100 }}>Amount</div>
          <div style={{ width: 120 }}>Total</div>
        </div>

        {bids.map(([price, amount]: any) => (
          <div
            key={price}
            style={{
              display: "flex",
              backgroundColor:
                price === bestBidPrice ? "#d4f8d4" : "transparent",
            }}
          >
            <div style={{ width: 100 }}>{price}</div>
            <div style={{ width: 100 }}>{amount}</div>
            <div style={{ width: 120 }}>{(price * amount).toFixed(2)}</div>
          </div>
        ))}
      </div>

      {/* ASKS */}
      <div style={{ flex: 1 }}>
        <h2>Asks</h2>

        <div style={{ display: "flex", fontWeight: "bold" }}>
          <div style={{ width: 100 }}>Price</div>
          <div style={{ width: 100 }}>Amount</div>
          <div style={{ width: 120 }}>Total</div>
        </div>

        {asks.map(([price, amount]: any) => (
          <div
            key={price}
            style={{
              display: "flex",
              backgroundColor:
                price === bestAskPrice ? "#ffd6d6" : "transparent",
            }}
          >
            <div style={{ width: 100 }}>{price}</div>
            <div style={{ width: 100 }}>{amount}</div>
            <div style={{ width: 120 }}>{(price * amount).toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
