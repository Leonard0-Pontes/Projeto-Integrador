import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MonitoriaModule } from './monitoria/monitoria.module';
import { DisciplinaModule } from './disciplina/disciplina.module';
import { UsuarioModule } from './usuario/usuario.module';
import { SolicitacaoModule } from './solicitacao/solicitacao.module';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from "./prisma/prisma.module";
import { DashboardModule } from './dashboard/dashboard.module';
import { CacheModule } from './cache/cache.module';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),
    MonitoriaModule,
    DisciplinaModule,
    UsuarioModule,
    SolicitacaoModule,
    AuthModule,
    PrismaModule,
    DashboardModule,
    CacheModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
