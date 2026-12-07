import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CancelarMonitoriaDto {
    @ApiProperty({ example: 'Imprevisto pessoal.', maxLength: 300 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(300)
    justificativa!: string;
}
