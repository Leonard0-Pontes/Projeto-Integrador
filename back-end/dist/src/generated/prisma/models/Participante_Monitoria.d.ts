import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type Participante_MonitoriaModel = runtime.Types.Result.DefaultSelection<Prisma.$Participante_MonitoriaPayload>;
export type AggregateParticipante_Monitoria = {
    _count: Participante_MonitoriaCountAggregateOutputType | null;
    _avg: Participante_MonitoriaAvgAggregateOutputType | null;
    _sum: Participante_MonitoriaSumAggregateOutputType | null;
    _min: Participante_MonitoriaMinAggregateOutputType | null;
    _max: Participante_MonitoriaMaxAggregateOutputType | null;
};
export type Participante_MonitoriaAvgAggregateOutputType = {
    monitoria_id: number | null;
    aluno_id: number | null;
};
export type Participante_MonitoriaSumAggregateOutputType = {
    monitoria_id: number | null;
    aluno_id: number | null;
};
export type Participante_MonitoriaMinAggregateOutputType = {
    monitoria_id: number | null;
    aluno_id: number | null;
    ativo: boolean | null;
    criado_em: Date | null;
};
export type Participante_MonitoriaMaxAggregateOutputType = {
    monitoria_id: number | null;
    aluno_id: number | null;
    ativo: boolean | null;
    criado_em: Date | null;
};
export type Participante_MonitoriaCountAggregateOutputType = {
    monitoria_id: number;
    aluno_id: number;
    ativo: number;
    criado_em: number;
    _all: number;
};
export type Participante_MonitoriaAvgAggregateInputType = {
    monitoria_id?: true;
    aluno_id?: true;
};
export type Participante_MonitoriaSumAggregateInputType = {
    monitoria_id?: true;
    aluno_id?: true;
};
export type Participante_MonitoriaMinAggregateInputType = {
    monitoria_id?: true;
    aluno_id?: true;
    ativo?: true;
    criado_em?: true;
};
export type Participante_MonitoriaMaxAggregateInputType = {
    monitoria_id?: true;
    aluno_id?: true;
    ativo?: true;
    criado_em?: true;
};
export type Participante_MonitoriaCountAggregateInputType = {
    monitoria_id?: true;
    aluno_id?: true;
    ativo?: true;
    criado_em?: true;
    _all?: true;
};
export type Participante_MonitoriaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Participante_MonitoriaWhereInput;
    orderBy?: Prisma.Participante_MonitoriaOrderByWithRelationInput | Prisma.Participante_MonitoriaOrderByWithRelationInput[];
    cursor?: Prisma.Participante_MonitoriaWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Participante_MonitoriaCountAggregateInputType;
    _avg?: Participante_MonitoriaAvgAggregateInputType;
    _sum?: Participante_MonitoriaSumAggregateInputType;
    _min?: Participante_MonitoriaMinAggregateInputType;
    _max?: Participante_MonitoriaMaxAggregateInputType;
};
export type GetParticipante_MonitoriaAggregateType<T extends Participante_MonitoriaAggregateArgs> = {
    [P in keyof T & keyof AggregateParticipante_Monitoria]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateParticipante_Monitoria[P]> : Prisma.GetScalarType<T[P], AggregateParticipante_Monitoria[P]>;
};
export type Participante_MonitoriaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Participante_MonitoriaWhereInput;
    orderBy?: Prisma.Participante_MonitoriaOrderByWithAggregationInput | Prisma.Participante_MonitoriaOrderByWithAggregationInput[];
    by: Prisma.Participante_MonitoriaScalarFieldEnum[] | Prisma.Participante_MonitoriaScalarFieldEnum;
    having?: Prisma.Participante_MonitoriaScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Participante_MonitoriaCountAggregateInputType | true;
    _avg?: Participante_MonitoriaAvgAggregateInputType;
    _sum?: Participante_MonitoriaSumAggregateInputType;
    _min?: Participante_MonitoriaMinAggregateInputType;
    _max?: Participante_MonitoriaMaxAggregateInputType;
};
export type Participante_MonitoriaGroupByOutputType = {
    monitoria_id: number;
    aluno_id: number;
    ativo: boolean;
    criado_em: Date;
    _count: Participante_MonitoriaCountAggregateOutputType | null;
    _avg: Participante_MonitoriaAvgAggregateOutputType | null;
    _sum: Participante_MonitoriaSumAggregateOutputType | null;
    _min: Participante_MonitoriaMinAggregateOutputType | null;
    _max: Participante_MonitoriaMaxAggregateOutputType | null;
};
export type GetParticipante_MonitoriaGroupByPayload<T extends Participante_MonitoriaGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Participante_MonitoriaGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Participante_MonitoriaGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Participante_MonitoriaGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Participante_MonitoriaGroupByOutputType[P]>;
}>>;
export type Participante_MonitoriaWhereInput = {
    AND?: Prisma.Participante_MonitoriaWhereInput | Prisma.Participante_MonitoriaWhereInput[];
    OR?: Prisma.Participante_MonitoriaWhereInput[];
    NOT?: Prisma.Participante_MonitoriaWhereInput | Prisma.Participante_MonitoriaWhereInput[];
    monitoria_id?: Prisma.IntFilter<"Participante_Monitoria"> | number;
    aluno_id?: Prisma.IntFilter<"Participante_Monitoria"> | number;
    ativo?: Prisma.BoolFilter<"Participante_Monitoria"> | boolean;
    criado_em?: Prisma.DateTimeFilter<"Participante_Monitoria"> | Date | string;
    monitoria?: Prisma.XOR<Prisma.MonitoriaScalarRelationFilter, Prisma.MonitoriaWhereInput>;
    aluno?: Prisma.XOR<Prisma.UsuarioScalarRelationFilter, Prisma.UsuarioWhereInput>;
};
export type Participante_MonitoriaOrderByWithRelationInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    criado_em?: Prisma.SortOrder;
    monitoria?: Prisma.MonitoriaOrderByWithRelationInput;
    aluno?: Prisma.UsuarioOrderByWithRelationInput;
};
export type Participante_MonitoriaWhereUniqueInput = Prisma.AtLeast<{
    monitoria_id_aluno_id?: Prisma.Participante_MonitoriaMonitoria_idAluno_idCompoundUniqueInput;
    AND?: Prisma.Participante_MonitoriaWhereInput | Prisma.Participante_MonitoriaWhereInput[];
    OR?: Prisma.Participante_MonitoriaWhereInput[];
    NOT?: Prisma.Participante_MonitoriaWhereInput | Prisma.Participante_MonitoriaWhereInput[];
    monitoria_id?: Prisma.IntFilter<"Participante_Monitoria"> | number;
    aluno_id?: Prisma.IntFilter<"Participante_Monitoria"> | number;
    ativo?: Prisma.BoolFilter<"Participante_Monitoria"> | boolean;
    criado_em?: Prisma.DateTimeFilter<"Participante_Monitoria"> | Date | string;
    monitoria?: Prisma.XOR<Prisma.MonitoriaScalarRelationFilter, Prisma.MonitoriaWhereInput>;
    aluno?: Prisma.XOR<Prisma.UsuarioScalarRelationFilter, Prisma.UsuarioWhereInput>;
}, "monitoria_id_aluno_id">;
export type Participante_MonitoriaOrderByWithAggregationInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    criado_em?: Prisma.SortOrder;
    _count?: Prisma.Participante_MonitoriaCountOrderByAggregateInput;
    _avg?: Prisma.Participante_MonitoriaAvgOrderByAggregateInput;
    _max?: Prisma.Participante_MonitoriaMaxOrderByAggregateInput;
    _min?: Prisma.Participante_MonitoriaMinOrderByAggregateInput;
    _sum?: Prisma.Participante_MonitoriaSumOrderByAggregateInput;
};
export type Participante_MonitoriaScalarWhereWithAggregatesInput = {
    AND?: Prisma.Participante_MonitoriaScalarWhereWithAggregatesInput | Prisma.Participante_MonitoriaScalarWhereWithAggregatesInput[];
    OR?: Prisma.Participante_MonitoriaScalarWhereWithAggregatesInput[];
    NOT?: Prisma.Participante_MonitoriaScalarWhereWithAggregatesInput | Prisma.Participante_MonitoriaScalarWhereWithAggregatesInput[];
    monitoria_id?: Prisma.IntWithAggregatesFilter<"Participante_Monitoria"> | number;
    aluno_id?: Prisma.IntWithAggregatesFilter<"Participante_Monitoria"> | number;
    ativo?: Prisma.BoolWithAggregatesFilter<"Participante_Monitoria"> | boolean;
    criado_em?: Prisma.DateTimeWithAggregatesFilter<"Participante_Monitoria"> | Date | string;
};
export type Participante_MonitoriaCreateInput = {
    ativo?: boolean;
    criado_em: Date | string;
    monitoria: Prisma.MonitoriaCreateNestedOneWithoutParticipantesInput;
    aluno: Prisma.UsuarioCreateNestedOneWithoutParticipantes_monitoriaInput;
};
export type Participante_MonitoriaUncheckedCreateInput = {
    monitoria_id: number;
    aluno_id: number;
    ativo?: boolean;
    criado_em: Date | string;
};
export type Participante_MonitoriaUpdateInput = {
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    monitoria?: Prisma.MonitoriaUpdateOneRequiredWithoutParticipantesNestedInput;
    aluno?: Prisma.UsuarioUpdateOneRequiredWithoutParticipantes_monitoriaNestedInput;
};
export type Participante_MonitoriaUncheckedUpdateInput = {
    monitoria_id?: Prisma.IntFieldUpdateOperationsInput | number;
    aluno_id?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaCreateManyInput = {
    monitoria_id: number;
    aluno_id: number;
    ativo?: boolean;
    criado_em: Date | string;
};
export type Participante_MonitoriaUpdateManyMutationInput = {
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaUncheckedUpdateManyInput = {
    monitoria_id?: Prisma.IntFieldUpdateOperationsInput | number;
    aluno_id?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaListRelationFilter = {
    every?: Prisma.Participante_MonitoriaWhereInput;
    some?: Prisma.Participante_MonitoriaWhereInput;
    none?: Prisma.Participante_MonitoriaWhereInput;
};
export type Participante_MonitoriaOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type Participante_MonitoriaMonitoria_idAluno_idCompoundUniqueInput = {
    monitoria_id: number;
    aluno_id: number;
};
export type Participante_MonitoriaCountOrderByAggregateInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    criado_em?: Prisma.SortOrder;
};
export type Participante_MonitoriaAvgOrderByAggregateInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
};
export type Participante_MonitoriaMaxOrderByAggregateInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    criado_em?: Prisma.SortOrder;
};
export type Participante_MonitoriaMinOrderByAggregateInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
    ativo?: Prisma.SortOrder;
    criado_em?: Prisma.SortOrder;
};
export type Participante_MonitoriaSumOrderByAggregateInput = {
    monitoria_id?: Prisma.SortOrder;
    aluno_id?: Prisma.SortOrder;
};
export type Participante_MonitoriaCreateNestedManyWithoutAlunoInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput> | Prisma.Participante_MonitoriaCreateWithoutAlunoInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyAlunoInputEnvelope;
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
};
export type Participante_MonitoriaUncheckedCreateNestedManyWithoutAlunoInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput> | Prisma.Participante_MonitoriaCreateWithoutAlunoInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyAlunoInputEnvelope;
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
};
export type Participante_MonitoriaUpdateManyWithoutAlunoNestedInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput> | Prisma.Participante_MonitoriaCreateWithoutAlunoInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput[];
    upsert?: Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutAlunoInput | Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutAlunoInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyAlunoInputEnvelope;
    set?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    disconnect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    delete?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    update?: Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutAlunoInput | Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutAlunoInput[];
    updateMany?: Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutAlunoInput | Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutAlunoInput[];
    deleteMany?: Prisma.Participante_MonitoriaScalarWhereInput | Prisma.Participante_MonitoriaScalarWhereInput[];
};
export type Participante_MonitoriaUncheckedUpdateManyWithoutAlunoNestedInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput> | Prisma.Participante_MonitoriaCreateWithoutAlunoInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutAlunoInput[];
    upsert?: Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutAlunoInput | Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutAlunoInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyAlunoInputEnvelope;
    set?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    disconnect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    delete?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    update?: Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutAlunoInput | Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutAlunoInput[];
    updateMany?: Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutAlunoInput | Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutAlunoInput[];
    deleteMany?: Prisma.Participante_MonitoriaScalarWhereInput | Prisma.Participante_MonitoriaScalarWhereInput[];
};
export type Participante_MonitoriaCreateNestedManyWithoutMonitoriaInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput> | Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyMonitoriaInputEnvelope;
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
};
export type Participante_MonitoriaUncheckedCreateNestedManyWithoutMonitoriaInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput> | Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyMonitoriaInputEnvelope;
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
};
export type Participante_MonitoriaUpdateManyWithoutMonitoriaNestedInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput> | Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput[];
    upsert?: Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutMonitoriaInput | Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutMonitoriaInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyMonitoriaInputEnvelope;
    set?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    disconnect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    delete?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    update?: Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutMonitoriaInput | Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutMonitoriaInput[];
    updateMany?: Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutMonitoriaInput | Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutMonitoriaInput[];
    deleteMany?: Prisma.Participante_MonitoriaScalarWhereInput | Prisma.Participante_MonitoriaScalarWhereInput[];
};
export type Participante_MonitoriaUncheckedUpdateManyWithoutMonitoriaNestedInput = {
    create?: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput> | Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput[] | Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput[];
    connectOrCreate?: Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput | Prisma.Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput[];
    upsert?: Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutMonitoriaInput | Prisma.Participante_MonitoriaUpsertWithWhereUniqueWithoutMonitoriaInput[];
    createMany?: Prisma.Participante_MonitoriaCreateManyMonitoriaInputEnvelope;
    set?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    disconnect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    delete?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    connect?: Prisma.Participante_MonitoriaWhereUniqueInput | Prisma.Participante_MonitoriaWhereUniqueInput[];
    update?: Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutMonitoriaInput | Prisma.Participante_MonitoriaUpdateWithWhereUniqueWithoutMonitoriaInput[];
    updateMany?: Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutMonitoriaInput | Prisma.Participante_MonitoriaUpdateManyWithWhereWithoutMonitoriaInput[];
    deleteMany?: Prisma.Participante_MonitoriaScalarWhereInput | Prisma.Participante_MonitoriaScalarWhereInput[];
};
export type Participante_MonitoriaCreateWithoutAlunoInput = {
    ativo?: boolean;
    criado_em: Date | string;
    monitoria: Prisma.MonitoriaCreateNestedOneWithoutParticipantesInput;
};
export type Participante_MonitoriaUncheckedCreateWithoutAlunoInput = {
    monitoria_id: number;
    ativo?: boolean;
    criado_em: Date | string;
};
export type Participante_MonitoriaCreateOrConnectWithoutAlunoInput = {
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    create: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput>;
};
export type Participante_MonitoriaCreateManyAlunoInputEnvelope = {
    data: Prisma.Participante_MonitoriaCreateManyAlunoInput | Prisma.Participante_MonitoriaCreateManyAlunoInput[];
    skipDuplicates?: boolean;
};
export type Participante_MonitoriaUpsertWithWhereUniqueWithoutAlunoInput = {
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    update: Prisma.XOR<Prisma.Participante_MonitoriaUpdateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedUpdateWithoutAlunoInput>;
    create: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutAlunoInput>;
};
export type Participante_MonitoriaUpdateWithWhereUniqueWithoutAlunoInput = {
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateWithoutAlunoInput, Prisma.Participante_MonitoriaUncheckedUpdateWithoutAlunoInput>;
};
export type Participante_MonitoriaUpdateManyWithWhereWithoutAlunoInput = {
    where: Prisma.Participante_MonitoriaScalarWhereInput;
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateManyMutationInput, Prisma.Participante_MonitoriaUncheckedUpdateManyWithoutAlunoInput>;
};
export type Participante_MonitoriaScalarWhereInput = {
    AND?: Prisma.Participante_MonitoriaScalarWhereInput | Prisma.Participante_MonitoriaScalarWhereInput[];
    OR?: Prisma.Participante_MonitoriaScalarWhereInput[];
    NOT?: Prisma.Participante_MonitoriaScalarWhereInput | Prisma.Participante_MonitoriaScalarWhereInput[];
    monitoria_id?: Prisma.IntFilter<"Participante_Monitoria"> | number;
    aluno_id?: Prisma.IntFilter<"Participante_Monitoria"> | number;
    ativo?: Prisma.BoolFilter<"Participante_Monitoria"> | boolean;
    criado_em?: Prisma.DateTimeFilter<"Participante_Monitoria"> | Date | string;
};
export type Participante_MonitoriaCreateWithoutMonitoriaInput = {
    ativo?: boolean;
    criado_em: Date | string;
    aluno: Prisma.UsuarioCreateNestedOneWithoutParticipantes_monitoriaInput;
};
export type Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput = {
    aluno_id: number;
    ativo?: boolean;
    criado_em: Date | string;
};
export type Participante_MonitoriaCreateOrConnectWithoutMonitoriaInput = {
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    create: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput>;
};
export type Participante_MonitoriaCreateManyMonitoriaInputEnvelope = {
    data: Prisma.Participante_MonitoriaCreateManyMonitoriaInput | Prisma.Participante_MonitoriaCreateManyMonitoriaInput[];
    skipDuplicates?: boolean;
};
export type Participante_MonitoriaUpsertWithWhereUniqueWithoutMonitoriaInput = {
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    update: Prisma.XOR<Prisma.Participante_MonitoriaUpdateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedUpdateWithoutMonitoriaInput>;
    create: Prisma.XOR<Prisma.Participante_MonitoriaCreateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedCreateWithoutMonitoriaInput>;
};
export type Participante_MonitoriaUpdateWithWhereUniqueWithoutMonitoriaInput = {
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateWithoutMonitoriaInput, Prisma.Participante_MonitoriaUncheckedUpdateWithoutMonitoriaInput>;
};
export type Participante_MonitoriaUpdateManyWithWhereWithoutMonitoriaInput = {
    where: Prisma.Participante_MonitoriaScalarWhereInput;
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateManyMutationInput, Prisma.Participante_MonitoriaUncheckedUpdateManyWithoutMonitoriaInput>;
};
export type Participante_MonitoriaCreateManyAlunoInput = {
    monitoria_id: number;
    ativo?: boolean;
    criado_em: Date | string;
};
export type Participante_MonitoriaUpdateWithoutAlunoInput = {
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    monitoria?: Prisma.MonitoriaUpdateOneRequiredWithoutParticipantesNestedInput;
};
export type Participante_MonitoriaUncheckedUpdateWithoutAlunoInput = {
    monitoria_id?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaUncheckedUpdateManyWithoutAlunoInput = {
    monitoria_id?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaCreateManyMonitoriaInput = {
    aluno_id: number;
    ativo?: boolean;
    criado_em: Date | string;
};
export type Participante_MonitoriaUpdateWithoutMonitoriaInput = {
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    aluno?: Prisma.UsuarioUpdateOneRequiredWithoutParticipantes_monitoriaNestedInput;
};
export type Participante_MonitoriaUncheckedUpdateWithoutMonitoriaInput = {
    aluno_id?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaUncheckedUpdateManyWithoutMonitoriaInput = {
    aluno_id?: Prisma.IntFieldUpdateOperationsInput | number;
    ativo?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    criado_em?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Participante_MonitoriaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    monitoria_id?: boolean;
    aluno_id?: boolean;
    ativo?: boolean;
    criado_em?: boolean;
    monitoria?: boolean | Prisma.MonitoriaDefaultArgs<ExtArgs>;
    aluno?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["participante_Monitoria"]>;
export type Participante_MonitoriaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    monitoria_id?: boolean;
    aluno_id?: boolean;
    ativo?: boolean;
    criado_em?: boolean;
    monitoria?: boolean | Prisma.MonitoriaDefaultArgs<ExtArgs>;
    aluno?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["participante_Monitoria"]>;
export type Participante_MonitoriaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    monitoria_id?: boolean;
    aluno_id?: boolean;
    ativo?: boolean;
    criado_em?: boolean;
    monitoria?: boolean | Prisma.MonitoriaDefaultArgs<ExtArgs>;
    aluno?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["participante_Monitoria"]>;
export type Participante_MonitoriaSelectScalar = {
    monitoria_id?: boolean;
    aluno_id?: boolean;
    ativo?: boolean;
    criado_em?: boolean;
};
export type Participante_MonitoriaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"monitoria_id" | "aluno_id" | "ativo" | "criado_em", ExtArgs["result"]["participante_Monitoria"]>;
export type Participante_MonitoriaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    monitoria?: boolean | Prisma.MonitoriaDefaultArgs<ExtArgs>;
    aluno?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type Participante_MonitoriaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    monitoria?: boolean | Prisma.MonitoriaDefaultArgs<ExtArgs>;
    aluno?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type Participante_MonitoriaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    monitoria?: boolean | Prisma.MonitoriaDefaultArgs<ExtArgs>;
    aluno?: boolean | Prisma.UsuarioDefaultArgs<ExtArgs>;
};
export type $Participante_MonitoriaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Participante_Monitoria";
    objects: {
        monitoria: Prisma.$MonitoriaPayload<ExtArgs>;
        aluno: Prisma.$UsuarioPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        monitoria_id: number;
        aluno_id: number;
        ativo: boolean;
        criado_em: Date;
    }, ExtArgs["result"]["participante_Monitoria"]>;
    composites: {};
};
export type Participante_MonitoriaGetPayload<S extends boolean | null | undefined | Participante_MonitoriaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload, S>;
export type Participante_MonitoriaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<Participante_MonitoriaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Participante_MonitoriaCountAggregateInputType | true;
};
export interface Participante_MonitoriaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Participante_Monitoria'];
        meta: {
            name: 'Participante_Monitoria';
        };
    };
    findUnique<T extends Participante_MonitoriaFindUniqueArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends Participante_MonitoriaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends Participante_MonitoriaFindFirstArgs>(args?: Prisma.SelectSubset<T, Participante_MonitoriaFindFirstArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends Participante_MonitoriaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, Participante_MonitoriaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends Participante_MonitoriaFindManyArgs>(args?: Prisma.SelectSubset<T, Participante_MonitoriaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends Participante_MonitoriaCreateArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaCreateArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends Participante_MonitoriaCreateManyArgs>(args?: Prisma.SelectSubset<T, Participante_MonitoriaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends Participante_MonitoriaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, Participante_MonitoriaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends Participante_MonitoriaDeleteArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaDeleteArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends Participante_MonitoriaUpdateArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaUpdateArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends Participante_MonitoriaDeleteManyArgs>(args?: Prisma.SelectSubset<T, Participante_MonitoriaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends Participante_MonitoriaUpdateManyArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends Participante_MonitoriaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends Participante_MonitoriaUpsertArgs>(args: Prisma.SelectSubset<T, Participante_MonitoriaUpsertArgs<ExtArgs>>): Prisma.Prisma__Participante_MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$Participante_MonitoriaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends Participante_MonitoriaCountArgs>(args?: Prisma.Subset<T, Participante_MonitoriaCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Participante_MonitoriaCountAggregateOutputType> : number>;
    aggregate<T extends Participante_MonitoriaAggregateArgs>(args: Prisma.Subset<T, Participante_MonitoriaAggregateArgs>): Prisma.PrismaPromise<GetParticipante_MonitoriaAggregateType<T>>;
    groupBy<T extends Participante_MonitoriaGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: Participante_MonitoriaGroupByArgs['orderBy'];
    } : {
        orderBy?: Participante_MonitoriaGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, Participante_MonitoriaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetParticipante_MonitoriaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: Participante_MonitoriaFieldRefs;
}
export interface Prisma__Participante_MonitoriaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    monitoria<T extends Prisma.MonitoriaDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.MonitoriaDefaultArgs<ExtArgs>>): Prisma.Prisma__MonitoriaClient<runtime.Types.Result.GetResult<Prisma.$MonitoriaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    aluno<T extends Prisma.UsuarioDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UsuarioDefaultArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface Participante_MonitoriaFieldRefs {
    readonly monitoria_id: Prisma.FieldRef<"Participante_Monitoria", 'Int'>;
    readonly aluno_id: Prisma.FieldRef<"Participante_Monitoria", 'Int'>;
    readonly ativo: Prisma.FieldRef<"Participante_Monitoria", 'Boolean'>;
    readonly criado_em: Prisma.FieldRef<"Participante_Monitoria", 'DateTime'>;
}
export type Participante_MonitoriaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
};
export type Participante_MonitoriaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
};
export type Participante_MonitoriaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where?: Prisma.Participante_MonitoriaWhereInput;
    orderBy?: Prisma.Participante_MonitoriaOrderByWithRelationInput | Prisma.Participante_MonitoriaOrderByWithRelationInput[];
    cursor?: Prisma.Participante_MonitoriaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Participante_MonitoriaScalarFieldEnum | Prisma.Participante_MonitoriaScalarFieldEnum[];
};
export type Participante_MonitoriaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where?: Prisma.Participante_MonitoriaWhereInput;
    orderBy?: Prisma.Participante_MonitoriaOrderByWithRelationInput | Prisma.Participante_MonitoriaOrderByWithRelationInput[];
    cursor?: Prisma.Participante_MonitoriaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Participante_MonitoriaScalarFieldEnum | Prisma.Participante_MonitoriaScalarFieldEnum[];
};
export type Participante_MonitoriaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where?: Prisma.Participante_MonitoriaWhereInput;
    orderBy?: Prisma.Participante_MonitoriaOrderByWithRelationInput | Prisma.Participante_MonitoriaOrderByWithRelationInput[];
    cursor?: Prisma.Participante_MonitoriaWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Participante_MonitoriaScalarFieldEnum | Prisma.Participante_MonitoriaScalarFieldEnum[];
};
export type Participante_MonitoriaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.Participante_MonitoriaCreateInput, Prisma.Participante_MonitoriaUncheckedCreateInput>;
};
export type Participante_MonitoriaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.Participante_MonitoriaCreateManyInput | Prisma.Participante_MonitoriaCreateManyInput[];
    skipDuplicates?: boolean;
};
export type Participante_MonitoriaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    data: Prisma.Participante_MonitoriaCreateManyInput | Prisma.Participante_MonitoriaCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.Participante_MonitoriaIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type Participante_MonitoriaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateInput, Prisma.Participante_MonitoriaUncheckedUpdateInput>;
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
};
export type Participante_MonitoriaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateManyMutationInput, Prisma.Participante_MonitoriaUncheckedUpdateManyInput>;
    where?: Prisma.Participante_MonitoriaWhereInput;
    limit?: number;
};
export type Participante_MonitoriaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.Participante_MonitoriaUpdateManyMutationInput, Prisma.Participante_MonitoriaUncheckedUpdateManyInput>;
    where?: Prisma.Participante_MonitoriaWhereInput;
    limit?: number;
    include?: Prisma.Participante_MonitoriaIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type Participante_MonitoriaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
    create: Prisma.XOR<Prisma.Participante_MonitoriaCreateInput, Prisma.Participante_MonitoriaUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.Participante_MonitoriaUpdateInput, Prisma.Participante_MonitoriaUncheckedUpdateInput>;
};
export type Participante_MonitoriaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
    where: Prisma.Participante_MonitoriaWhereUniqueInput;
};
export type Participante_MonitoriaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.Participante_MonitoriaWhereInput;
    limit?: number;
};
export type Participante_MonitoriaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.Participante_MonitoriaSelect<ExtArgs> | null;
    omit?: Prisma.Participante_MonitoriaOmit<ExtArgs> | null;
    include?: Prisma.Participante_MonitoriaInclude<ExtArgs> | null;
};
