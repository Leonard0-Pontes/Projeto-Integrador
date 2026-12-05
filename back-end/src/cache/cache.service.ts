import { Injectable } from '@nestjs/common';

type EntradaCache<T> = {
  valor: T;
  expiraEm: number;
};

type ConsultaPendente<T> = {
  promessa: Promise<T>;
};

@Injectable()
export class CacheService {
  private readonly entradas = new Map<string, EntradaCache<unknown>>();
  private readonly consultasPendentes = new Map<
    string,
    ConsultaPendente<unknown>
  >();
  private readonly ttlPadrao = this.lerNumeroPositivo(
    process.env.CACHE_TTL_MS,
    30_000,
  );
  private readonly limiteEntradas = this.lerNumeroPositivo(
    process.env.CACHE_MAX_ENTRIES,
    1_000,
  );
  private geracao = 0;

  async obterOuCriar<T>(
    chave: string,
    buscar: () => Promise<T>,
    ttlMs = this.ttlPadrao,
  ): Promise<T> {
    const entrada = this.entradas.get(chave);

    if (entrada && entrada.expiraEm > Date.now()) {
      this.entradas.delete(chave);
      this.entradas.set(chave, entrada);
      return entrada.valor as T;
    }

    if (entrada) {
      this.entradas.delete(chave);
    }

    const consultaPendente = this.consultasPendentes.get(chave);
    if (consultaPendente) {
      return consultaPendente.promessa as Promise<T>;
    }

    const geracaoAtual = this.geracao;
    const promessa = (async () => {
      const valor = await buscar();

      if (this.geracao === geracaoAtual && ttlMs > 0) {
        this.armazenar(chave, valor, ttlMs);
      }

      return valor;
    })();

    this.consultasPendentes.set(chave, { promessa });

    try {
      return await promessa;
    } finally {
      const consultaAtual = this.consultasPendentes.get(chave);
      if (consultaAtual?.promessa === promessa) {
        this.consultasPendentes.delete(chave);
      }
    }
  }

  invalidar(chave: string): void {
    this.geracao += 1;
    this.entradas.delete(chave);
    this.consultasPendentes.delete(chave);
  }

  invalidarPorPrefixo(prefixo: string): void {
    this.geracao += 1;

    for (const chave of this.entradas.keys()) {
      if (chave.startsWith(prefixo)) {
        this.entradas.delete(chave);
      }
    }

    for (const chave of this.consultasPendentes.keys()) {
      if (chave.startsWith(prefixo)) {
        this.consultasPendentes.delete(chave);
      }
    }
  }

  limpar(): void {
    this.geracao += 1;
    this.entradas.clear();
    this.consultasPendentes.clear();
  }

  private armazenar<T>(chave: string, valor: T, ttlMs: number): void {
    this.entradas.delete(chave);
    this.entradas.set(chave, {
      valor,
      expiraEm: Date.now() + ttlMs,
    });

    while (this.entradas.size > this.limiteEntradas) {
      const chaveMaisAntiga = this.entradas.keys().next().value;
      if (chaveMaisAntiga === undefined) {
        break;
      }
      this.entradas.delete(chaveMaisAntiga);
    }
  }

  private lerNumeroPositivo(valor: string | undefined, padrao: number): number {
    const numero = Number(valor);
    return Number.isFinite(numero) && numero > 0 ? numero : padrao;
  }
}
