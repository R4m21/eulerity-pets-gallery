import styled from "styled-components";
import type { SortOption, Pet } from "../types";
import { useAppContext } from "../context/Appcontext";

interface Props {
  visiblePets: Pet[];
  allFilteredPets: Pet[];
  isDownloading: boolean;
  onDownload: () => void;
}

/** Rough estimate: assume average pet image ~200 KB */
const AVG_SIZE_KB = 200;

const Toolbar = ({ allFilteredPets, onDownload, isDownloading }: Props) => {
  const {
    searchQuery,
    setSearchQuery,
    sortOption,
    setSortOption,
    selectedCount,
    selectAll,
    clearSelection,
  } = useAppContext();

  const estimatedSizeMB = ((selectedCount * AVG_SIZE_KB) / 1024).toFixed(2);

  return (
    <Wrap>
      <Row>
        <SearchInput
          type="search"
          placeholder="Search by name or description…"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Search pets"
        />
        <Select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value as SortOption)}
          aria-label="Sort order"
        >
          <option value="name-asc">Name A → Z</option>
          <option value="name-desc">Name Z → A</option>
          <option value="date-newest">Newest First</option>
          <option value="date-oldest">Oldest First</option>
        </Select>
        <Btn onClick={() => selectAll(allFilteredPets.map((p) => p.id))}>
          Select All
        </Btn>
        <Btn
          $variant="ghost"
          onClick={clearSelection}
          disabled={selectedCount === 0}
        >
          Clear
        </Btn>
      </Row>

      {selectedCount > 0 && (
        <SelectionBar>
          <SelectionInfo>
            <span>{selectedCount}</span> pet{selectedCount !== 1 ? "s" : ""}{" "}
            selected &nbsp;·&nbsp; ~<span>{estimatedSizeMB} MB</span> estimated
          </SelectionInfo>
          <Btn $variant="primary" onClick={onDownload} disabled={isDownloading}>
            {isDownloading ? "⌛ Downloading..." : "⬇ Download Selected"}
          </Btn>
          <Btn $variant="danger" onClick={clearSelection}>
            ✕ Clear Selection
          </Btn>
        </SelectionBar>
      )}
    </Wrap>
  );
};

export default Toolbar;

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const Row = styled.div`
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
`;

const SearchInput = styled.input`
  flex: 1;
  min-width: 200px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 0.55rem 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.875rem;
  outline: none;
  transition: border-color 0.2s;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
  &:focus {
    border-color: ${({ theme }) => theme.colors.accentDim};
  }
`;

const Select = styled.select`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 0.55rem 1.1rem;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 0.875rem;
  cursor: pointer;
  outline: none;
  &:focus {
    border-color: ${({ theme }) => theme.colors.accentDim};
  }
`;

const Btn = styled.button<{ $variant?: "ghost" | "danger" | "primary" }>`
  padding: 0.55rem 1.1rem;
  border-radius: ${({ theme }) => theme.radii.full};
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  border: 1px solid;
  transition: all 0.2s;
  white-space: nowrap;

  ${({ $variant, theme }) => {
    if ($variant === "primary")
      return `background:${theme.colors.accent};color:${theme.colors.bg};border-color:${theme.colors.accent};
              &:hover{background:${theme.colors.accentDim};border-color:${theme.colors.accentDim};}`;
    if ($variant === "danger")
      return `background:transparent;color:${theme.colors.danger};border-color:${theme.colors.danger};
              &:hover{background:${theme.colors.danger};color:#fff;}`;
    return `background:transparent;color:${theme.colors.textMuted};border-color:${theme.colors.border};
            &:hover{border-color:${theme.colors.text};color:${theme.colors.text};}`;
  }}
`;

const SelectionBar = styled.div`
  background: ${({ theme }) => theme.colors.surfaceHigh};
  border: 1px solid ${({ theme }) => theme.colors.accent}44;
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 0.75rem 1.25rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
`;

const SelectionInfo = styled.span`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.text};
  span {
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 600;
  }
`;
