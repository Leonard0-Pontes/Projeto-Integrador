import {
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { AdminGuard } from './admin.guard';

describe('AdminGuard', () => {
  const prisma = {
    usuario: {
      findUnique: jest.fn(),
    },
  };

  const guard = new AdminGuard(prisma as unknown as PrismaService);

  function contexto(user: unknown): ExecutionContext {
    return {
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
    } as unknown as ExecutionContext;
  }

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('retorna 401 se não houver usuário autenticado', async () => {
    await expect(guard.canActivate(contexto(undefined)))
      .rejects.toBeInstanceOf(UnauthorizedException);

    expect(prisma.usuario.findUnique).not.toHaveBeenCalled();
  });

  it('retorna 403 se o usuário não for administrador', async () => {
    prisma.usuario.findUnique.mockResolvedValue({ is_admin: false });

    await expect(guard.canActivate(contexto({ id: 12 })))
      .rejects.toBeInstanceOf(ForbiddenException);
  });

  it('permite acesso a um administrador', async () => {
    prisma.usuario.findUnique.mockResolvedValue({ is_admin: true });

    await expect(guard.canActivate(contexto({ id: 12 })))
      .resolves.toBe(true);
  });
});