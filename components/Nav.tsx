import Link from "next/link";

const Nav = () => {
  return (
    <nav>
      <div className="nav-logo">
        <Link className="nav-link" href={"/"}>
          Page Transitions
        </Link>
      </div>

      <div className="nav-links">
        <Link className="nav-link" href={"/about-us"}>
          About Us
        </Link>
        <Link className="nav-link" href={"/contact-us"}>
          Contact Us
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
