import { useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { usePets } from "../hooks/usePets";
import { useAppContext } from "../context/Appcontext";
import { useState } from "react";
import { downloadImage } from "../utils/download";

const PetDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pets, loading } = usePets();
  const { isSelected, toggleSelect } = useAppContext();
  const [isDownloading, setIsDownloading] = useState(false);

  const pet = pets.find((p) => p.id === id);

  if (loading)
    return (
      <Wrap>
        <p
          style={{ color: "#8a8278", textAlign: "center", paddingTop: "4rem" }}
        >
          Loading…
        </p>
      </Wrap>
    );
  if (!pet)
    return (
      <Wrap>
        <NotFound>🐾 Pet not found.</NotFound>
      </Wrap>
    );

  const selected = isSelected(pet.id);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadImage(pet.url, pet.title);
    } finally {
      setIsDownloading(false);
    }
  };

  const dateStr = new Date(pet.created).toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Wrap>
      <BackBtn onClick={() => navigate(-1)}>← Back to Gallery</BackBtn>

      <Hero>
        <HeroImg src={pet.url} alt={pet.title} />
      </Hero>

      <Name>{pet.title}</Name>
      <Desc>{pet.description}</Desc>

      <Meta>
        <MetaItem>
          <label>Added</label>
          <span>{dateStr}</span>
        </MetaItem>
        <MetaItem>
          <label>ID</label>
          <span>{pet.id}</span>
        </MetaItem>
      </Meta>

      <Actions>
        <Btn $primary onClick={handleDownload} disabled={isDownloading}>
          {isDownloading ? "⌛ Downloading..." : "⬇ Download Image"}
        </Btn>
        <Btn onClick={() => toggleSelect(pet.id)}>
          {selected ? "✓ Selected" : "+ Add to Selection"}
        </Btn>
      </Actions>
    </Wrap>
  );
};

export default PetDetailPage;

const Wrap = styled.main`
  max-width: 860px;
  margin: 0 auto;
  padding: 3rem 1.5rem 5rem;
`;

const BackBtn = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textMuted};
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 0.4rem 1rem;
  font-size: 0.8rem;
  cursor: pointer;
  margin-bottom: 2.5rem;
  transition: all 0.2s;
  &:hover {
    border-color: ${({ theme }) => theme.colors.text};
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Hero = styled.div`
  border-radius: ${({ theme }) => theme.radii.lg};
  overflow: hidden;
  margin-bottom: 2.5rem;
  box-shadow: ${({ theme }) => theme.shadow.card};
`;

const HeroImg = styled.img`
  width: 100%;
  max-height: 500px;
  object-fit: cover;
`;

const Name = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
`;

const Desc = styled.p`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.7;
  margin-bottom: 1.5rem;
  max-width: 600px;
`;

const Meta = styled.div`
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
`;

const MetaItem = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 0.5rem 1rem;
  font-size: 0.8rem;

  label {
    color: ${({ theme }) => theme.colors.textMuted};
    display: block;
    margin-bottom: 2px;
  }
  span {
    color: ${({ theme }) => theme.colors.text};
    font-weight: 500;
    font-family: ${({ theme }) => theme.fonts.mono};
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const Btn = styled.button<{ $primary?: boolean }>`
  padding: 0.7rem 1.5rem;
  border-radius: ${({ theme }) => theme.radii.full};
  border: 1.5px solid;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s;

  ${({ $primary, theme }) =>
    $primary
      ? `background:${theme.colors.accent};border-color:${theme.colors.accent};color:${theme.colors.bg};
         &:hover{background:${theme.colors.accentDim};border-color:${theme.colors.accentDim};}`
      : `background:transparent;border-color:${theme.colors.border};color:${theme.colors.textMuted};
         &:hover{border-color:${theme.colors.text};color:${theme.colors.text};}`}
`;

const NotFound = styled.div`
  text-align: center;
  padding: 6rem 1rem;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1.2rem;
`;
