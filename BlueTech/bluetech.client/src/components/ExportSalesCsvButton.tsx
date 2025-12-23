import React from "react";

const ExportSalesCsvButton = () => {
  const handleExport = async () => {
    try {
      // Fetch salgsdata og tving bypass av cache
      const res = await fetch("/api/sales/export", {
        cache: "no-store"
      });

      if (!res.ok) throw new Error("Klarte ikke hente salgsdata.");
      const data = await res.json();

      if (!data || !data.length) {
        alert("Ingen salgsdata funnet.");
        return;
      }

      // Lag CSV-header
      const header = "SaleId,ProductId,ProductName,Quantity,PricePerUnit,TotalPrice,SaleDate";

      // Lag CSV-rader fra SalesDto
      const rows = data.map((s: any) =>
        `${s.saleId},${s.productId},"${s.productName}",${s.quantity},${s.pricePerUnit},${s.totalPrice},${new Date(s.saleDate).toLocaleDateString("no-NO")}`
      );

      // Sett sammen CSV
      const csv = [header, ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);

      // Trigger nedlasting
      const a = document.createElement("a");
      a.href = url;
      a.download = `sales_export_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Feil ved eksport:", err);
      alert("Feil ved eksport av salgsdata.");
    }
  };

  return (
    <button
      onClick={handleExport}
      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
    >
      Last ned salg (CSV)
    </button>
  );
};

export default ExportSalesCsvButton;
