import { useState, useEffect } from 'react';

const API_BASE = 'http://localhost:5000'; // use the SAME base URL that useSalesData uses

export function useYTD() {
  const [ytd, setYtd] = useState(null);

  useEffect(() => {
    const load = () =>
      fetch(`${API_BASE}/api/ytd`)
        .then(r => r.json())
        .then(d => setYtd(d.ytdSales ?? null))
        .catch(() => {});
    load();
    const id = setInterval(load, 10 * 60 * 1000); // refresh every 10 min
    return () => clearInterval(id);
  }, []);

  return ytd;
}