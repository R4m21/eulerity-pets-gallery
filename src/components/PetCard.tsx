import styled, { css } from "styled-components";
import type { Pet } from "../types";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/Appcontext";
import type React from "react";

interface Props {
  pet: Pet;
}

const PetCard = ({ pet }: Props) => {
  const { toggleSelect, isSelected } = useAppContext();
  const navigate = useNavigate();
  const selected = isSelected(pet.id);

  const handleCheckClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSelect(pet.id);
  };

  const handleCardClick = () => {
    navigate(`/pets/${pet.id}`);
  };

  const dateStr = new Date(pet.created).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card $selected={selected} onClick={handleCardClick}>
      <ImageWrapper>
        <Img src={pet.url} alt={pet.title} loading="lazy" />
        <CheckOverlay
          $selected={selected}
          onClick={handleCheckClick}
          role="checkbox"
          aria-checked={selected}
          aria-label={`Select ${pet.title}`}
        >
          {selected ? "✓" : ""}
        </CheckOverlay>
      </ImageWrapper>
      <Info>
        <Title title={pet.title}>{pet.title}</Title>
        <Desc>{pet.description}</Desc>
        <DateLabel>{dateStr}</DateLabel>
      </Info>
    </Card>
  );
};

export default PetCard;

const Card = styled.article<{ $selected: boolean }>`
  position: relative;
  border-radius: ${({ theme }) => theme.radii.md};
  overflow: hidden;
  background: ${({ theme }) => theme.colors.surface};
  border: 1.5px solid
    ${({ $selected, theme }) =>
      $selected ? theme.colors.accent : theme.colors.border};
  box-shadow: ${({ $selected, theme }) =>
    $selected ? theme.shadow.glow : theme.shadow.card};
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-3px);
    border-color: ${({ $selected, theme }) =>
      $selected ? theme.colors.accent : theme.colors.accentDim};
  }

  ${({ $selected }) =>
    $selected &&
    css`
      &::after {
        content: "✓";
        position: absolute;
        top: 10px;
        right: 10px;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: ${({ theme }) => theme.colors.accent};
        color: ${({ theme }) => theme.colors.bg};
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: 700;
        z-index: 2;
      }
    `}
`;

const CheckOverlay = styled.div<{ $selected: boolean }>`
  position: absolute;
  top: 10px;
  right: 10px;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: ${({ $selected, theme }) =>
    $selected ? theme.colors.accent : "rgba(0,0,0,0.5)"};
  border: 2px solid
    ${({ $selected, theme }) =>
      $selected ? theme.colors.accent : "rgba(255,255,255,0.4)"};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  color: ${({ $selected, theme }) =>
    $selected ? theme.colors.bg : "transparent"};
  z-index: 3;
  transition: all 0.2s;
  pointer-events: auto;
`;

const ImageWrapper = styled.div`
  width: 100%;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  position: relative;
`;

const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const Info = styled.div`
  padding: 1rem;
`;

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.05rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.3rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Desc = styled.p`
  font-size: 0.8rem;
  color: ${({ theme }) => theme.colors.textMuted};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const DateLabel = styled.span`
  display: block;
  margin-top: 0.5rem;
  font-size: 0.7rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  color: ${({ theme }) => theme.colors.accentDim};
`;
