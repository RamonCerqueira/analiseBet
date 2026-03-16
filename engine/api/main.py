from fastapi import FastAPI
from pydantic import BaseModel, Field

from predictor.predictor import MatchFeatures, predict_match
from valuebet.detector import ValueBetResult, detect_value_bet

app = FastAPI(title="Analise Bet Engine", version="0.1.0")


class PredictionInput(BaseModel):
    home_attack: float = Field(default=1.2, gt=0)
    home_defense: float = Field(default=1.0, gt=0)
    away_attack: float = Field(default=0.9, gt=0)
    away_defense: float = Field(default=1.1, gt=0)
    league_goal_rate: float = Field(default=1.35, gt=0)


class ValueBetInput(BaseModel):
    market: str
    system_probability: float = Field(gt=0, lt=1)
    odd: float = Field(gt=1)


@app.get('/health')
def health():
    return {"service": "analysis-engine", "status": "ok"}


@app.post('/predict')
def predict(payload: PredictionInput):
    features = MatchFeatures(**payload.model_dump())
    result = predict_match(features)
    result["score_matrix"] = [
        {"score": f"{home}x{away}", "probability": probability}
        for (home, away), probability in result["score_matrix"].items()
        if probability > 0.01
    ]
    return result


@app.post('/valuebet', response_model=None)
def valuebet(payload: ValueBetInput):
    result: ValueBetResult = detect_value_bet(payload.market, payload.system_probability, payload.odd)
    return result.__dict__
