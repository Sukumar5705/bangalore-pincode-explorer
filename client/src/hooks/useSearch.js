import { useState, useCallback } from "react";
import { searchByPincode, searchByArea } from "../services/api";

export function useSearch() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchMode, setSearchMode] = useState("pincode");

  const search = useCallback(async (query) => {
    if (!query || query.trim().length < 2) return;

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      let data;
      if (searchMode === "pincode") {
        data = await searchByPincode(query.trim());
        setResults({ type: "pincode", payload: data.data });
      } else {
        data = await searchByArea(query.trim());
        setResults({ type: "area", payload: data.data, count: data.count });
      }
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.code === "ECONNABORTED" ? "Request timed out. Is the server running?" : "Something went wrong. Please try again.");
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, [searchMode]);

  const reset = useCallback(() => {
    setResults(null);
    setError(null);
  }, []);

  return { results, loading, error, searchMode, setSearchMode, search, reset };
}
