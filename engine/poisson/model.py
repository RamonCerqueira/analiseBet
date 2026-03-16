from math import exp, factorial
from typing import Dict, Tuple


def poisson_pmf(goals: int, lam: float) -> float:
    return (exp(-lam) * (lam**goals)) / factorial(goals)


def score_matrix(lambda_home: float, lambda_away: float, max_goals: int = 6) -> Dict[Tuple[int, int], float]:
    matrix: Dict[Tuple[int, int], float] = {}
    for home_goals in range(max_goals + 1):
        for away_goals in range(max_goals + 1):
            matrix[(home_goals, away_goals)] = poisson_pmf(home_goals, lambda_home) * poisson_pmf(
                away_goals, lambda_away
            )
    return matrix


def outcome_probabilities(matrix: Dict[Tuple[int, int], float]) -> Tuple[float, float, float]:
    home = draw = away = 0.0
    for (h, a), probability in matrix.items():
        if h > a:
            home += probability
        elif h == a:
            draw += probability
        else:
            away += probability
    return home, draw, away
