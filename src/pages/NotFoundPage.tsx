import styled from "styled-components";
import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <Container>
      <ErrorCode>404</ErrorCode>
      <Title>Lost in the Wild?</Title>
      <Description>
        The pet or page you are looking for has wandered off. Don't worry, let's
        get you back home.
      </Description>
      <HomeButton as={Link} to="/">
        Return to Home 🐾
      </HomeButton>
    </Container>
  );
};

export default NotFoundPage;

const Container = styled.div`
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: ${({ theme }) => theme.colors.bg};
  padding: 20px;
`;

const ErrorCode = styled.h1`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: clamp(5rem, 15vw, 10rem);
  color: ${({ theme }) => theme.colors.accent};
  margin: 0;
  opacity: 0.2;
  line-height: 1;
`;

const Title = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2rem, 5vw, 3.5rem);
  color: ${({ theme }) => theme.colors.text};
  margin-top: -2rem;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 500px;
  margin-bottom: 2.5rem;
  line-height: 1.6;
`;

const HomeButton = styled.button`
  padding: 1rem 2rem;
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.bg};
  border: none;
  border-radius: ${({ theme }) => theme.radii.full};
  font-family: ${({ theme }) => theme.fonts.body};
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s,
    background 0.2s;

  &:hover {
    background: ${({ theme }) => theme.colors.accentDim};
    transform: translateY(-2px);
  }
`;
