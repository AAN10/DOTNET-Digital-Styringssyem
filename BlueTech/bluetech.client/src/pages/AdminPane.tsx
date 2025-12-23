import React from "react";
import AddUser from "../components/AddUser";
import ExportProductionByDateCsvButton from "../components/ExportProductionByDateCsvButton";
import ExportFactoryCsvButton from "../components/ExportFactoryCsvButton";
import ExportDummyCsvButton from "../components/ExportDummyCsvButton";
import ExportSalesCsvButton from "../components/ExportSalesCsvButton"; // 👈 Salgseksport lagt til

function AdminPane() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold mb-4">Admin Panel</h1>

      {/* Brukeradministrasjon */}
      <div className="border p-4 rounded shadow bg-white">
        <h2 className="text-xl font-semibold mb-2">Brukeradministrasjon</h2>
        <AddUser />
      </div>

<div className="form-card-wide">
      {/* Eksport produksjon etter dato */}
      <div className="border p-4 rounded shadow bg-white">
        <h2 className="text-xl font-semibold mb-2">Eksport av produksjon etter dato</h2>
        <ExportProductionByDateCsvButton />
      </div>

      {/* Eksport per fabrikk */}
      <div className="border p-4 rounded shadow bg-white">
        <h2 className="text-xl font-semibold mb-2">Eksport per fabrikk</h2>
        <ExportFactoryCsvButton />
      </div>

      {/* Eksport salgsdata */}
      <div className="border p-4 rounded shadow bg-white">
        <h2 className="text-xl font-semibold mb-2">Eksport av salgsdata</h2>
        <ExportSalesCsvButton />
      </div>

      {/* Dummy-data eksport (for testing) */}
      <div className="border p-4 rounded shadow bg-white">
        <h2 className="text-xl font-semibold mb-2">Test: Dummy-data eksport</h2>
        <ExportDummyCsvButton />
      </div>
      </div>
    </div>
    
  );
}

export default AdminPane;
