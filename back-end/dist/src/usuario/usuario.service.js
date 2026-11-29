"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsuarioService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = __importStar(require("bcrypt"));
const client_1 = require("../generated/prisma/client");
let UsuarioService = class UsuarioService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async listarUsuarios() {
        return this.prisma.usuario.findMany({
            select: {
                id: true,
                nome: true,
                email: true,
                funcao: true,
                curso: true,
                periodo: true,
                is_admin: true,
                ativo: true,
                criado_em: true,
                atualizado_em: true,
            },
        });
    }
    async buscarUsuarioLogin(email) {
        return this.prisma.usuario.findUnique({
            where: { email },
        });
    }
    async buscarUsuario(email) {
        const usuario = await this.prisma.usuario.findUnique({
            where: { email },
            select: {
                id: true,
                nome: true,
                email: true,
                funcao: true,
                curso: true,
                periodo: true,
                is_admin: true,
                ativo: true,
                criado_em: true,
                atualizado_em: true,
            },
        });
        if (!usuario) {
            throw new common_1.NotFoundException('Usuário não encontrado.');
        }
        return usuario;
    }
    async buscarMeuPerfil(id) {
        const usuario = await this.prisma.usuario.findUnique({
            where: { id },
            select: {
                id: true,
                nome: true,
                email: true,
                funcao: true,
                curso: true,
                periodo: true,
            },
        });
        if (!usuario) {
            throw new common_1.NotFoundException('Usuário não encontrado.');
        }
        return usuario;
    }
    async listarDisciplinas(usuarioId, funcao) {
        const vinculos = await this.prisma.usuario_Disciplina.findMany({
            where: { usuario_id: usuarioId, funcao },
            select: {
                disciplina: {
                    select: { id: true, nome: true, codigo: true },
                },
            },
            orderBy: { disciplina_id: 'asc' },
        });
        return vinculos.map(({ disciplina }) => disciplina);
    }
    async adicionarDisciplina(usuarioId, funcao, disciplinaId) {
        const disciplina = await this.prisma.disciplinas.findFirst({
            where: { id: disciplinaId, ativo: true },
            select: { id: true },
        });
        if (!disciplina) {
            throw new common_1.NotFoundException('Disciplina não encontrada ou inativa.');
        }
        try {
            const vinculo = await this.prisma.usuario_Disciplina.upsert({
                where: {
                    usuario_id_disciplina_id: {
                        usuario_id: usuarioId,
                        disciplina_id: disciplina.id,
                    },
                },
                create: {
                    usuario_id: usuarioId,
                    disciplina_id: disciplina.id,
                    funcao,
                    ativo: true,
                    criado_em: new Date(),
                },
                update: {
                    funcao,
                    ativo: true,
                },
                select: {
                    disciplina: {
                        select: { id: true, nome: true, codigo: true },
                    },
                },
            });
            return vinculo.disciplina;
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError) {
                if (error.code === 'P2002') {
                    throw new common_1.ConflictException('Esta disciplina já está na sua lista.');
                }
                if (error.code === 'P2003') {
                    throw new common_1.BadRequestException('Usuário ou disciplina não encontrado.');
                }
            }
            throw error;
        }
    }
    async removerDisciplina(usuarioId, funcao, disciplinaId) {
        const resultado = await this.prisma.usuario_Disciplina.deleteMany({
            where: {
                usuario_id: usuarioId,
                disciplina_id: disciplinaId,
                funcao,
            },
        });
        if (resultado.count === 0) {
            throw new common_1.NotFoundException('Disciplina não encontrada na sua lista.');
        }
        return { disciplina_id: disciplinaId };
    }
    async criarNovoUsuario(dados) {
        const senhaHash = await bcrypt.hash(dados.senha, 10);
        const agora = new Date();
        try {
            return await this.prisma.usuario.create({
                data: {
                    nome: dados.nome,
                    email: dados.email,
                    senha_hash: senhaHash,
                    funcao: dados.funcao,
                    curso: dados.curso,
                    periodo: dados.periodo,
                    criado_em: agora,
                    atualizado_em: agora,
                },
                select: {
                    id: true,
                    nome: true,
                    email: true,
                    funcao: true,
                    curso: true,
                    periodo: true,
                    is_admin: true,
                    ativo: true,
                    criado_em: true,
                    atualizado_em: true,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2002') {
                throw new common_1.ConflictException("Este e-mail já está cadastrado.");
            }
            throw error;
        }
    }
    async tornarAdmin(id) {
        try {
            return await this.prisma.usuario.update({
                where: { id },
                data: {
                    is_admin: true,
                    atualizado_em: new Date(),
                },
                select: {
                    id: true,
                    nome: true,
                    email: true,
                    is_admin: true,
                    atualizado_em: true,
                },
            });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException("Usuário não encontrado.");
            }
            throw error;
        }
    }
};
exports.UsuarioService = UsuarioService;
exports.UsuarioService = UsuarioService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], UsuarioService);
//# sourceMappingURL=usuario.service.js.map