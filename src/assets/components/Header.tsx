import { Link, NavLink } from "react-router-dom";
import pagesList from "../../constants/pagesList";

function Header() {
  return (
    <header className="header">
      <div className="container">
        <div className="row">
          <div className="logo">
            <Link to="/">Home</Link>
          </div>
          <nav className="navBar">
            <ul className="navList">
              {pagesList
                .filter((item) => item.isOpened)
                .map((page) => (
                  <li className="navItem" key={page.id}>
                    <NavLink to={page.path}>{page.name}</NavLink>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
