import { NavLink } from "react-router-dom";
import styled from "styled-components";
import {
  HiOutlineCalendarDays,
  HiOutlineCog6Tooth,
  HiOutlineHome,
  HiOutlineHomeModern,
  HiOutlineUsers,
} from "react-icons/hi2";

const NavList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const StyledNavLink = styled(NavLink)`
  &:link,
  &:visited {
    display: flex;
    align-items: center;
    gap: 1.2rem;

    color: var(--color-grey-600);
    font-size: 1.6rem;
    font-weight: 500;
    padding: 1.2rem 2.4rem;
    transition: all 0.3s;
    font-weight: 600;
  }

  /* This works because react-router places the active class on the active NavLink */
  &:hover,
  &:active,
  &.active:link,
  &.active:visited {
    color: var(--color-grey-800);
    background-color: var(--color-grey-100);
    border-radius: var(--border-radius-sm);
  }

  & svg {
    width: 2.4rem;
    height: 2.4rem;
    color: var(--color-grey-500);
    transition: all 0.3s;
  }

  &:hover svg,
  &:active svg,
  &.active:link svg,
  &.active:visited svg {
    color: var(--color-brand-600);
  }
`;

export default function MainNav() {
  return (
    <nav>
      <NavList>
        <li>
          <StyledNavLink to="./dashboard">
            <HiOutlineHome />
            <span>主页</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="./bookings">
            <HiOutlineCalendarDays />
            <span>预定</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="./cabins">
            <HiOutlineHomeModern />
            <span>剩余小屋</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="./users">
            <HiOutlineUsers />
            <span>用户</span>
          </StyledNavLink>
        </li>
        <li>
          <StyledNavLink to="./Settings">
            <HiOutlineCog6Tooth />
            <span>设置</span>
          </StyledNavLink>
        </li>
      </NavList>
    </nav>
  );
}
