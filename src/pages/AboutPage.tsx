import styled from "styled-components";

const AboutPage = () => {
  const stack = [
    "React 19",
    "TypeScript",
    "Vite",
    "styled-components",
    "react-router-dom v7",
    "Context API",
    "Custom Hooks",
  ];

  return (
    <Wrap>
      <Title>
        About <span>PetGallery</span>
      </Title>

      <Section>
        <h2>The Project</h2>
        <p>
          PetGallery is a front-end take-home project built for the Eulerity
          engineering hackathon. It fetches a collection of pets from the
          Eulerity API and presents them in a browsable, interactive gallery
          with selection, download, and filtering capabilities.
        </p>
      </Section>

      <Section>
        <h2>Features</h2>
        <FeatureList>
          <li>Responsive grid — 1 col mobile, 2 cols tablet, 4 cols desktop</li>
          <li>Search by name or description with real-time filtering</li>
          <li>Sort: A–Z, Z–A, Newest First, Oldest First</li>
          <li>Multi-select with persistent state across route navigation</li>
          <li>Estimated file size shown in the selection bar</li>
          <li>Batch download of selected images</li>
          <li>Pagination (8 pets per page)</li>
          <li>Dynamic pet detail view at /pets/:id</li>
          <li>
            Custom <code>usePets</code> hook handling loading / error / empty
            states
          </li>
          <li>
            Global state via React Context — selection survives route changes
          </li>
        </FeatureList>
      </Section>

      <Section>
        <h2>Tech Stack</h2>
        <div>
          {stack.map((t) => (
            <TechBadge key={t}>{t}</TechBadge>
          ))}
        </div>
      </Section>

      <Section>
        <h2>Developer</h2>
        <p>
          Built by Maniram as part of the Eulerity frontend engineering
          assessment.
        </p>
      </Section>
    </Wrap>
  );
};

export default AboutPage;

const Wrap = styled.main`
  max-width: 700px;
  margin: 0 auto;
  padding: 4rem 1.5rem;
`;

const Title = styled.h1`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  letter-spacing: -0.02em;

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Section = styled.section`
  margin-bottom: 2.5rem;

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.3rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.accent};
    margin-bottom: 0.75rem;
  }

  p {
    color: ${({ theme }) => theme.colors.textMuted};
    line-height: 1.75;
  }
`;

const FeatureList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;

  li {
    color: ${({ theme }) => theme.colors.textMuted};
    padding-left: 1.5rem;
    position: relative;
    line-height: 1.65;

    &::before {
      content: "🐾";
      position: absolute;
      left: 0;
      font-size: 0.8rem;
    }
  }
`;

const TechBadge = styled.span`
  display: inline-block;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.sm};
  padding: 0.2rem 0.65rem;
  font-size: 0.78rem;
  font-family: ${({ theme }) => theme.fonts.mono};
  color: ${({ theme }) => theme.colors.accent};
  margin: 0.2rem 0.2rem 0.2rem 0;
`;
