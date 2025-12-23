import React, { useState } from "react";

// Komponent: Lar bruker velge fra- og til-dato og laste ned produksjonsdata som CSV
const ExportProductionByDateCsvButton = () => {
  // Tilstand for datovelgere
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Håndterer eksport når knappen trykkes
  const handleExport = () => {
    // Valider at begge datoer er valgt
    if (!fromDate || !toDate) {
      alert("Velg både fra- og til-dato.");
      return;
    }

    // Bygger API-endepunkt med datoene
    const url = `/api/ProductionDb/${fromDate}/${toDate}`;

    // Henter produksjonsdata fra backend
    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Feil ved henting av produksjonsdata.");
        return res.json();
      })
      .then((data) => {
        // Hvis ingen data returneres
        if (!data.length) {
          alert("Ingen produksjon funnet for valgt periode.");
          return;
        }

        // CSV-header
        const header = "Id,ProductId,FactoryId,Quantity,SoldAmount,StoredAmount,ProductionDate";

        // Mapper hver produksjonslinje til CSV-format
        const rows = data.map((p: any) =>
          `${p.id},${p.productId},${p.factoryId},${p.quantity},${p.soldAmount},${p.storedAmount},${p.productionDate}`
        );

        // Slår sammen header + rader til én streng
        const csv = [header, ...rows].join("\n");

        // Lager CSV-Blob for nedlasting
        const blob = new Blob([csv], { type: "text/csv" });

        // Lager nedlastingslenke
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `produksjon_${fromDate}_til_${toDate}.csv`;
        link.click();
        URL.revokeObjectURL(link.href); // Rydder opp URL
      })
      .catch((err) => {
        console.error(err);
        alert("Feil ved eksport.");
      });
  };

  // Brukergrensesnitt
  return (
    <div className="space-y-4">
      {/* Datovelgere */}
      <div className="flex gap-4 flex-wrap">
        <div>
          <label className="block text-sm font-medium">Fra dato</label>
          <input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Til dato</label>
          <input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            className="border px-2 py-1 rounded"
          />
        </div>
      </div>

      {/* Nedlastingsknapp */}
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        onClick={handleExport}
      >
        Last ned produksjon (CSV)
      </button>
    </div>
  );
};

export default ExportProductionByDateCsvButton;
