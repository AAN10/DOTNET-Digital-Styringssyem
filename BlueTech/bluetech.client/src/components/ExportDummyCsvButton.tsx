import React from "react";

const ExportDummyCsvButton = () => {
  // Funksjon som genererer og laster ned CSV når knappen klikkes
  const handleDownload = () => {
    // Definer CSV-header (kolonnenavn)
    const header = "Navn,Alder,Land";

    // Dummy-data som rader i CSV-filen
    const rows = [
      "Ola Nordmann,30,Norge",
      "Kari Nordmann,28,Norge",
      "John Doe,35,USA"
    ];

    // Slår sammen header og rader til en enkelt CSV-streng
    const csv = [header, ...rows].join("\n");

    // Lager en Blob (fil-lignende objekt) med CSV-innholdet
    const blob = new Blob([csv], { type: "text/csv" });

    // Oppretter en midlertidig URL til Blob-en
    const url = URL.createObjectURL(blob);

    // Lager et usynlig lenkeelement og klikker det for å starte nedlasting
    const a = document.createElement("a");
    a.href = url;
    a.download = "dummy_data.csv"; // Navnet på filen som lastes ned
    a.click();

    // Rydder opp den midlertidige URL-en
    URL.revokeObjectURL(url);
  };

  // Knapp som brukeren trykker på for å laste ned CSV
  return (
    <button
      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      onClick={handleDownload}
    >
      Last ned dummy-data (CSV)
    </button>
  );
};

export default ExportDummyCsvButton;
