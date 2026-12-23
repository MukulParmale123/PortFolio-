import { Link, NavLink } from "react-router-dom";

function Navbar() {
    const links = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Skills", path: "/skills" },
        { name: "Projects", path: "/projects" },
        { name: "Contact", path: "/contact" },
    ];

    return (
        <nav className="flex justify-between items-center px-8 py-5 bg-scale-900 sticky top-0 z-50">
            <Link className="text-2xl font-bold text-purple-400" to="/">
                My Portfolio
            </Link>

            <div className="flex gap-7">
                {links.map((link) => (
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => isActive
                            ? "text-purple-600 font-bold" : "text-white hover:text-purple-400"
                        }
                    >
                        {link.name}
                    </NavLink>
                ))}
            </div>
        </nav>
    )
}

export default Navbar