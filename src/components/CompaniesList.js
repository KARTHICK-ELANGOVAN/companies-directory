import React, { useMemo, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Pagination,
  Box,
  Link,
} from "@mui/material";
import { useCompanies } from "../context/CompaniesContext";

const PAGE_SIZE = 6;

export default function CompanyList() {
  const {
    companies,
    query,
    locationFilter,
    industryFilter,
    sortBy,
    view,
  } = useCompanies();

  const [page, setPage] = useState(1);

  // filter + sort
  const filtered = useMemo(() => {
    let data = companies.slice();

    if (query && query.trim()) {
      const q = query.trim().toLowerCase();
      data = data.filter((c) => c.name.toLowerCase().includes(q));
    }
    if (locationFilter && locationFilter !== "All") {
      data = data.filter((c) => c.location === locationFilter);
    }
    if (industryFilter && industryFilter !== "All") {
      data = data.filter((c) => c.industry === industryFilter);
    }

    if (sortBy === "name-asc") {
      data.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "name-desc") {
      data.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "employees-asc") {
      data.sort((a, b) => a.employees - b.employees);
    } else if (sortBy === "employees-desc") {
      data.sort((a, b) => b.employees - a.employees);
    }

    return data;
  }, [companies, query, locationFilter, industryFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));

  // reset page to 1 whenever filters change
  React.useEffect(() => setPage(1), [query, locationFilter, industryFilter, sortBy]);

  const paginated = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [filtered, page]);

  return (
    <Box sx={{ mt: 2 }} className="fade-in">
      {filtered.length === 0 ? (
        <Paper sx={{ p: 3 }}>
          <Typography>No companies match your filters.</Typography>
        </Paper>
      ) : (
        <>
          {view === "cards" ? (
            <Grid container spacing={2}>
              {paginated.map((c) => (
                <Grid key={c.id} item xs={12} sm={6} md={4}>
                  <Card variant="outlined" sx={{ height: "100%" }} className="company-card">
                    <CardContent>
                      <Stack spacing={1}>
                        <Typography variant="h6">{c.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {c.industry} • {c.location}
                        </Typography>
                        <Typography variant="body2">
                          Employees: {c.employees}
                        </Typography>
                        <Link href={c.website} target="_blank" rel="noopener">
                          Visit website
                        </Link>
                      </Stack>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          ) : (
            <TableContainer component={Paper}>
              <Table className="custom-table">
                <TableHead>
                  <TableRow>
                    <TableCell>Name</TableCell>
                    <TableCell>Industry</TableCell>
                    <TableCell>Location</TableCell>
                    <TableCell>Employees</TableCell>
                    <TableCell>Website</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {paginated.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell>{c.name}</TableCell>
                      <TableCell>{c.industry}</TableCell>
                      <TableCell>{c.location}</TableCell>
                      <TableCell>{c.employees}</TableCell>
                      <TableCell>
                        <Link href={c.website} target="_blank" rel="noopener">
                          {new URL(c.website).hostname}
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <Stack direction="row" justifyContent="center" sx={{ mt: 2 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, val) => setPage(val)}
              color="primary"
            />
          </Stack>
        </>
      )}
    </Box>
  );
}
