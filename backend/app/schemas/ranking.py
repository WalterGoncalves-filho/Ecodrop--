from pydantic import BaseModel
from typing import List, Optional


class RankingResponse(BaseModel):
    id: int
    usuario_id: int
    nome: str
    mes_referencia: str
    xp_mensal: int
    pontos_mensal: float
    entregas_mensal: int
    elo: int
    nome_elo: str
    posicao: Optional[int]

    class Config:
        from_attributes = True


class LeaderboardEntry(BaseModel):
    posicao: int
    usuario_id: int
    nome: str
    elo: int
    nome_elo: str
    xp_mensal: int
    entregas_mensal: int

    class Config:
        from_attributes = True


class EloInfo(BaseModel):
    elo: int
    nome: str
    xp_minimo: int
    icone: str
    cor: str


class RankingMeResponse(BaseModel):
    posicao: Optional[int]
    elo: int
    nome_elo: str
    xp_mensal: int
    pontos_mensal: float
    entregas_mensal: int
    historico: List[RankingResponse]
