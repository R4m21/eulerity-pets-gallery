import styled from "styled-components";
import { usePets } from "../hooks/usePets";
import { useAppContext } from "../context/Appcontext";
import PetCard from "../components/PetCard";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Pet } from "../types";
import Pagination from "../components/Pagination";
import Toolbar from "../components/Toolbar";
import { downloadImage } from "../utils/download";

const PAGE_SIZE = 8;

const sortPets = (pets: Pet[], sort: string): Pet[] => {
  return [...pets].sort((a, b) => {
    switch (sort) {
      case "name-asc":
        return a.title.localeCompare(b.title);
      case "name-desc":
        return b.title.localeCompare(a.title);
      case "date-newest":
        return new Date(b.created).getTime() - new Date(a.created).getTime();
      case "date-oldest":
        return new Date(a.created).getTime() - new Date(b.created).getTime();
      default:
        return 0;
    }
  });
};

const GalleryPage = () => {
  const { pets, loading, error, isEmpty } = usePets();
  const { searchQuery, sortOption, selected } = useAppContext();
  const [currentPage, setCurrentPage] = useState(1);
  const [isDownloading, setIsDownloading] = useState(false);

  // Filter by search query
  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return pets.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    );
  }, [pets, searchQuery]);

  // Sort the filtered list
  const sorted = useMemo(
    () => sortPets(filtered, sortOption),
    [filtered, sortOption],
  );

  // Paginate
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const paginated = useMemo(
    () => sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE),
    [sorted, currentPage],
  );

  // Reset to page 1 when filter/sort changes
  useEffect(() => setCurrentPage(1), [searchQuery, sortOption]);

  /** Trigger download for each selected pet's image */
  const handleDownload = useCallback(() => {
    const selectedPets = pets.filter((p) => selected.has(p.id));
    try {
      selectedPets.forEach(async (pet) => {
        await downloadImage(pet.url, pet.title);
      });
    } finally {
      setIsDownloading(false);
    }
  }, [pets, selected]);

  return (
    <PageWrap>
      <Header>
        <Title>
          Meet the <span>Pets</span>
          <Subtitle>
            {pets.length > 0
              ? `${pets.length} adorable animals · select some to download`
              : "Loading your furry friends…"}
          </Subtitle>
        </Title>
      </Header>

      <Toolbar
        visiblePets={paginated}
        allFilteredPets={sorted}
        isDownloading={isDownloading}
        onDownload={handleDownload}
      />

      {loading && <Spinner>🐾</Spinner>}
      {error && <ErrorMsg>Oops! {error}</ErrorMsg>}
      {isEmpty && <EmptyMsg>No pets found.</EmptyMsg>}

      {!loading && !error && sorted.length > 0 && (
        <>
          {paginated.length === 0 ? (
            <EmptyMsg>No results for "{searchQuery}".</EmptyMsg>
          ) : (
            <Grid>
              {paginated.map((pet) => (
                <PetCard key={pet.id} pet={pet} />
              ))}
            </Grid>
          )}
          <Pagination
            current={currentPage}
            total={totalPages}
            onChange={setCurrentPage}
          />
        </>
      )}
    </PageWrap>
  );
};

export default GalleryPage;

const PageWrap = styled.main`
  max-width: 1280px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem 4rem;
`;

const Header = styled.div`
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.8rem, 4vw, 3rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  letter-spacing: -0.02em;

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Subtitle = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 0.5rem;
  font-size: 0.9rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;

  @media (min-width: 600px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 1024px) {
    grid-template-columns: repeat(4, 1fr);
  }
`;

const EmptyMsg = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1rem;
`;

const Spinner = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  color: ${({ theme }) => theme.colors.accent};
  font-size: 1.5rem;
  animation: pulse 1.2s infinite ease-in-out;
  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.3;
    }
  }
`;

const ErrorMsg = styled.div`
  text-align: center;
  padding: 4rem 1rem;
  color: ${({ theme }) => theme.colors.danger};
`;
