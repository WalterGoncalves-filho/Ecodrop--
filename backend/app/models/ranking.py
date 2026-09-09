from sqlalchemy import Integer, String, DECIMAL, ForeignKey, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.models.base import Base, CreatedAtMixin


class Ranking(Base, CreatedAtMixin):
    __tablename__ = "rankings"
    __table_args__ = (
        UniqueConstraint("usuario_id", "mes_referencia", name="uq_ranking_usuario_mes"),
    )

    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuarios.id"), nullable=False)
    mes_referencia: Mapped[str] = mapped_column(String(7), nullable=False)
    xp_mensal: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    pontos_mensal: Mapped[float] = mapped_column(DECIMAL(10, 2), default=0.00, nullable=False)
    entregas_mensal: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    elo: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    posicao: Mapped[int | None] = mapped_column(Integer, nullable=True)

    usuario: Mapped["User"] = relationship(back_populates="rankings")  # type: ignore
