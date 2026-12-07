import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, Min } from 'class-validator';

export class AdicionarDisciplinaDto {
  @ApiProperty({ example: 3, minimum: 1, description: 'Identificador da disciplina.' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  disciplina_id!: number;
}
