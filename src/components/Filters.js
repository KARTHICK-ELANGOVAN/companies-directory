import React, { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Stack,
  IconButton,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SortIcon from "@mui/icons-material/Sort";
import { useCompanies } from "../context/CompaniesContext";
import debounce from "lodash.debounce";

export default function Filters() {
  const {
    query,
    setQuery,
    locations,
    industries,
    locationFilter,
    setLocationFilter,
    industryFilter,
    setIndustryFilter,
    sortBy,
    setSortBy,
    view,
    setView,
  } = useCompanies();

  // debounce the search input to avoid frequent re-renders during typing
  const [localQuery, setLocalQuery] = useState(query);
  const debouncedSetQuery = React.useMemo(
    () => debounce((val) => setQuery(val), 300),
    [setQuery]
  );

  useEffect(() => {
    debouncedSetQuery(localQuery);
    return () => debouncedSetQuery.cancel();
  }, [localQuery, debouncedSetQuery]);

  return (
    <Box component="section" className="filters-wrapper" sx={{ mb: 3 }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={5}>
          <TextField
            className="search-box"
            fullWidth
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search by company name..."
            InputProps={{
              startAdornment: <SearchIcon sx={{ mr: 1 }} />,
            }}
          />
        </Grid>

        <Grid item xs={12} md={2}>
          <FormControl fullWidth>
            <InputLabel>Location</InputLabel>
            <Select
              label="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            >
              {locations.map((loc) => (
                <MenuItem key={loc} value={loc}>
                  {loc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={2}>
          <FormControl fullWidth>
            <InputLabel>Industry</InputLabel>
            <Select
              label="Industry"
              value={industryFilter}
              onChange={(e) => setIndustryFilter(e.target.value)}
            >
              {industries.map((ind) => (
                <MenuItem key={ind} value={ind}>
                  {ind}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} md={3}>
          <Stack direction="row" spacing={1} justifyContent="flex-end">
            <FormControl sx={{ minWidth: 160 }}>
              <InputLabel>Sort</InputLabel>
              <Select value={sortBy} label="Sort" onChange={(e) => setSortBy(e.target.value)}>
                <MenuItem value="name-asc">Name (A → Z)</MenuItem>
                <MenuItem value="name-desc">Name (Z → A)</MenuItem>
                <MenuItem value="employees-asc">Employees (Low → High)</MenuItem>
                <MenuItem value="employees-desc">Employees (High → Low)</MenuItem>
              </Select>
            </FormControl>
            <IconButton
              title="Cards view"
              onClick={() => setView("cards")}
              color={view === "cards" ? "primary" : "default"}
            >
              <SearchIcon />
            </IconButton>
            <IconButton
              title="List view"
              onClick={() => setView("table")}
              color={view === "table" ? "primary" : "default"}
            >
              <SortIcon />
            </IconButton>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
