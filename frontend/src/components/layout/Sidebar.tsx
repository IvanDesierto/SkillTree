import {NavLink} from "react-router";


interface NavigationItem {
    name: string;
    path: string;
}

const navigationItems: NavigationItem[] = [
    {
        name: "Overview",
        path: "/"
    },
    {
        name: "Growth Map",
        path: "/growth-map"
    },
    {
        name: "Knowledge Library",
        path: "/knowledge-library"
    },
    {
        name: "Achievement Vault",
        path: "/achievement-vault"
    }
];

function Sidebar() {
    return (
        <aside className="sidebar">
            <h2>SkillTree</h2>
            <nav className="sidebar-nav">
                {navigationItems.map((item) => (
                <NavLink
                    to={item.path}
                    key={item.name}
                    end={item.path === '/'}
                    className={({ isActive }) =>
                    isActive ? 'nav-link active' : 'nav-link'
                    }
                >
                    {item.name}
                </NavLink>
                ))} 
        </nav>
        </aside>
    );
}

export default Sidebar;