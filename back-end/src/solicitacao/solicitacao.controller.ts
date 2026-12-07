import { Controller, Get, Param, ParseIntPipe, UseGuards, Post, Body, Req } from '@nestjs/common';
import {
    ApiBadRequestResponse,
    ApiBearerAuth,
    ApiBody,
    ApiCreatedResponse,
    ApiForbiddenResponse,
    ApiNotFoundResponse,
    ApiOkResponse,
    ApiOperation,
    ApiParam,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { SolicitacaoService } from './solicitacao.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CriarSolicitacaoDto } from './dtos/criar-solicitacao.dto';
import { funcaoUsuario } from 'src/generated/prisma/enums';
import type { RequisicaoAutenticada } from 'src/auth/types/requisicao-autenticada.type';

@ApiTags('Solicitações')
@ApiBearerAuth('JWT-auth')
@Controller('solicitacoes')
export class SolicitacaoController {
    constructor(private readonly solicitacoesService: SolicitacaoService) { }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Post()
    @ApiOperation({ summary: 'Criar solicitação de monitoria', description: 'Registra um pedido de ajuda acadêmica para uma disciplina.' })
    @ApiBody({ type: CriarSolicitacaoDto })
    @ApiCreatedResponse({ description: 'Solicitação criada com sucesso.' })
    @ApiBadRequestResponse({ description: 'Dados inválidos ou data preferida no passado.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Disciplina não encontrada ou inativa.' })
    criar(@Body() body: CriarSolicitacaoDto, @Req() request: RequisicaoAutenticada) {
        return this.solicitacoesService.criar(body, request.user.id);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get()
    @ApiOperation({ summary: 'Listar solicitações', description: 'Alunos consultam suas solicitações; monitores consultam as solicitações disponíveis.' })
    @ApiOkResponse({ description: 'Lista de solicitações.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    listar(@Req() request: RequisicaoAutenticada) {
        return this.solicitacoesService.listar(request.user.id, request.user.funcao);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get(':id')
    @ApiOperation({ summary: 'Consultar solicitação por identificador' })
    @ApiParam({ name: 'id', type: Number, example: 8 })
    @ApiOkResponse({ description: 'Dados da solicitação e informações relacionadas.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Solicitação não encontrada ou sem acesso para o usuário.' })
    buscarPorId(@Param('id', ParseIntPipe) id: number, @Req() request: RequisicaoAutenticada) {
        return this.solicitacoesService.buscarPorId(id, request.user.id, request.user.funcao);
    }
}
