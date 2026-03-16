from dataclasses import dataclass
from typing import Dict, Tuple

from poisson.model import outcome_probabilities, score_matrix


@dataclass
class MatchFeatures:
    home_attack: float
    home_defense: float
    away_attack: float
    away_defense: float
    league_goal_rate: float = 1.35


def predict_match(features: MatchFeatures) -> Dict[str, float | Dict[Tuple[int, int], float]]:
    lambda_home = features.home_attack * features.away_defense * features.league_goal_rate
    lambda_away = features.away_attack * features.home_defense * features.league_goal_rate

    matrix = score_matrix(lambda_home, lambda_away)
    home, draw, away = outcome_probabilities(matrix)
    confidence = max(home, draw, away)

    return {
        "home_probability": home,
        "draw_probability": draw,
        "away_probability": away,
        "confidence_score": confidence,
        "score_matrix": matrix,
    }
