import {
    Controller,
    Body,
    Post,
    UseGuards,
    Patch,
    Param,
    ParseIntPipe,
    Get,
    Req,
    Delete,
    ForbiddenException,
} from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiBearerAuth,
    ApiBody,
    ApiConflictResponse,
    ApiCreatedResponse,
    ApiForbiddenResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { UsuarioService } from './usuario.service';
import { CriarUsuarioDto } from './dtos/criar-usuario.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles.guard';
import { Roles } from 'src/auth/decorators/roles.decorator';
import { AdminGuard } from 'src/auth/guards/admin.guard';
import { funcaoUsuario } from 'src/generated/prisma/enums';
import { AdicionarDisciplinaDto } from './dtos/adicionar-disciplina.dto';

type RequisicaoAutenticada = {
    user: {
        id: number;
        funcao: funcaoUsuario;
    };
};

@ApiTags('Usuários')
@Controller('usuario')
export class UsuarioController {
    constructor(private readonly usuariosService: UsuarioService) {}

    @Post()
    @ApiOperation({ summary: 'Cadastrar usuário', description: 'Cria uma conta de aluno ou monitor.' })
    @ApiBody({ type: CriarUsuarioDto })
    @ApiCreatedResponse({ description: 'Usuário cadastrado com sucesso. A senha não é retornada.' })
    @ApiBadRequestResponse({ description: 'Dados de cadastro inválidos.' })
    @ApiConflictResponse({ description: 'O e-mail informado já está cadastrado.' })
    criarUsuario(@Body() body: CriarUsuarioDto) {
        return this.usuariosService.criarNovoUsuario(body);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get(':id')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Consultar meu perfil', description: 'Retorna o perfil do usuário autenticado. O parâmetro id é mantido pela rota atual; o perfil é obtido a partir do token.' })
    @ApiParam({ name: 'id', type: Number, example: 12, description: 'Identificador presente na rota.' })
    @ApiOkResponse({ description: 'Perfil do usuário autenticado.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem acessar esta operação.' })
    @ApiNotFoundResponse({ description: 'Usuário não encontrado.' })
    buscarMeuPerfil(@Req() request: RequisicaoAutenticada) {
        return this.usuariosService.buscarMeuPerfil(request.user.id);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get(':id/disciplinas')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Listar minhas disciplinas', description: 'Lista as disciplinas ativas vinculadas ao usuário autenticado.' })
    @ApiParam({ name: 'id', type: Number, example: 12 })
    @ApiOkResponse({ description: 'Lista de disciplinas vinculadas ao usuário.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem acessar esta operação.' })
    listarMinhasDisciplinas(@Req() request: RequisicaoAutenticada) {
        return this.usuariosService.listarDisciplinas(
            request.user.id,
            request.user.funcao,
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Post(':id/disciplinas')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Adicionar disciplina ao meu perfil' })
    @ApiParam({ name: 'id', type: Number, example: 12 })
    @ApiBody({ type: AdicionarDisciplinaDto })
    @ApiCreatedResponse({ description: 'Disciplina vinculada ao usuário.' })
    @ApiBadRequestResponse({ description: 'Identificador de disciplina inválido.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem acessar esta operação.' })
    @ApiNotFoundResponse({ description: 'Disciplina não encontrada ou inativa.' })
    adicionarDisciplina(
        @Body() body: AdicionarDisciplinaDto,
        @Req() request: RequisicaoAutenticada,
    ) {
        return this.usuariosService.adicionarDisciplina(
            request.user.id,
            request.user.funcao,
            body.disciplina_id,
        );
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Delete(':id/disciplinas/:disciplinaId')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Remover disciplina do meu perfil' })
    @ApiParam({ name: 'id', type: Number, example: 12 })
    @ApiParam({ name: 'disciplinaId', type: Number, example: 3 })
    @ApiOkResponse({ description: 'Vínculo com a disciplina removido.', schema: { example: { disciplina_id: 3 } } })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem acessar esta operação.' })
    @ApiNotFoundResponse({ description: 'Disciplina não encontrada na lista do usuário.' })
    removerDisciplina(
        @Param('disciplinaId', ParseIntPipe) disciplinaId: number,
        @Req() request: RequisicaoAutenticada,
    ) {
        return this.usuariosService.removerDisciplina(
            request.user.id,
            request.user.funcao,
            disciplinaId,
        );
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Patch(':id')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Desativar usuário', description: 'Desativa a conta indicada. Um administrador não pode desativar a própria conta.' })
    @ApiParam({ name: 'id', type: Number, example: 12 })
    @ApiOkResponse({ description: 'Conta desativada.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação ou a própria conta foi informada.' })
    @ApiNotFoundResponse({ description: 'Usuário não encontrado.' })
    desativarUsuario(
        @Param('id', ParseIntPipe) id: number,
        @Req() request: RequisicaoAutenticada,
    ) {
        if (request.user.id === id) {
            throw new ForbiddenException(
                'Não é permitido desativar a própria conta.',
            );
        }

        return this.usuariosService.desativarUsuario(id);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Patch(':id/admin')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Conceder perfil de administrador', description: 'Concede privilégios administrativos ao usuário informado.' })
    @ApiParam({ name: 'id', type: Number, example: 12 })
    @ApiOkResponse({ description: 'Privilégio administrativo concedido.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Usuário não encontrado.' })
    tornarAdmin(@Param('id', ParseIntPipe) id: number) {
        return this.usuariosService.tornarAdmin(id)
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Get()
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Listar usuários', description: 'Lista os usuários cadastrados, sem expor hashes de senha.' })
    @ApiOkResponse({ description: 'Lista de usuários cadastrados.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação.' })
    listarUsuarios() {
        return this.usuariosService.listarUsuarios()
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Get('email/:email')
    @ApiBearerAuth('JWT-auth')
    @ApiOperation({ summary: 'Buscar usuário por e-mail' })
    @ApiParam({ name: 'email', type: String, example: 'ana@ifrn.edu.br' })
    @ApiOkResponse({ description: 'Dados do usuário encontrado.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Usuário não encontrado.' })
    buscarUsuario(@Param('email') email: string) {
        return this.usuariosService.buscarUsuario(email)
    }
}
