import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

type MapFilterContextValue = {
  activeFilters: Set<string>;
  toggleFilter: (id: string) => void;
  clearFilters: () => void;
  isFilterActive: (id: string) => boolean;
};

const MapFilterContext = createContext<MapFilterContextValue | null>(null);

export const MapFilterProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activeFilters, setActiveFilters] = useState<Set<string>>(new Set());

  const toggleFilter = useCallback((id: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const clearFilters = useCallback(() => {
    setActiveFilters(new Set());
  }, []);

  const isFilterActive = useCallback(
    (id: string) => activeFilters.has(id),
    [activeFilters],
  );

  const value = useMemo<MapFilterContextValue>(
    () => ({ activeFilters, toggleFilter, clearFilters, isFilterActive }),
    [activeFilters, toggleFilter, clearFilters, isFilterActive],
  );

  return (
    <MapFilterContext.Provider value={value}>
      {children}
    </MapFilterContext.Provider>
  );
};

export const useMapFilters = (): MapFilterContextValue => {
  const ctx = useContext(MapFilterContext);
  if (!ctx) {
    throw new Error(
      "useMapFilters deve ser usado dentro de <MapFilterProvider>",
    );
  }
  return ctx;
};
