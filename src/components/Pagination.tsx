import styled from "styled-components";

interface Props {
  current: number;
  total: number;
  onChange: (page: number) => void;
}

const Pagination = ({ current, total, onChange }: Props) => {
  if (total <= 1) return null;

  function pages(): (number | "…")[] {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const items: (number | "…")[] = [1];
    if (current > 3) items.push("…");
    for (
      let p = Math.max(2, current - 1);
      p <= Math.min(total - 1, current + 1);
      p++
    ) {
      items.push(p);
    }
    if (current < total - 2) items.push("…");
    items.push(total);
    return items;
  }

  return (
    <Wrap>
      <PageBtn onClick={() => onChange(current - 1)} disabled={current === 1}>
        ←
      </PageBtn>
      {pages().map((p, i) =>
        p === "…" ? (
          <span
            key={`ellipsis-${i}`}
            style={{ color: "#8a8278", padding: "0 4px" }}
          >
            …
          </span>
        ) : (
          <PageBtn
            key={p}
            $active={p === current}
            onClick={() => onChange(p as number)}
          >
            {p}
          </PageBtn>
        ),
      )}
      <PageBtn
        onClick={() => onChange(current + 1)}
        disabled={current === total}
      >
        →
      </PageBtn>
    </Wrap>
  );
};

export default Pagination;

const Wrap = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2.5rem;
  flex-wrap: wrap;
`;

const PageBtn = styled.button<{ $active?: boolean }>`
  min-width: 38px;
  height: 38px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.accent : theme.colors.border};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.accent : "transparent"};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.bg : theme.colors.textMuted};
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 700 : 400)};
  cursor: pointer;
  transition: all 0.15s;
  padding: 0 0.5rem;

  &:hover:not(:disabled) {
    border-color: ${({ theme }) => theme.colors.accentDim};
    color: ${({ $active, theme }) =>
      $active ? theme.colors.bg : theme.colors.text};
  }

  &:disabled {
    opacity: 0.35;
    cursor: not-allowed;
  }
`;
