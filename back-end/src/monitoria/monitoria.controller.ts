import { Delete, Body, Controller, Get, Patch, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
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
import { funcaoUsuario } from 'src/generated/prisma/enums';
import { Roles } from '../auth/decorators/roles.decorator';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { CancelarMonitoriaDto } from './dtos/cancelar-monitoria.dto';
import { CriarMonitoriaDto } from './dtos/criar-monitoria.dto';
import { MonitoriaService } from './monitoria.service';
import type { RequisicaoAutenticada } from 'src/auth/types/requisicao-autenticada.type';

@ApiTags('Monitorias')
@ApiBearerAuth('JWT-auth')
@Controller('monitorias')
export class MonitoriaController {
    constructor(private readonly monitoriaService: MonitoriaService) { }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Monitor)
    @Post()
    @ApiOperation({ summary: 'Agendar monitoria', description: 'Cria uma sessão de monitoria para uma solicitação. Disponível para usuários com função Monitor.' })
    @ApiBody({ type: CriarMonitoriaDto })
    @ApiCreatedResponse({ description: 'Monitoria agendada com sucesso.' })
    @ApiBadRequestResponse({ description: 'Dados inválidos, horários incompatíveis ou modalidade sem os dados obrigatórios.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Solicitação não encontrada ou indisponível.' })
    criar(@Body() body: CriarMonitoriaDto, @Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.criar(body, request.user.id);
    }

    @Post(':id/participantes')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @ApiOperation({ summary: 'Entrar em uma monitoria', description: 'Adiciona o usuário autenticado como participante da monitoria.' })
    @ApiParam({ name: 'id', type: Number, example: 15 })
    @ApiCreatedResponse({ description: 'Participação registrada.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem participar.' })
    @ApiNotFoundResponse({ description: 'Monitoria não encontrada ou indisponível.' })
    entrarNaMonitoria(@Param('id', ParseIntPipe) id: number, @Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.entrarNaMonitoria(id, request.user.id);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get()
    @ApiOperation({ summary: 'Listar monitorias', description: 'Lista as monitorias visíveis ao usuário autenticado conforme sua função.' })
    @ApiOkResponse({ description: 'Lista de monitorias.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    listar(@Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.listar(request.user.id, request.user.funcao);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get('disponiveis')
    @ApiOperation({ summary: 'Listar monitorias disponíveis', description: 'Consulta monitorias abertas para participação.' })
    @ApiOkResponse({ description: 'Lista de monitorias disponíveis.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    listarDisponiveis(@Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.listarDisponiveis(request.user.id);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @Get(':id')
    @ApiOperation({ summary: 'Consultar monitoria por identificador' })
    @ApiParam({ name: 'id', type: Number, example: 15 })
    @ApiOkResponse({ description: 'Detalhes da monitoria e dados relacionados.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Monitoria não encontrada ou sem acesso.' })
    buscarPorId(@Param('id', ParseIntPipe) id: number, @Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.buscarPorId(id, request.user.id, request.user.funcao);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Monitor)
    @Patch(':id/concluir')
    @ApiOperation({ summary: 'Concluir monitoria', description: 'Marca como concluída uma monitoria conduzida pelo monitor autenticado.' })
    @ApiParam({ name: 'id', type: Number, example: 15 })
    @ApiOkResponse({ description: 'Monitoria concluída.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Monitoria não encontrada.' })
    concluir(@Param('id', ParseIntPipe) id: number, @Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.concluir(id, request.user.id);
    }

    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Monitor)
    @Patch(':id/cancelar')
    @ApiOperation({ summary: 'Cancelar monitoria', description: 'Cancela uma monitoria e registra a justificativa informada.' })
    @ApiParam({ name: 'id', type: Number, example: 15 })
    @ApiBody({ type: CancelarMonitoriaDto })
    @ApiOkResponse({ description: 'Monitoria cancelada.' })
    @ApiBadRequestResponse({ description: 'Justificativa ausente ou operação incompatível com o estado da monitoria.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Monitoria não encontrada.' })
    cancelar(@Param('id', ParseIntPipe) id: number, @Body() body: CancelarMonitoriaDto, @Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.cancelar(id, request.user.id, request.user.funcao, body.justificativa);
    }

    @Delete(':id/participantes')
    @UseGuards(JwtAuthGuard, RolesGuard)
    @Roles(funcaoUsuario.Aluno, funcaoUsuario.Monitor)
    @ApiOperation({ summary: 'Sair de uma monitoria', description: 'Remove a participação do usuário autenticado na monitoria.' })
    @ApiParam({ name: 'id', type: Number, example: 15 })
    @ApiOkResponse({ description: 'Participação removida.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas alunos e monitores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Participação ou monitoria não encontrada.' })
    sairDaMonitoria(@Param('id', ParseIntPipe) id: number, @Req() request: RequisicaoAutenticada) {
        return this.monitoriaService.sairDaMonitoria(id, request.user.id);
    }
}
