import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsOptional, IsEmail, MaxLength, MinLength, IsEnum, IsBoolean } from 'class-validator';
import { funcaoUsuario, periodos } from 'src/generated/prisma/enums';

export class AtualizarUsuarioDto {
    @ApiPropertyOptional({ example: 'Ana Silva', minLength: 3, maxLength: 100 })
    @IsString()
    @IsOptional()
    @MinLength(3)
    @MaxLength(100)
    nome?: string;

    @ApiPropertyOptional({ example: 'ana@ifrn.edu.br', format: 'email', maxLength: 100 })
    @IsEmail()
    @IsOptional()
    @MaxLength(100)
    email?: string;

    @ApiPropertyOptional({ example: 'NovaSenha@123', writeOnly: true })
    @IsString()
    @IsOptional()
    senha?: string;

    @ApiPropertyOptional({ enum: funcaoUsuario, example: 'Aluno' })
    @IsEnum(funcaoUsuario)
    @IsOptional()
    funcao?: funcaoUsuario;

    @ApiPropertyOptional({ example: 'Informática' })
    @IsString()
    @IsOptional()
    curso?: string;

    @ApiPropertyOptional({ enum: periodos, example: 'Quarto' })
    @IsEnum(periodos)
    @IsOptional()
    periodo?: periodos;

    @ApiPropertyOptional({ example: false })
    @IsBoolean()
    @IsOptional()
    isAdmin?: boolean
}
