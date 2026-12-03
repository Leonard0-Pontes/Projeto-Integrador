import "dotenv/config";
import * as bcrypt from "bcrypt";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { PrismaClient } from "../src/generated/prisma/client";

const usuarios = [
  {
    nome: "Admin",
    email: "admin@email.com",
    senha: "PassAdmin",
    funcao: "Monitor",
    curso: "TSI",
    periodo: "Sexto",
    is_admin: true,
  },
  {
    nome: "Lucius Santos",
    email: "lucius@email.com",
    senha: "123456",
    funcao: "Monitor",
    curso: "TSI",
    periodo: "Sexto",
    is_admin: false,
  },
  {
    nome: "Ana Gabriela",
    email: "gabi@email.com",
    senha: "123456",
    funcao: "Aluno",
    curso: "TSI",
    periodo: "Primeiro",
    is_admin: false,
  },
  {
    nome: "Mario Chavez",
    email: "mario@email.com",
    senha: "123456",
    funcao: "Aluno",
    curso: "TSI",
    periodo: "Segundo",
    is_admin: false,
  },
] as const;

const disciplinas = [
  { nome: "Matemática", codigo: "MAT" },
  { nome: "Bancos de Dados", codigo: "BD" },
  { nome: "Inglês", codigo: "ING" },
  { nome: "Padrões Web", codigo: "PW" },
  { nome: "Filosofia", codigo: "FIL" },
];

async function main() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("A variável DATABASE_URL não está definida.");
  }

  const pool = new Pool({ connectionString });
  const prisma = new PrismaClient({ adapter: new PrismaPg(pool) });

  try {
    for (const usuario of usuarios) {
      const senha_hash = await bcrypt.hash(usuario.senha, 10);
      const agora = new Date();

      await prisma.usuario.upsert({
        where: { email: usuario.email },
        create: {
          nome: usuario.nome,
          email: usuario.email,
          senha_hash,
          funcao: usuario.funcao,
          curso: usuario.curso,
          periodo: usuario.periodo,
          is_admin: usuario.is_admin,
          criado_em: agora,
          atualizado_em: agora,
        },
        update: {
          nome: usuario.nome,
          senha_hash,
          funcao: usuario.funcao,
          curso: usuario.curso,
          periodo: usuario.periodo,
          is_admin: usuario.is_admin,
          ativo: true,
          atualizado_em: agora,
        },
      });
    }

    for (const disciplina of disciplinas) {
      const existente = await prisma.disciplinas.findFirst({
        where: { nome: disciplina.nome },
      });

      if (existente) {
        await prisma.disciplinas.update({
          where: { id: existente.id },
          data: {
            codigo: disciplina.codigo,
            ativo: true,
            atualizado_em: new Date(),
          },
        });
      } else {
        const agora = new Date();

        await prisma.disciplinas.create({
          data: {
            ...disciplina,
            criado_em: agora,
            atualizado_em: agora,
          },
        });
      }
    }

    console.log("Seed concluído.");
  } finally {
    await prisma.$disconnect();
    await pool.end();
  }
}

main().catch((error: unknown) => {
  console.error("Erro ao executar o seed:", error);
  process.exitCode = 1;
});