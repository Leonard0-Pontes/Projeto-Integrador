import { ApiProperty } from '@nestjs/swagger';
import { funcaoUsuario, periodos } from 'src/generated/prisma/enums';

export class PerfilAutenticadoDto {
  @ApiProperty({ example: 12 })
  id!: number;

  @ApiProperty({ example: 'Ana Silva' })
  nome!: string;

  @ApiProperty({ example: 'ana@ifrn.edu.br', format: 'email' })
  email!: string;

  @ApiProperty({ enum: funcaoUsuario, example: 'Aluno' })
  funcao!: funcaoUsuario;

  @ApiProperty({ example: 'Informática' })
  curso!: string;

  @ApiProperty({ enum: periodos, example: 'Quarto' })
  periodo!: periodos;
}
