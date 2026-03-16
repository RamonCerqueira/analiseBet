CREATE TABLE leagues (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  country VARCHAR(120) NOT NULL
);

CREATE TABLE teams (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  league_id INT NOT NULL REFERENCES leagues(id),
  attack_strength NUMERIC(8,4) DEFAULT 1,
  defense_strength NUMERIC(8,4) DEFAULT 1
);

CREATE TABLE matches (
  id SERIAL PRIMARY KEY,
  league_id INT NOT NULL REFERENCES leagues(id),
  home_team INT NOT NULL REFERENCES teams(id),
  away_team INT NOT NULL REFERENCES teams(id),
  date TIMESTAMP NOT NULL,
  status VARCHAR(40) NOT NULL
);

CREATE TABLE match_stats (
  id SERIAL PRIMARY KEY,
  match_id INT NOT NULL UNIQUE REFERENCES matches(id),
  goals_home INT DEFAULT 0,
  goals_away INT DEFAULT 0,
  shots INT DEFAULT 0,
  possession NUMERIC(5,2) DEFAULT 0,
  corners INT DEFAULT 0
);

CREATE TABLE odds (
  id SERIAL PRIMARY KEY,
  match_id INT NOT NULL REFERENCES matches(id),
  home_win NUMERIC(8,3) NOT NULL,
  draw NUMERIC(8,3) NOT NULL,
  away_win NUMERIC(8,3) NOT NULL,
  over25 NUMERIC(8,3),
  btts NUMERIC(8,3)
);

CREATE TABLE predictions (
  id SERIAL PRIMARY KEY,
  match_id INT NOT NULL UNIQUE REFERENCES matches(id),
  home_probability NUMERIC(8,4) NOT NULL,
  draw_probability NUMERIC(8,4) NOT NULL,
  away_probability NUMERIC(8,4) NOT NULL,
  confidence_score NUMERIC(8,4) NOT NULL
);

CREATE TABLE tips (
  id SERIAL PRIMARY KEY,
  match_id INT NOT NULL REFERENCES matches(id),
  tip_type VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  confidence NUMERIC(8,4) NOT NULL
);

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(180) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  plan VARCHAR(30) NOT NULL DEFAULT 'free'
);
