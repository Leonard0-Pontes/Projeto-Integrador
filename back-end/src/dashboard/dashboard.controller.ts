import { Controller, Get, UseGuards, Req, ForbiddenException } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('dashboard')
@UseGuards(JwtAuthGuard)
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('indicadores')
    async getIndicadores(@Req() req: any) {
        if (!req.user?.is_admin) {
            throw new ForbiddenException('Apenas administradores acessam o dashboard.');
        }
        return this.dashboardService.getIndicadores();
    }
}