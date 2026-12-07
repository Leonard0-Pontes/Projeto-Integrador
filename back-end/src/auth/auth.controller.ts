import { Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { UsuarioAutenticado, UsuarioJwt } from '../usuario/usuario.service';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { LocalAuthGuard } from './guards/local-auth.guard';
import { LoginDto } from './dto/login.dto';
import { LoginRespostaDto } from './dto/login-resposta.dto';
import { PerfilAutenticadoDto } from './dto/perfil-autenticado.dto';

type RequisicaoLogin = {
  user: UsuarioAutenticado;
};

type RequisicaoJwt = {
  user: UsuarioJwt;
};

@ApiTags('Autenticação')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(LocalAuthGuard)
  @Post('login')
  @ApiOperation({
    summary: 'Autenticar usuário',
    description: 'Valida o e-mail e a senha e retorna um token JWT. Esta rota é pública e não exige token.',
  })
  @ApiBody({ type: LoginDto, description: 'Credenciais de acesso.' })
  @ApiCreatedResponse({
    description: 'Autenticação realizada com sucesso.',
    type: LoginRespostaDto,
  })
  @ApiUnauthorizedResponse({ description: 'Credenciais inválidas ou conta sem permissão de acesso.' })
  login(@Req() request: RequisicaoLogin) {
    return this.authService.login(request.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('perfil')
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Consultar perfil autenticado',
    description: 'Retorna os dados do usuário identificado pelo token JWT enviado no cabeçalho Authorization.',
  })
  @ApiOkResponse({ description: 'Dados do usuário autenticado.', type: PerfilAutenticadoDto })
  @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado; ou usuário inativo.' })
  perfil(@Req() request: RequisicaoJwt) {
    return request.user;
  }
}
