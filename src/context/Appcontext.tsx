import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import type { SortOption } from "../types";

interface AppState {
  selected: Set<string>;
  searchQuery: string;
  sortOption: SortOption;
  toggleSelect: (id: string) => void;
  selectAll: (ids: string[]) => void;
  clearSelection: () => void;
  setSearchQuery: (q: string) => void;
  setSortOption: (s: SortOption) => void;
  isSelected: (id: string) => boolean;
  selectedCount: number;
}

const AppContext = createContext<AppState | null>(null);

const AppProvider = ({ children }: { children: ReactNode }) => {
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortOption, setSortOption] = useState<SortOption>("name-asc");

  const toggleSelect = useCallback((id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const selectAll = useCallback((ids: string[]) => {
    setSelected(new Set(ids));
  }, []);

  const clearSelection = useCallback(() => setSelected(new Set()), []);

  const isSelected = useCallback((id: string) => selected.has(id), [selected]);

  return (
    <AppContext.Provider
      value={{
        selected,
        searchQuery,
        sortOption,
        toggleSelect,
        selectAll,
        clearSelection,
        setSearchQuery,
        setSortOption,
        isSelected,
        selectedCount: selected.size,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export default AppProvider;

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}
