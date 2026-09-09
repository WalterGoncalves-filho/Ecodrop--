from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.ranking import RankingResponse, LeaderboardEntry, EloInfo, RankingMeResponse
from app.services.ranking_service import (
    get_leaderboard,
    get_ranking_usuario,
    get_historico_elos,
    get_current_mes_referencia,
    ELO_TABLE
)

router = APIRouter(prefix="/ranking", tags=["Ranking"])

@router.get("/leaderboard", response_model=List[LeaderboardEntry])
def read_leaderboard(
    mes: str = None,
    limit: int = 50,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    mes_ref = mes if mes else get_current_mes_referencia()
    return get_leaderboard(db, mes_referencia=mes_ref, limit=limit)

@router.get("/me", response_model=RankingMeResponse)
def read_ranking_me(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    mes_ref = get_current_mes_referencia()
    ranking_atual = get_ranking_usuario(db, current_user.id, mes_ref)
    historico = get_historico_elos(db, current_user.id)
    
    historico_resp = []
    for h in historico:
        nome_elo = ELO_TABLE.get(h.elo, ('Desconhecido', 0, '', ''))[0]
        historico_resp.append(RankingResponse(
            id=h.id,
            usuario_id=h.usuario_id,
            nome=current_user.nome,
            mes_referencia=h.mes_referencia,
            xp_mensal=h.xp_mensal,
            pontos_mensal=float(h.pontos_mensal),
            entregas_mensal=h.entregas_mensal,
            elo=h.elo,
            nome_elo=nome_elo,
            posicao=h.posicao
        ))
    
    if ranking_atual:
        return RankingMeResponse(
            posicao=ranking_atual["posicao"],
            elo=ranking_atual["elo"],
            nome_elo=ranking_atual["nome_elo"],
            xp_mensal=ranking_atual["xp_mensal"],
            pontos_mensal=ranking_atual["pontos_mensal"],
            entregas_mensal=ranking_atual["entregas_mensal"],
            historico=historico_resp
        )
    else:
        return RankingMeResponse(
            posicao=None,
            elo=1,
            nome_elo=ELO_TABLE[1][0],
            xp_mensal=0,
            pontos_mensal=0.0,
            entregas_mensal=0,
            historico=historico_resp
        )

@router.get("/historico", response_model=List[RankingResponse])
def read_historico(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    historico = get_historico_elos(db, current_user.id)
    historico_resp = []
    for h in historico:
        nome_elo = ELO_TABLE.get(h.elo, ('Desconhecido', 0, '', ''))[0]
        historico_resp.append(RankingResponse(
            id=h.id,
            usuario_id=h.usuario_id,
            nome=current_user.nome,
            mes_referencia=h.mes_referencia,
            xp_mensal=h.xp_mensal,
            pontos_mensal=float(h.pontos_mensal),
            entregas_mensal=h.entregas_mensal,
            elo=h.elo,
            nome_elo=nome_elo,
            posicao=h.posicao
        ))
    return historico_resp

@router.get("/elos", response_model=List[EloInfo])
def read_elos(
    current_user: User = Depends(get_current_user)
):
    elos = []
    for elo, info in ELO_TABLE.items():
        elos.append(EloInfo(
            elo=elo,
            nome=info[0],
            xp_minimo=info[1],
            icone=info[2],
            cor=info[3]
        ))
    return elos
