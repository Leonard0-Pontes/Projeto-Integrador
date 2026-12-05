import { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { funcaoUsuario } from 'src/generated/prisma/enums';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { RolesGuard } from './roles.guard';

describe('RolesGuard', () => {
  const handler = () => undefined;
  class TestController {}

  const reflector = {
    getAllAndOverride: jest.fn(),
  };

  const guard = new RolesGuard(reflector as unknown as Reflector);

  function contexto(funcao?: funcaoUsuario): ExecutionContext {
    const request = funcao ? { user: { funcao } } : {};

    return {
      getHandler: () => handler,
      getClass: () => TestController,
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as unknown as ExecutionContext;
  }

  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('permite acesso quando não há papéis exigidos', () => {
    reflector.getAllAndOverride.mockReturnValue(undefined);

    expect(guard.canActivate(contexto(funcaoUsuario.Aluno))).toBe(true);
    expect(reflector.getAllAndOverride).toHaveBeenCalledWith(
      ROLES_KEY,
      [handler, TestController],
    );
  });

  it('permite acesso quando o usuário possui um papel exigido', () => {
    reflector.getAllAndOverride.mockReturnValue([funcaoUsuario.Monitor]);

    expect(guard.canActivate(contexto(funcaoUsuario.Monitor))).toBe(true);
  });

  it('nega acesso quando o usuário não possui um papel exigido', () => {
    reflector.getAllAndOverride.mockReturnValue([funcaoUsuario.Monitor]);

    expect(guard.canActivate(contexto(funcaoUsuario.Aluno))).toBe(false);
  });

  it('nega acesso quando não há usuário e há papel exigido', () => {
    reflector.getAllAndOverride.mockReturnValue([funcaoUsuario.Monitor]);

    expect(guard.canActivate(contexto())).toBe(false);
  });
});