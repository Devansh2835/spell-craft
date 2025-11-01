import "./landingPage.css";
import Navbar from "../components/navbar.jsx";
import { Link } from 'react-router-dom';
import FeatureCard from "../components/featureCard";
import { FaMagic, FaGamepad, FaTrophy, FaUsers } from 'react-icons/fa';

export default function LandingPage() {
    return (
        <>
            <Navbar />
            <main className="lp-root">
                <section className="lp-hero">
                    <div className="lp-card">
                        <div className="lp-left">
                            <div className="crest-large">SC</div>
                            <h1 className="lp-title">SpellCraft</h1>
                            <p className="lp-subtitle">A magical, gamified journey to learn coding — quests, spells, and badges await!</p>

                            <div className="lp-cta-row">
                                <Link to="/quests" className="lp-cta hp-highlight">Start Journey ✦</Link>
                                <Link to="/about" className="lp-cta secondary">Learn More</Link>
                            </div>
                        </div>
                        <aside className="lp-right">
                            <ul className="lp-features">
                                <li className="feature">Javascript — live coding potions</li>
                                <li className="feature">Solidity — blockchain trials</li>
                                <li className="feature">React — build enchanted interfaces</li>
                            </ul>

                            <div className="lp-board">
                                <div className="stat">
                                    <div className="stat-num">12</div>
                                    <div className="stat-label">Quests</div>
                                </div>
                                <div className="stat">
                                    <div className="stat-num">3</div>
                                    <div className="stat-label">Houses</div>
                                </div>
                                <div className="stat">
                                    <div className="stat-num">24</div>
                                    <div className="stat-label">Badges</div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </section>
                <section className="features-section">
                    <h2 className="features-title">Why SpellCraft?</h2>
                    <div className="features-grid">
                        <FeatureCard 
                            icon={<FaMagic />}
                            title="Interactive Learning"
                            description="Learn coding through magical quests and interactive challenges. Write real code that brings spells to life!"
                        />
                        <FeatureCard 
                            icon={<FaGamepad />}
                            title="Gamified Experience"
                            description="Turn learning into an adventure with our unique gamification system. Complete quests, earn badges, and level up your skills."
                        />
                        <FeatureCard 
                            icon={<FaTrophy />}
                            title="Skill Progression"
                            description="Master JavaScript, React, and Solidity through carefully crafted learning paths. Watch your abilities grow with each completed challenge."
                        />
                        <FeatureCard 
                            icon={<FaUsers />}
                            title="Community Houses"
                            description="Join one of three magical houses and collaborate with fellow learners. Share knowledge and compete in friendly competitions."
                        />
                    </div>
                </section>
                <footer className="lp-footer">
                    <div className="lp-footer-item">policies</div>
                    <div className="lp-footer-item">social media</div>
                    <div className="lp-footer-item">contacts</div>
                </footer>
            </main>
        </>
    );
}