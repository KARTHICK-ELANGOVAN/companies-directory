import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CompaniesContext = createContext();

export const useCompanies = () => useContext(CompaniesContext);

export const CompaniesProvider = ({ children }) => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // filters & UI state
  const [query, setQuery] = useState(""); // search text
  const [locationFilter, setLocationFilter] = useState("All");
  const [industryFilter, setIndustryFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name-asc"); // name-asc, name-desc, employees-asc, employees-desc
  const [view, setView] = useState("cards"); // or "table"

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get("/companies.json");
        setCompanies(res.data);
      } catch (err) {
        setError("Failed to load companies");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // derive unique locations & industries for filter dropdowns
  const locations = React.useMemo(() => {
    const s = new Set(companies.map((c) => c.location));
    return ["All", ...Array.from(s).sort()];
  }, [companies]);

  const industries = React.useMemo(() => {
    const s = new Set(companies.map((c) => c.industry));
    return ["All", ...Array.from(s).sort()];
  }, [companies]);

  const value = {
    companies,
    loading,
    error,
    query,
    setQuery,
    locationFilter,
    setLocationFilter,
    industryFilter,
    setIndustryFilter,
    sortBy,
    setSortBy,
    view,
    setView,
    locations,
    industries,
  };

  return (
    <CompaniesContext.Provider value={value}>
      {children}
    </CompaniesContext.Provider>
  );
};
