from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from datetime import datetime


class PushTokenCreate(BaseModel):
    expo_token: str
    device_type: str = Field(default="android")


class NotificationResponse(BaseModel):
    id: int
    titulo: str
    mensagem: str
    tipo: str
    lida: bool
    dados_extras: Optional[Dict[str, Any]] = None
    criado_em: datetime

    class Config:
        from_attributes = True


class NotificationMarkRead(BaseModel):
    ids: Optional[List[int]] = None
