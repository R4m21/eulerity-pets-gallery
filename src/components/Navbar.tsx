import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import { useAppContext } from "../context/Appcontext";

const Navbar = () => {
  const { pathname } = useLocation();
  const { selectedCount } = useAppContext();

  return (
    <Nav>
      <Logo to="/">🐾 PetGallery</Logo>
      <Links>
        <NavLink to="/" $active={pathname === "/"}>
          Gallery {selectedCount > 0 && <Badge>{selectedCount}</Badge>}
        </NavLink>
        <NavLink to="/about" $active={pathname === "/about"}>
          About
        </NavLink>
      </Links>
    </Nav>
  );
};

export default Navbar;

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(15, 14, 12, 0.92);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: 0 2rem;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 1.5rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accent};
  letter-spacing: -0.02em;
`;

const Links = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
`;

const NavLink = styled(Link)<{ $active: boolean }>`
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accent : theme.colors.textMuted};
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

const Badge = styled.span`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.bg};
  font-size: 0.7rem;
  font-weight: 700;
  border-radius: ${({ theme }) => theme.radii.full};
  padding: 2px 7px;
  margin-left: 6px;
`;
