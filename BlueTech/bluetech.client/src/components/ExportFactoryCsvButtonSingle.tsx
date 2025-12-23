import React, { useState } from "react";
import {
  Button,
  Stack,
  Typography,
  Paper,
  TextField,
  CircularProgress
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";

// Props-type: Krever fabrikkens ID
type Props = {
  factoryId: number;
};

// Komponent: Viser eksport-knapp med datointervall for én fabrikk
const ExportFactoryCsvButtonSingle = ({ factoryId }: Props) => {
  // Dato-verdier (input fra bruker)
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Brukes for å vise en spinner under lasting
  const [loading, setLoading] = useState(false);

  // Håndterer eksportknappen
  const handleExport = () => {
    // Sørg for at begge datoer er valgt
    if (!fromDate || !toDate) {
      alert("Velg både fra- og til-dato.");
      return;
    }

    setLoading(true); // Aktiver spinner

    // Her simuleres en forsinkelse (eks. API-kall)
    setTimeout(() => {
      // Eksempeldata: CSV-headere og rader
      const header = "ProduktID,Antall,Produksjonsdato";
      const rows = [
        `101,200,${fromDate}`,
        `102,150,${toDate}`
      ];

      // Slå sammen CSV-data og konverter til Blob
      const csv = [header, ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv" });

      // Lag en midlertidig URL og last ned filen
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `produksjon_factory_${factoryId}_${fromDate}_${toDate}.csv`;
      a.click();
      URL.revokeObjectURL(url); // Rydder opp

      setLoading(false); // Skru av spinner
    }, 1000); // Simulert 1s delay
  };

  return (
    // Visuell boks rundt komponenten
    <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
      <Stack spacing={2}>
        {/* Tittel og beskrivelse */}
        <Typography variant="h6" fontWeight="bold">
          Eksport av fabrikkdata
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Velg periode og last ned CSV for fabrikk #{factoryId}
        </Typography>

        {/* Datovelgere */}
        <Stack spacing={1} direction="row" useFlexGap flexWrap="wrap">
          <TextField
            type="date"
            size="small"
            label="Fra"
            InputLabelProps={{ shrink: true }}
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
          <TextField
            type="date"
            size="small"
            label="Til"
            InputLabelProps={{ shrink: true }}
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </Stack>

        {/* Nedlastingsknapp med ikon og spinner */}
        <Button
          variant="contained"
          color="primary"
          onClick={handleExport}
          disabled={loading}
          startIcon={<DownloadIcon />}
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Last ned CSV"
          )}
        </Button>
      </Stack>
    </Paper>
  );
};

export default ExportFactoryCsvButtonSingle;
