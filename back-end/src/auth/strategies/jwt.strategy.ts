import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UsuarioJwt } from 'src/usuario/usuario.service';
import { PrismaService } from 'src/prisma/prisma.service';

type JwtPayload = {
  sub: UsuarioJwt['id'];
  nome: UsuarioJwt['nome'];
  email: UsuarioJwt['email'];
  funcao: UsuarioJwt['funcao'];
  curso: UsuarioJwt['curso'];
  periodo: UsuarioJwt['periodo']
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly prisma: PrismaService) {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error('JWT_SECRET nao foi definido');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: JwtPayload) {
    const usuario = await this.prisma.usuario.findFirst({
      where: { id: payload.sub, ativo: true },
      select: {
        id: true,
        nome: true,
        email: true,
        funcao: true,
        curso: true,
        periodo: true,
      },
    });

    if (!usuario) {
      throw new UnauthorizedException('Usuário inativo ou não encontrado.');
    }

    return usuario;
  }
}