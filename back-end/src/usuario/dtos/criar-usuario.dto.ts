import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsEmail, MaxLength, MinLength, IsEnum } from 'class-validator';
import { funcaoUsuario, periodos } from 'src/generated/prisma/enums';

export class CriarUsuarioDto {
    @ApiProperty({ example: 'Ana Silva', minLength: 3, maxLength: 100 })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(100)
    nome!: string;

    @ApiProperty({ example: 'ana@ifrn.edu.br', format: 'email', maxLength: 100 })
    @IsEmail()
    @IsNotEmpty()
    @MaxLength(100)
    email!: string;

    @ApiProperty({ example: 'SenhaForte@123', minLength: 1, writeOnly: true })
    @IsString()
    @IsNotEmpty()
    senha!: string;

    @ApiProperty({ enum: funcaoUsuario, example: 'Aluno' })
    @IsEnum(funcaoUsuario)
    @IsNotEmpty()
    funcao!: funcaoUsuario;

    @ApiProperty({ example: 'Informática' })
    @IsString()
    @IsNotEmpty()
    curso!: string;

    @ApiProperty({ enum: periodos, example: 'Primeiro' })
    @IsEnum(periodos)
    @IsNotEmpty()
    periodo!: periodos;
}
