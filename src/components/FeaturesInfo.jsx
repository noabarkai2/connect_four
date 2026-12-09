import './FeaturesInfo.css'
import GameButton from "./GameButton.jsx";
import miniBoardGif from "../assets/mini-board.mp4"

const FEATURES = [
    { color: "red", icon: "▦", title: "גודל לוח", text: "בוחרים שורות ועמודות" },
    { color: "yellow", icon: "⚙", title: "נגד המחשב", text: "חושב 3 שניות, מנצח וחוסם" },
    { color: "green", icon: "●", title: "בחירת צבעים", text: "לכל שחקן צבע אחר" },
    { color: "blue", icon: "⏱", title: "טיימר 10 שניות", text: "כשהזמן נגמר, התור עובר" },
    { color: "purple", icon: "★", title: "ניקוד", text: "נקודה לכל אסימון, מצטבר" },
    { color: "pink", icon: "↓", title: "אנימציית נפילה", text: "האסימון נופל למקומו" },
];

function FeaturesInfo(props) {
    return (
        <div className="overlay">
            <div className="setup info" dir="rtl">
                <button className="close-btn" onClick={props.onClose}>x</button>
                <h2>איך משחקים?</h2>
                <div className="demo">
                    <ol className="steps">
                        <li><span className="step-number">1</span>לוחצים על עמודה</li>
                        <li><span className="step-number">2</span>האסימון נופל למקום הפנוי הכי נמוך</li>
                        <li>
                            <span className="step-number">3</span>
                            <span><span className="highlight">ארבעה ברצף</span> לרוחב, לגובה או באלכסון מנצחים</span>
                        </li>
                    </ol>
                    <video src={miniBoardGif} className="mini-board-gif" autoPlay loop muted playsInline/>
                </div>
                <div className="divider"></div>
                <div className="section-title">תוספות</div>

                <div className="feature-grid">
                    {FEATURES.map((feature) => (
                        <div className="feature" key={feature.title}>
                            <div className={`feature-disc disc-${feature.color}`}>{feature.icon}</div>
                            <div>
                                <div className="feature-title">{feature.title}</div>
                                <div className="feature-text">{feature.text}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="divider"></div>

                <div className="controls">
                    <div className="control">
                        <span className="pill">Restart</span>
                        משחק חדש, הניקוד נשמר
                    </div>
                    <div className="control">
                        <span className="pill secondary">Settings</span>
                        Start מאפס ניקוד, X מבטל שינויים
                    </div>
                    <div className="control">
                        <span className="pill secondary">?</span>
                        פותח את החלון הזה
                    </div>
                </div>

                <div className="info-buttons">
                    <GameButton text="Start game" onClick={props.onClose} />
                    <GameButton text="Settings" onClick={props.onOpenSettings} secondary />
                </div>
            </div>
        </div>
    );
}

export default FeaturesInfo;