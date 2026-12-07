import {
    Controller,
    Body,
    Get,
    Post,
    Patch,
    Param,
    ParseIntPipe,
    UseGuards,
} from '@nestjs/common';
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
import { DisciplinaService } from './disciplina.service';
import { CriarDisciplinaDto } from './dtos/criar-disciplina.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { AdminGuard } from 'src/auth/guards/admin.guard';

@ApiTags('Disciplinas')
@ApiBearerAuth('JWT-auth')
@Controller('disciplina')
export class DisciplinaController {
    constructor(private readonly disciplinaService: DisciplinaService) {}

    @UseGuards(JwtAuthGuard)
    @Get()
    @ApiOperation({ summary: 'Listar disciplinas ativas' })
    @ApiOkResponse({ description: 'Lista de disciplinas ativas.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    listar() {
        return this.disciplinaService.listar();
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Get('admin')
    @ApiOperation({ summary: 'Listar todas as disciplinas', description: 'Inclui disciplinas ativas e inativas. Operação administrativa.' })
    @ApiOkResponse({ description: 'Lista completa de disciplinas.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação.' })
    listarTodas() {
        return this.disciplinaService.listarTodas();
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Post()
    @ApiOperation({ summary: 'Cadastrar disciplina' })
    @ApiBody({ type: CriarDisciplinaDto })
    @ApiCreatedResponse({ description: 'Disciplina cadastrada com sucesso.' })
    @ApiBadRequestResponse({ description: 'Dados da disciplina inválidos.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação.' })
    criar(@Body() body: CriarDisciplinaDto) {
        return this.disciplinaService.criar(body);
    }

    @UseGuards(JwtAuthGuard, AdminGuard)
    @Patch(':id')
    @ApiOperation({ summary: 'Desativar disciplina' })
    @ApiParam({ name: 'id', type: Number, example: 3 })
    @ApiOkResponse({ description: 'Disciplina desativada.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem executar esta operação.' })
    @ApiNotFoundResponse({ description: 'Disciplina não encontrada.' })
    desativar(@Param('id', ParseIntPipe) id: number) {
        return this.disciplinaService.desativar(id);
    }
}
