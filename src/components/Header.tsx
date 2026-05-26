import { NavLink } from 'react-router-dom';

import { useAppSelector } from '@/state';

import './Header.css';

function Header() {
  const isRaceRunning = useAppSelector((state) => state.ui.isRaceRunning);

  const getLinkClassName = ({ isActive }: { isActive: boolean }) =>
    [
      'header__link',
      isActive ? 'header__link--active' : '',
      isRaceRunning ? 'header__link--disabled' : '',
    ]
      .filter(Boolean)
      .join(' ');

  return (
    <header className="header">
      <div className="container header__inner">
        <nav className="header__nav">
          <NavLink to="/garage" className={getLinkClassName}>
            Garage
          </NavLink>

          <NavLink to="/winners" className={getLinkClassName}>
            Winners
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
