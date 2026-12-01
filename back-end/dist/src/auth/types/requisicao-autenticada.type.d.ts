import { funcaoUsuario } from "../../generated/prisma/enums";
export type RequisicaoAutenticada = {
    user: {
        id: number;
        funcao: funcaoUsuario;
    };
};
