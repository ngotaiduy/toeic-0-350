import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { to: '/', label: 'Trang chủ', end: true },
  { to: '/learn', label: 'Học thêm' },
  { to: '/vocab', label: 'Từ vựng' },
  { to: '/practice', label: 'Luyện thêm' },
  { to: '/week/week-01', label: 'Tuần 1' },
  { to: '/progress', label: 'Tiến độ' },
  { to: '/wrong', label: 'Lỗi sai' },
  { to: '/part5', label: 'Part 5' },
  { to: '/mock', label: 'Mini mock' },
];

export function Layout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="site-header__brand">
          <span className="site-header__mark">TOEIC</span>
          <span className="site-header__sub">K3 · FE Dev · 0→350</span>
        </div>
        <nav className="site-nav" aria-label="Điều hướng chính">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="site-main">
        <Outlet />
      </main>
      <footer className="site-footer">
        BTVN trên lớp + từ vựng Frontend/Web · 2 buổi/tuần · 2 giờ/ngày
      </footer>
    </div>
  );
}
