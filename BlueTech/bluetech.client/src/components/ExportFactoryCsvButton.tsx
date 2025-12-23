import React, { useEffect, useState } from "react";

// Type-definisjon for en fabrikk
type Factory = {
  id: number;
  name: string;
};

// Komponent som lar brukeren velge en fabrikk og laste ned CSV med produksjonsdata
const ExportFactoryCsvButton = () => {
  const [factories, setFactories] = useState<Factory[]>([]); // Liste over fabrikker
  const [selectedFactoryId, setSelectedFactoryId] = useState<number | "">(""); // Valgt fabrikk-ID

  // Henter fabrikklisten én gang når komponenten monteres
  useEffect(() => {
    fetch("/api/FactoryDb/list") // API som returnerer [{ id, name }]
      .then((res) => {
        if (!res.ok) throw new Error("Klarte ikke hente fabrikkdata.");
        return res.json();
      })
      .then(setFactories) // Oppdaterer state med fabrikklisten
      .catch((err) => {
        console.error("Feil:", err);
        alert("Klarte ikke hente fabrikklisten.");
      });
  }, []);

  // Når brukeren trykker "Last ned"
  const handleExport = () => {
    if (selectedFactoryId === "") {
      alert("Velg en fabrikk først.");
      return;
    }

    // Kaller backend for å hente CSV for valgt fabrikk
    fetch(`/api/export/factory-csv?factoryId=${selectedFactoryId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Feil ved eksport.");
        return res.blob(); // Leser CSV som binær Blob
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob); // Lager midlertidig URL til Blob
        const a = document.createElement("a"); // Lager usynlig <a>-tag
        a.href = url;
        a.download = `produksjon_fabrikk_${selectedFactoryId}.csv`; // Navn på nedlastet fil
        a.click(); // Starter nedlasting
        URL.revokeObjectURL(url); // Rydder opp URL etter bruk
      })
      .catch((err) => {
        console.error(err);
        alert("Feil ved eksport.");
      });
  };

  return (
    <div className="flex flex-col items-center w-full max-w-md mx-auto">
      <div className="w-full mb-8">
      {/* Dropdown for å velge fabrikk */}
      <div className="mb-3">
      <label className="block text-sm font-medium">Velg fabrikk</label>
      </div>
      <div className="mb-3">
      <select
        className="border px-3 py-2 rounded w-full"
        value={selectedFactoryId}
        onChange={(e) => setSelectedFactoryId(Number(e.target.value))}
      >
        <option value="">-- Velg fabrikk --</option>
        {factories.map((f) => (
          <option key={f.id} value={f.id}>
            {f.name}
          </option>
        ))}
      </select>
      </div>
      </div>

      {/* Knapp for å eksportere CSV */}
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={handleExport}
      >
        Last ned fabrikkdata (CSV)
      </button>
    </div>
  );
};

export default ExportFactoryCsvButton;
