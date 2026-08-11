import re
from pydantic import BaseModel, EmailStr, field_validator


class UserCreate(BaseModel):
    nome: str
    sobrenome: str
    cpf: str
    email: EmailStr
    senha: str
    confirmacaoSenha: str

    @field_validator("cpf")
    @classmethod
    def validate_cpf(cls, v: str) -> str:
        digits = re.sub(r"\D", "", v)
        if len(digits) != 11:
            raise ValueError("CPF deve ter 11 dígitos")
        return digits

    @field_validator("confirmacaoSenha")
    @classmethod
    def validate_password_match(cls, v: str, info) -> str:
        if 'senha' in info.data and v != info.data['senha']:
            raise ValueError("As senhas não coincidem")
        return v


class UserUpdate(BaseModel):
    nome: str | None = None
    sobrenome: str | None = None
    email: EmailStr | None = None
    telefone: str | None = None
    cep: str | None = None
    rua: str | None = None
    numero: str | None = None
    bairro: str | None = None
    cidade: str | None = None
    estado: str | None = None


class UserResponse(BaseModel):
    id: int
    nome: str
    sobrenome: str
    email: str
    cpf: str
    telefone: str | None = None
    cep: str | None = None
    rua: str | None = None
    numero: str | None = None
    bairro: str | None = None
    cidade: str | None = None
    estado: str | None = None
    role: str
    saldo: float
    xp_total: int
    nivel: int
    foto_url: str | None = None

    model_config = {"from_attributes": True}


class UserStats(BaseModel):
    xp_total: int
    nivel: int
    total_agendamentos: int
    missoes_concluidas: int


MAX_PHOTO_BASE64_LENGTH = 3 * 1024 * 1024  # ~2MB de imagem em base64


class UpdatePhotoRequest(BaseModel):
    foto_url: str | None = None

    @field_validator("foto_url")
    @classmethod
    def validate_foto_url(cls, v: str | None) -> str | None:
        if v is None:
            return v
        if not v.startswith("data:image/"):
            raise ValueError("Formato de imagem inválido")
        if len(v) > MAX_PHOTO_BASE64_LENGTH:
            raise ValueError("Imagem muito grande")
        return v


class ChangePasswordRequest(BaseModel):
    senhaAtual: str
    novaSenha: str
    confirmacaoNovaSenha: str
