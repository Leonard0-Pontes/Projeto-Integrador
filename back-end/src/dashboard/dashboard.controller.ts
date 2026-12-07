import { Controller, Get, UseGuards } from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiForbiddenResponse,
    ApiOkResponse,
    ApiOperation,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';

@ApiTags('Dashboard')
@ApiBearerAuth('JWT-auth')
@Controller('dashboard')
@UseGuards(JwtAuthGuard, AdminGuard)
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('indicadores')
    @ApiOperation({ summary: 'Consultar indicadores do dashboard', description: 'Retorna indicadores gerais, atendimentos dos últimos dez dias e as solicitações mais recentes.' })
    @ApiOkResponse({ description: 'Indicadores do dashboard.' })
    @ApiUnauthorizedResponse({ description: 'Token ausente, inválido ou expirado.' })
    @ApiForbiddenResponse({ description: 'Apenas administradores podem consultar o dashboard.' })
    async getIndicadores() {
        return this.dashboardService.getIndicadores();
    }
}
