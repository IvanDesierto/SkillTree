import {achievements} from "../data/achievements";
import type {Achievement} from "../types/Achievement";

function AchievementVault() {
    return (
        <div className="achievement-vault">
            <h1>Achievement Vault</h1>
            <div className="achievements-list">
                {achievements.map((achievement) => (
                    <div key={achievement.id} className="achievement-card">
                        <h2>{achievement.title}</h2>
                        <p>{achievement.description}</p>
                        <p className="date-earned">Earned on: {achievement.dateEarned}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AchievementVault