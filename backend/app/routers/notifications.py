from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app.core.dependencies import get_current_user
from app.models.user import User
from app.schemas.notification import PushTokenCreate, NotificationResponse, NotificationMarkRead
from app.services.notification_service import (
    registrar_push_token,
    listar_notificacoes,
    marcar_como_lida,
    marcar_todas_lidas
)

router = APIRouter(prefix="/notifications", tags=["Notificações"])

@router.post("/push-token", response_model=dict)
def register_push_token(
    token_data: PushTokenCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    registrar_push_token(
        db=db,
        usuario_id=current_user.id,
        expo_token=token_data.expo_token,
        device_type=token_data.device_type
    )
    return {"status": "success", "message": "Token registrado com sucesso"}

@router.get("", response_model=List[NotificationResponse])
def get_notifications(
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return listar_notificacoes(db, current_user.id, skip, limit)

@router.patch("/{id}/lida", response_model=NotificationResponse)
def mark_notification_read(
    id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    notificacao = marcar_como_lida(db, id, current_user.id)
    if not notificacao:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Notificação não encontrada")
    return notificacao

@router.patch("/ler-todas", response_model=dict)
def mark_all_notifications_read(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    marcar_todas_lidas(db, current_user.id)
    return {"status": "success", "message": "Todas as notificações foram marcadas como lidas"}
