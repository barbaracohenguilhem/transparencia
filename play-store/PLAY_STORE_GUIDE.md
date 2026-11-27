# Publicação do Cidadão Claro na Google Play Store (Android TWA)

O **Cidadão Claro** foi arquitetado como **PWA Mobile-First + Trusted Web Activity (TWA)** — o padrão oficial do Google para publicar aplicativos Android na Google Play Store mantendo atualização instantânea de dados públicos e custo zero de infraestrutura dupla.

## Como gerar o pacote `.aab` oficial da Google Play Store em 3 comandos

1. Instale a ferramenta oficial do Google (Bubblewrap):
   ```bash
   npm i -g @bubblewrap/cli
   ```

2. Inicialize o projeto Android apontando para a URL pública do Cidadão Claro na Vercel:
   ```bash
   mkdir android-twa && cd android-twa
   bubblewrap init --manifest=https://SEU-DOMINIO.vercel.app/manifest.webmanifest
   ```
   - Package ID sugerido: `br.com.cidadaoclaro.app`
   - Nome do app: `Cidadão Claro`
   - Cor da barra de status: `#0F5132`

3. Gere o Android App Bundle (`.aab`) assinado pronto para upload no Google Play Console:
   ```bash
   bubblewrap build
   ```

4. Copie a impressão digital **SHA-256** gerada no Google Play Console (em *Configuração → Integridade do app → Assinatura de apps pelo Google Play*) e cole em `public/.well-known/assetlinks.json`. Isso remove a barra de endereço do navegador e faz o app rodar em tela cheia 100% nativo no Android!

## Checklist da Google Play Console
- Conta Google Play Developer (taxa única de US$ 25)
- Para contas pessoais novas: teste fechado com 12 testadores por 14 dias (pode usar colegas da turma de Direito do Insper!)
- Política de Privacidade: o app **não coleta nem armazena dados pessoais em servidores** (todas as preferências ficam apenas no aparelho do cidadão).
