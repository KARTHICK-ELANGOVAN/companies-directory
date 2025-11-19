import React, { useMemo, useState } from "react";
import { useCompanies } from "./context/CompaniesContext";
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Stack,
  IconButton,
  ToggleButton,
  ToggleButtonGroup,
  Select,
  MenuItem,
} from "@mui/material";
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewListIcon from "@mui/icons-material/ViewList";
import Filters from "./components/Filters";
import CompanyList from "./components/CompaniesList";

export default function App() {
  const { loading, error } = useCompanies();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Companies Directory
        </Typography>
        <Typography variant="body2" color="text.secondary">
          A dynamic companies list built in React with real-time search and filter options.
        </Typography>
      </Paper>

      <Filters />

      {loading && (
        <Paper sx={{ p: 3, mt: 2 }}>
          <Typography>Loading companies…</Typography>
        </Paper>
      )}
      {error && (
        <Paper sx={{ p: 3, mt: 2 }}>
          <Typography color="error">{error}</Typography>
        </Paper>
      )}
      {!loading && !error && <CompanyList />}
    </Container>
  );
}
