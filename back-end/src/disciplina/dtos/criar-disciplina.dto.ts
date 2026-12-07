import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CriarDisciplinaDto {
    @ApiProperty({ example: 'Banco de Dados', maxLength: 100 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nome!: string

    @ApiProperty({ example: 'BDI', maxLength: 50 })
    @IsString()
    @IsNotEmpty()
    @MaxLength(50)
    codigo!: string
}
