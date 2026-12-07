import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsMilitaryTime, IsDateString, IsOptional, MaxLength, IsUrl, IsIn, IsEnum } from 'class-validator';
import { modalidadePref, statusMonitor } from 'src/generated/prisma/enums';

export class AtualizarMonitoriaDto {
    @ApiPropertyOptional({ example: '2026-12-15', format: 'date' })
    @IsDateString()
    @IsOptional()
    @MaxLength(10)
    data?: string

    @ApiPropertyOptional({ example: '14:00', pattern: '^([01]\d|2[0-3]):[0-5]\d$' })
    @IsString()
    @IsOptional()
    @IsMilitaryTime()
    horario_inicio?: string

    @ApiPropertyOptional({ example: '15:00', pattern: '^([01]\d|2[0-3]):[0-5]\d$' })
    @IsString()
    @IsOptional()
    @IsMilitaryTime()
    horario_fim?: string

    @ApiPropertyOptional({ enum: [modalidadePref.Presencial, modalidadePref.Online], example: 'Presencial' })
    @IsIn([modalidadePref.Presencial, modalidadePref.Online])
    @IsOptional()
    modalidade!: modalidadePref;

    @ApiPropertyOptional({ example: 'https://meet.google.com/abc-defg-hij', format: 'url' })
    @IsUrl()
    @IsOptional()
    link?: string;

    @ApiPropertyOptional({ enum: statusMonitor, example: 'Marcada' })
    @IsEnum(statusMonitor)
    @IsOptional()
    status?: statusMonitor

    @ApiPropertyOptional({ example: 'Monitoria cancelada por indisponibilidade.', maxLength: 300 })
    @IsString()
    @IsOptional()
    @MaxLength(300)
    justificativa?: string
}
