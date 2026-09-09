from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.ranking import Ranking
from app.models.user import User

ELO_TABLE = {
    1: ('Semente', 0, '🌱', '#a3d977'),
    2: ('Broto', 50, '🌿', '#66bb6a'),
    3: ('Árvore', 150, '🌳', '#43a047'),
    4: ('Floresta', 400, '🌲', '#2e7d32'),
    5: ('Guardião da Amazônia', 800, '🦜', '#1b5e20'),
    6: ('Lenda Ecológica', 1500, '🌍', '#ffd700')
}

def calcular_elo(xp: int) -> int:
    elo_atual = 1
    for elo, info in ELO_TABLE.items():
        if xp >= info[1]:
            elo_atual = elo
    return elo_atual

def get_current_mes_referencia() -> str:
    return datetime.now().strftime("%Y-%m")

def atualizar_ranking(db: Session, usuario_id: int, pontos: float, xp: int, entregas_count: int = 1):
    mes_ref = get_current_mes_referencia()
    ranking = db.query(Ranking).filter(Ranking.usuario_id == usuario_id, Ranking.mes_referencia == mes_ref).first()
    
    if not ranking:
        ranking = Ranking(
            usuario_id=usuario_id,
            mes_referencia=mes_ref,
            xp_mensal=0,
            pontos_mensal=0.0,
            entregas_mensal=0,
            elo=1
        )
        db.add(ranking)
    
    ranking.xp_mensal += xp
    ranking.pontos_mensal = float(ranking.pontos_mensal) + float(pontos)
    ranking.entregas_mensal += entregas_count
    ranking.elo = calcular_elo(ranking.xp_mensal)
    
    db.commit()
    db.refresh(ranking)
    
    # Atualizar as posições
    atualizar_posicoes_mes(db, mes_ref)
    
    return ranking

def atualizar_posicoes_mes(db: Session, mes_ref: str):
    rankings_mes = db.query(Ranking).filter(Ranking.mes_referencia == mes_ref).order_by(
        desc(Ranking.xp_mensal), 
        desc(Ranking.entregas_mensal)
    ).all()
    
    for i, r in enumerate(rankings_mes):
        r.posicao = i + 1
    
    db.commit()

def get_leaderboard(db: Session, mes_referencia: str, limit: int = 50):
    rankings = db.query(Ranking, User).join(User, Ranking.usuario_id == User.id)\
        .filter(Ranking.mes_referencia == mes_referencia)\
        .order_by(Ranking.posicao)\
        .limit(limit).all()
    
    resultado = []
    for r, u in rankings:
        nome_elo = ELO_TABLE.get(r.elo, ('Desconhecido', 0, '', ''))[0]
        resultado.append({
            "posicao": r.posicao,
            "usuario_id": r.usuario_id,
            "nome": u.nome,
            "elo": r.elo,
            "nome_elo": nome_elo,
            "xp_mensal": r.xp_mensal,
            "entregas_mensal": r.entregas_mensal
        })
    return resultado

def get_ranking_usuario(db: Session, usuario_id: int, mes_referencia: str):
    ranking = db.query(Ranking).filter(Ranking.usuario_id == usuario_id, Ranking.mes_referencia == mes_referencia).first()
    if ranking:
        nome_elo = ELO_TABLE.get(ranking.elo, ('Desconhecido', 0, '', ''))[0]
        return {
            "posicao": ranking.posicao,
            "elo": ranking.elo,
            "nome_elo": nome_elo,
            "xp_mensal": ranking.xp_mensal,
            "pontos_mensal": float(ranking.pontos_mensal),
            "entregas_mensal": ranking.entregas_mensal
        }
    return None

def get_historico_elos(db: Session, usuario_id: int):
    rankings = db.query(Ranking).filter(Ranking.usuario_id == usuario_id).order_by(desc(Ranking.mes_referencia)).all()
    return rankings
