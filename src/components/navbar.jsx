import './navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="brand" aria-hidden>
                <span className="crest">SC</span>
                <span className="brand-text">SpellCraft</span>
            </div>

            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#quests">Quests</a></li>
                <li><a href="#login" className="cta">Login</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;