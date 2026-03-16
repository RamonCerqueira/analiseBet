from dataclasses import dataclass


@dataclass
class TeamPerformance:
    team: str
    avg_goals_scored: float
    avg_goals_conceded: float
    home_factor: float
    away_factor: float


@dataclass
class TeamStrength:
    attack_strength: float
    defense_strength: float


def calculate_strength(team: TeamPerformance, league_avg_goals: float = 1.35) -> TeamStrength:
    attack = max(team.avg_goals_scored / league_avg_goals, 0.1)
    defense = max(team.avg_goals_conceded / league_avg_goals, 0.1)
    return TeamStrength(attack_strength=attack, defense_strength=defense)
