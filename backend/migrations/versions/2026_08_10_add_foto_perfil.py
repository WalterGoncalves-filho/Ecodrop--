"""add foto_url to usuarios

Revision ID: add_foto_perfil_001
Revises: add_address_fields_001
Create Date: 2026-08-10 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision: str = 'add_foto_perfil_001'
down_revision: Union[str, None] = 'add_address_fields_001'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('usuarios', sa.Column('foto_url', sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column('usuarios', 'foto_url')
