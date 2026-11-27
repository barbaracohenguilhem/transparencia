# Cidadão Claro — Transparência, Direitos e Serviços Públicos em Português Simples

Aplicativo cívico **mobile-first (PWA instalável + pronto para Google Play Store via Android TWA)** criado para transformar portais da transparência, orçamentos públicos, dados do Congresso e serviços de **Município, Estado e União** em uma experiência intuitiva, acessível e compreensível para qualquer brasileiro — especialmente cidadãos com baixo letramento digital.

## O que o aplicativo entrega com dados oficiais ao vivo

1. **Preciso Resolver Algo (`Resolver`)** — 14 guias passo a passo em linguagem simples (Nova Carteira de Identidade Nacional / RG, SUS e Farmácia Popular, Buraco/Iluminação/156, Bolsa Família/CadÚnico, Meu INSS, Defensoria Pública Gratuita, Consumidor.gov/Procon, CPF, Título de Eleitor, CTPS/Seguro-Desemprego, CNH/Detran, Certidões Gratuitas, Portal da Transparência e Ouvidoria/Denúncia), com:
   - Checklist interativo de documentos necessários
   - Alerta anti-golpe para cada serviço
   - Links oficiais adaptados automaticamente ao Estado/Cidade escolhidos
   - Base legal brasileira para cada direito
2. **Dinheiro Público ao Vivo (`Dinheiro`)** — Consulta em tempo real ao **Tesouro Nacional (SICONFI — DCA Anexo I-E)** para qualquer um dos **5.570 municípios** e **27 estados** do Brasil, traduzindo rubricas técnicas em áreas do dia a dia (Saúde, Educação, Segurança, Assistência Social, Urbanismo, Transporte), gasto por morador e explicador de *Empenhado vs. Liquidado vs. Pago*.
3. **Quem Te Representa em Brasília (`Brasília`)** — Dados ao vivo da **Câmara dos Deputados** e do **Senado Federal**: todos os deputados e senadores do seu Estado, **notas fiscais reais da Cota Parlamentar (CEAP)** com link para o documento fiscal oficial, e **Projetos de Lei recentes** com acesso direto à página oficial de consulta pública.
4. **Pedir Informação pela LAI (`Pedir`)** — Gerador guiado de **Pedido Formal de Acesso à Informação** fundamentado na **CF/88 (Arts. 5º, XXXIII e 37)**, **Lei nº 12.527/2011 (LAI)** e **Lei nº 14.129/2021 (Governo Digital)**, pronto para copiar, baixar e protocolar no Fala.BR ou Ouvidoria Estadual — acompanhado do **Dicionário sem Juridiquês**.
5. **Inclusão & Acessibilidade Real** — Busca por voz (`pt-BR`), leitura em voz alta (**Web Speech API**) em cards, guias, orçamentos e petições, 3 níveis de tamanho de fonte (`A+`) e modo **Alto Contraste WCAG AAA**.

## Publicação na Google Play Store (Android TWA)
Veja o passo a passo completo em [`play-store/PLAY_STORE_GUIDE.md`](play-store/PLAY_STORE_GUIDE.md).

## Rodar localmente
```bash
npm install
npm run dev
```
