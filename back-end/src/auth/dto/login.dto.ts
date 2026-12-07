import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'E-mail cadastrado na plataforma.',
    example: 'aluno@ifrn.edu.br',
    format: 'email',
  })
  email!: string;

  @ApiProperty({
    description: 'Senha da conta.',
    example: 'SenhaForte@123',
    minLength: 1,
    writeOnly: true,
  })
  senha!: string;
}
