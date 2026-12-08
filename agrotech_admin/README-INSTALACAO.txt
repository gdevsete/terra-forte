# Campo Forte Agro — catálogo, pedidos e painel

## O que foi adicionado
- `produto.html?id=...`: página individual para cada produto.
- `pedido.html?produto=...`: formulário completo de pedido.
- `api/pedidos.php`: grava os pedidos no MySQL.
- `api/admin-pedidos.php`: lista e altera status dos pedidos, protegido por sessão.
- `api/login.php` e `api/logout.php`: autenticação do administrador.
- `admin/index.php`: painel com busca, filtros, resumo, dados completos e botões WhatsApp/telefone.
- `database.sql`: estrutura do banco.

## Instalação
1. Crie um banco MySQL e execute `database.sql`.
2. Crie um usuário MySQL com acesso ao banco.
3. Crie `api/config.local.php` (esse arquivo é ignorado pelo Git) e configure nele os dados privados:
   ```php
   <?php
   define('DB_HOST', 'localhost');
   define('DB_NAME', 'NOME_DO_BANCO');
   define('DB_USER', 'USUARIO_DO_BANCO');
   define('DB_PASS', 'SENHA_DO_BANCO');
   define('ADMIN_USER', 'USUARIO_ADMIN');
   define('ADMIN_PASSWORD_HASH', 'HASH_DA_SENHA');
   define('META_CAPI_ACCESS_TOKEN', 'TOKEN_NOVO_DA_META');
   ```
4. Gere o hash da senha PHP com:
   `php -r "echo password_hash('SUA_SENHA', PASSWORD_DEFAULT), PHP_EOL;"`
5. Cole o hash em `ADMIN_PASSWORD_HASH`. Para configurar valores por variável de ambiente, use os mesmos nomes.
6. Envie os arquivos para a hospedagem mantendo as pastas `api`, `admin`, `css`, `js` e os HTML.
7. Abra `/admin/`.

## Importante
O painel só funciona corretamente em hospedagem com PHP + MySQL. Não coloque a senha do banco no JavaScript.

### Imagens dos produtos
O pacote mantém as referências `assets/...` usadas pelo seu `produtos.js`. Copie também a pasta `assets` do projeto original para a raiz do site, mantendo os mesmos nomes dos arquivos.

### Credenciais de produção
O pacote não inclui senhas ou tokens privados. Gere uma senha administrativa e um token novo da Meta para produção. Não envie `config.local.php` ao GitHub.

## V3
A página individual agora exibe automaticamente a seção 'Outros Produtos' antes do rodapé, ocultando o produto que está sendo visualizado.

## V4 — identidade visual Campo Forte Agro
A identidade visual foi renovada; o hero atual utiliza a foto local assets/campo-forte-soja.jpg. Atribuição e licença estão no fim deste arquivo.

## V4 — catálogo redesenhado
A página inicial foi redesenhada para um visual mais premium e responsivo, com hero, busca, filtros por categoria, badges de desconto/estoque, cards modernos e CTA de WhatsApp. Os dados continuam vindo de js/produtos.js.

## V5 — identidade visual padronizada
As páginas produto.html e pedido.html foram refeitas para usar o mesmo cabeçalho, marca, tipografia, cores e componentes do index.html. O formulário de pedido foi redesenhado para desktop e celular, e a confirmação do pedido mantém a mensagem de contato do vendedor.

## V6 — preenchimento automático por CEP
O formulário de pedido agora consulta o CEP no ViaCEP e preenche automaticamente endereço/logradouro, bairro, cidade e estado. O cliente pode revisar ou alterar os campos antes de enviar.


V8: database.sql corrigido para importação dentro do banco já criado pela Hostinger; não cria nem seleciona um banco sem o prefixo da conta.

## V9 — Meta Pixel + Conversions API
- Pixel ID instalado nas páginas públicas index.html, produto.html e pedido.html.
- Eventos: PageView, ViewContent, InitiateCheckout e Lead após o pedido ser salvo.
- Lead também é enviado pelo servidor via Conversions API usando o mesmo event_id para deduplicação.
- O token fica somente em `api/config.local.php` ou no ambiente do servidor; nunca é inserido em HTML ou JavaScript.
- Requer PHP cURL para CAPI. Se cURL estiver indisponível, o Pixel do navegador continua funcionando.
- Teste em Gerenciador de Eventos > Testar eventos antes de anunciar.
- Segurança: tokens antigos devem ser revogados no Gerenciador de Eventos; configure o token novo somente em `api/config.local.php` ou no ambiente do servidor.

Nota de implantação: confira as configurações privadas no servidor antes de ativar pedidos ou a Conversions API em produção.

V10 - Catálogo de sementes MG12 Paredão
- Foram adicionadas seis opções de embalagem: 3 kg, 5 kg, 10 kg, 20 kg, 25 kg e 100 kg.
- Os preços promocionais foram calculados com 35% de desconto sobre os preços de referência da página AgroJão.
- As imagens do produto são carregadas a partir do CDN da página de origem; por isso, o navegador precisa de acesso à internet para exibi-las.
- Confira os preços e a correspondência peso/preço na origem antes de publicar, pois o conteúdo textual extraído da página não associa explicitamente cada preço a cada peso.


ATUALIZAÇÃO V11 — CATÁLOGO AMPLIADO
- Mantidos os 4 produtos de arame e as 6 opções de sementes MG12 Paredão.
- Adicionados 13 produtos: lona para silagem, tubo gotejador Netafim, Ruralphós Premium, Roundup Original Mais, grampos Belgo, duas telas para galinheiro, pulverizador SS-20B, roçadeira Toyama e quatro configurações de alambrado Catumbi.
- Preços promocionais dos novos produtos calculados com 35% de desconto sobre o preço de referência cadastrado.
- Os filtros de categoria/subcategoria agora são gerados automaticamente a partir do catálogo.
- Imagens dos produtos existentes foram atualizadas para URLs de imagem e foi incluída uma imagem local de fallback para evitar cards em branco caso um servidor de imagens fique indisponível.
- Algumas imagens de fornecedores externos podem mudar ou sair do ar. Os valores de Ruralphós Premium e Roundup foram cadastrados com base nos valores “a partir de” indicados nos links enviados; confirme disponibilidade e preço antes de publicar.

## Identidade visual Campo Forte Agro
- A imagem principal da plantação é `assets/campo-forte-soja.jpg`.
- Crédito: Tiago Fioreze, [PlantacaodeSoja.JPG](https://commons.wikimedia.org/wiki/File:PlantacaodeSoja.JPG), Wikimedia Commons, licença [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). A imagem é exibida com recorte responsivo no site.
