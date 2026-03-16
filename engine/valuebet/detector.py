from dataclasses import dataclass


@dataclass
class ValueBetResult:
    market: str
    system_probability: float
    implied_probability: float
    edge: float
    is_value_bet: bool


def detect_value_bet(market: str, system_probability: float, odd: float) -> ValueBetResult:
    implied_probability = 1 / odd
    edge = system_probability - implied_probability
    return ValueBetResult(
        market=market,
        system_probability=system_probability,
        implied_probability=implied_probability,
        edge=edge,
        is_value_bet=edge > 0,
    )
