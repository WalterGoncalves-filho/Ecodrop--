import httpx
from sqlalchemy.orm import Session
from app.models.notification import Notification
from app.models.push_token import PushToken

async def enviar_push_async(expo_token: str, titulo: str, mensagem: str, dados_extras: dict = None):
    url = "https://exp.host/--/api/v2/push/send"
    payload = {
        "to": expo_token,
        "title": titulo,
        "body": mensagem,
        "data": dados_extras or {}
    }
    async with httpx.AsyncClient() as client:
        try:
            await client.post(url, json=payload, timeout=5.0)
        except Exception:
            pass # Fails silently for now

def enviar_push(db: Session, usuario_id: int, titulo: str, mensagem: str, dados_extras: dict = None):
    tokens = db.query(PushToken).filter(PushToken.usuario_id == usuario_id, PushToken.ativo == True).all()
    for t in tokens:
        import asyncio
        asyncio.create_task(enviar_push_async(t.expo_token, titulo, mensagem, dados_extras))

def criar_notificacao(db: Session, usuario_id: int, titulo: str, mensagem: str, tipo: str, dados_extras: dict = None):
    notificacao = Notification(
        usuario_id=usuario_id,
        titulo=titulo,
        mensagem=mensagem,
        tipo=tipo,
        dados_extras=dados_extras
    )
    db.add(notificacao)
    db.commit()
    db.refresh(notificacao)
    return notificacao

def registrar_push_token(db: Session, usuario_id: int, expo_token: str, device_type: str = "android"):
    token = db.query(PushToken).filter(PushToken.expo_token == expo_token).first()
    if token:
        if token.usuario_id != usuario_id:
            token.usuario_id = usuario_id
            token.ativo = True
        elif not token.ativo:
            token.ativo = True
    else:
        token = PushToken(
            usuario_id=usuario_id,
            expo_token=expo_token,
            device_type=device_type,
            ativo=True
        )
        db.add(token)
    db.commit()
    db.refresh(token)
    return token

def listar_notificacoes(db: Session, usuario_id: int, skip: int = 0, limit: int = 50):
    return db.query(Notification).filter(Notification.usuario_id == usuario_id).order_by(Notification.criado_em.desc()).offset(skip).limit(limit).all()

def marcar_como_lida(db: Session, notification_id: int, usuario_id: int):
    notificacao = db.query(Notification).filter(Notification.id == notification_id, Notification.usuario_id == usuario_id).first()
    if notificacao:
        notificacao.lida = True
        db.commit()
        db.refresh(notificacao)
    return notificacao

def marcar_todas_lidas(db: Session, usuario_id: int):
    db.query(Notification).filter(Notification.usuario_id == usuario_id, Notification.lida == False).update({"lida": True})
    db.commit()
