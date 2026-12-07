/*
  Página inicial pública da Clínica Elegance.
  Landing page de alta conversão para clínica de estética, conectada ao catálogo de procedimentos.
*/
import { Component, type OnInit, inject, signal } from '@angular/core'
import { Router } from '@angular/router'
import type { Procedimento } from '../../../models/Procedimento'
import { repositorioProcedimentos } from '../../../repositories/local-storage/repositorios'
import { formatarPreco } from '../../../utils/moeda'
import { BotaoComponent } from '../../componentes/botao.component'
import { CartaoComponent } from '../../componentes/cartao.component'
import { TituloSecaoComponent } from '../../componentes/titulo-secao.component'

@Component({
  selector: 'ce-pagina-fundacao',
  imports: [BotaoComponent, CartaoComponent, TituloSecaoComponent],
  template: `
    <div class="landing">
      <nav class="navegacao" aria-label="Navegação principal">
        <div class="container navConteudo">
          <a class="marca" href="#inicio">
            <span class="simbolo" aria-hidden="true">E</span>
            Clínica Elegance
          </a>

          <div class="links">
            <a href="#tratamentos">Tratamentos</a>
            <a href="#jornada">Como funciona</a>
            <a href="#sobre">Diferenciais</a>
            <a href="#depoimentos">Depoimentos</a>
            <a href="#faq">Dúvidas</a>
          </div>

          <ce-botao (click)="acessarDemonstracao()">Agendar avaliação</ce-botao>
        </div>
      </nav>

      <main id="inicio">
        <section class="hero">
          <div class="container heroConteudo">
            <div class="heroTexto">
              <span class="selo">Estética Avançada &amp; Bem-Estar</span>
              <h1 class="heroTitulo">
                Resultados naturais e seguros para realçar a sua beleza
              </h1>
              <p class="heroSubtitulo">
                Protocolos personalizados de estética facial e corporal, conduzidos por
                profissionais especializados em um ambiente acolhedor e organizado.
              </p>

              <ul class="heroBeneficios">
                <li>Avaliação individualizada antes de cada procedimento</li>
                <li>Técnicas modernas com foco em naturalidade e conforto</li>
                <li>Agendamento online prático com acompanhamento completo</li>
              </ul>

              <div class="heroAcoes">
                <ce-botao (click)="acessarDemonstracao()">Quero agendar minha avaliação</ce-botao>
                <a class="linkSecundario" href="#tratamentos">Ver tratamentos</a>
              </div>
            </div>

            <div class="heroImagemWrap">
              <img
                class="heroImagem"
                src="assets/hero.png"
                alt="Ambiente acolhedor da Clínica Elegance"
              />
              <div class="heroBadge">
                <strong>Atendimento humanizado</strong>
                <span>Protocolos sob medida para cada cliente</span>
              </div>
            </div>
          </div>
        </section>

        <section class="faixaMetricas" aria-label="Destaques da clínica">
          <div class="container metricasGrid">
            <div class="metricaItem">
              <strong>+1.500</strong>
              <span>Atendimentos realizados</span>
            </div>
            <div class="metricaItem">
              <strong>4,9 ★</strong>
              <span>Avaliação das clientes</span>
            </div>
            <div class="metricaItem">
              <strong>100%</strong>
              <span>Protocolos personalizados</span>
            </div>
            <div class="metricaItem">
              <strong>Online</strong>
              <span>Agendamento e anamnese</span>
            </div>
          </div>
        </section>

        <section id="tratamentos" class="secao">
          <div class="container">
            <ce-titulo-secao
              titulo="Nossos tratamentos"
              descricao="Conheça os procedimentos disponíveis no catálogo da Clínica Elegance."
              nivel="secao"
            />

            <div class="grade">
              @for (item of tratamentos(); track item.id) {
                <ce-cartao [titulo]="item.nome">
                  @if (item.imagem) {
                    <img class="iconeTratamento" [src]="item.imagem" [alt]="item.nome" />
                  } @else {
                    <div class="imagemVazia" aria-hidden="true">{{ item.nome }}</div>
                  }
                  <p class="textoCartao">{{ item.descricao }}</p>
                  <div class="rodapeCard">
                    <p class="duracao">
                      {{ item.duracaoMinutos }} min · {{ formatarPreco(item.precoCentavos) }}
                    </p>
                    <button type="button" class="botaoCard" (click)="acessarDemonstracao()">
                      Agendar
                    </button>
                  </div>
                </ce-cartao>
              }
            </div>
          </div>
        </section>

        <section id="jornada" class="secao secaoAlternada">
          <div class="container">
            <ce-titulo-secao
              titulo="Como funciona seu atendimento"
              descricao="Um processo simples, transparente e pensado para a sua segurança."
              nivel="secao"
            />

            <div class="passosGrid">
              @for (passo of passos; track passo.numero) {
                <div class="passoCard">
                  <span class="passoNumero">{{ passo.numero }}</span>
                  <h3>{{ passo.titulo }}</h3>
                  <p>{{ passo.descricao }}</p>
                </div>
              }
            </div>
          </div>
        </section>

        <section id="sobre" class="secao">
          <div class="container sobreConteudo">
            <div>
              <ce-titulo-secao
                titulo="Cuidado, organização e confiança"
                descricao="Cada atendimento começa com uma avaliação individualizada para respeitar as necessidades da sua pele e do seu corpo."
                nivel="secao"
              />
              <p class="textoSobre">
                Na Clínica Elegance, unimos técnicas modernas, produtos de alta performance e
                prontuário digital organizado para oferecer uma experiência tranquila do primeiro
                contato ao pós-procedimento.
              </p>
            </div>

            <ul class="diferenciais">
              @for (dif of diferenciais; track dif.titulo) {
                <li class="diferencialItem">
                  <strong>{{ dif.titulo }}</strong>
                  <span>{{ dif.descricao }}</span>
                </li>
              }
            </ul>
          </div>
        </section>

        <section id="depoimentos" class="secao secaoAlternada">
          <div class="container">
            <ce-titulo-secao
              titulo="O que nossas clientes dizem"
              descricao="Relatos de quem já vivenciou os cuidados da Clínica Elegance."
              nivel="secao"
            />

            <div class="grade">
              @for (dep of depoimentos; track dep.nome) {
                <ce-cartao [titulo]="dep.nome">
                  <p class="estrelas" aria-label="Avaliação 5 de 5 estrelas">★★★★★</p>
                  <p class="textoCartao">"{{ dep.texto }}"</p>
                  <p class="procedimentoDepoimento">{{ dep.procedimento }}</p>
                </ce-cartao>
              }
            </div>
          </div>
        </section>

        <section id="faq" class="secao">
          <div class="container faqContainer">
            <ce-titulo-secao
              titulo="Dúvidas frequentes"
              descricao="Respostas rápidas sobre avaliação, agendamentos e procedimentos."
              nivel="secao"
            />

            <div class="faqLista">
              @for (item of faq; track item.pergunta) {
                <details class="faqItem">
                  <summary>{{ item.pergunta }}</summary>
                  <p>{{ item.resposta }}</p>
                </details>
              }
            </div>
          </div>
        </section>

        <section class="secao ctaFinal">
          <div class="container ctaConteudo">
            <h2>Pronta para agendar seu momento de cuidado?</h2>
            <p>
              Acesse nossa plataforma para escolher o melhor horário ou conhecer o sistema
              demonstrativo da clínica.
            </p>
            <ce-botao (click)="acessarDemonstracao()">Acessar agendamento</ce-botao>
          </div>
        </section>
      </main>

      <footer id="contato" class="rodape">
        <div class="container rodapeConteudo">
          <div>
            <div class="marcaRodape">Clínica Elegance</div>
            <p>Av. das Palmeiras, 420 · Jardim Europa</p>
            <p>Seg a Sex, 08h às 19h · Sáb, 08h às 13h</p>
          </div>

          <div class="rodapeContato">
            <p>WhatsApp: (11) 99999-0000</p>
            <p>contato&#64;clinicaelegance.com.br</p>
            <button type="button" class="linkSistema" (click)="acessarDemonstracao()">
              Acesso ao sistema demonstrativo
            </button>
          </div>
        </div>
        <p class="rodapeAviso">Ambiente demonstrativo · Nenhum dado real é utilizado.</p>
      </footer>
    </div>
  `,
  styleUrl: '../../../pages/publico/PaginaFundacao.css',
})
export class PaginaFundacaoComponent implements OnInit {
  private readonly router = inject(Router)

  readonly tratamentos = signal<Procedimento[]>([])

  readonly passos = [
    {
      numero: '01',
      titulo: 'Avaliação personalizada',
      descricao: 'Você escolhe o melhor horário e preenche sua anamnese com segurança.',
    },
    {
      numero: '02',
      titulo: 'Protocolo sob medida',
      descricao: 'Nossa equipe indica o procedimento ideal para os seus objetivos.',
    },
    {
      numero: '03',
      titulo: 'Acompanhamento contínuo',
      descricao: 'Histórico organizado e orientações claras para manter os resultados.',
    },
  ]

  readonly diferenciais = [
    {
      titulo: 'Avaliação personalizada',
      descricao: 'Anamnese detalhada antes de cada protocolo.',
    },
    {
      titulo: 'Equipe especializada',
      descricao: 'Profissionais qualificados e em atualização constante.',
    },
    {
      titulo: 'Agendamento prático',
      descricao: 'Escolha de horários e acompanhamento pelo portal do cliente.',
    },
  ]

  readonly depoimentos = [
    {
      nome: 'Mariana Silva',
      texto: 'Ambiente impecável e atendimento muito atencioso. Minha pele mudou já na primeira sessão.',
      procedimento: 'Limpeza de Pele Profunda',
    },
    {
      nome: 'Camila Ferreira',
      texto: 'Adoro a pontualidade e o cuidado em cada detalhe. Saio sempre renovada.',
      procedimento: 'Drenagem Linfática',
    },
    {
      nome: 'Juliana Costa',
      texto: 'Agendar pelo sistema foi super rápido e a avaliação me deixou muito segura.',
      procedimento: 'Revitalização Facial',
    },
  ]

  readonly faq = [
    {
      pergunta: 'Como funciona a primeira avaliação?',
      resposta:
        'Na primeira consulta, analisamos seu histórico, objetivos e características da pele para recomendar o protocolo mais adequado.',
    },
    {
      pergunta: 'Posso agendar diretamente pelo site?',
      resposta:
        'Sim! Basta clicar em "Agendar avaliação" para acessar o portal do cliente, escolher o procedimento e o horário disponível.',
    },
    {
      pergunta: 'Os procedimentos têm tempo de recuperação?',
      resposta:
        'A maioria dos nossos protocolos permite retorno imediato às atividades, com orientações simples de cuidado.',
    },
  ]

  async ngOnInit(): Promise<void> {
    this.tratamentos.set(await repositorioProcedimentos.listarAtivos())
  }

  formatarPreco(precoCentavos: number): string {
    return formatarPreco(precoCentavos)
  }

  // Abre a tela de login simulada.
  acessarDemonstracao(): void {
    void this.router.navigateByUrl('/entrar')
  }
}
