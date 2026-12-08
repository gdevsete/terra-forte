/* Catálogo Campo Forte Agro. Reajuste de 2,5% nos preços de venda e de referência. */
window.PRODUTOS = [
  {
    id: "arame-farpado-500m", nome: "Arame Farpado Belgo Motto", preco: 209.00, precoOriginal: 255.00,
    descricao: "Arame farpado galvanizado em rolo de 500 metros, indicado para cercamento de propriedades rurais, pastos e fazendas.",
    imagem: "https://agrotechgrupo.pages.dev/assets/belgomotto.webp",
    imagens: ["https://agrotechgrupo.pages.dev/assets/belgomotto.webp"],
    categoria: "Arames", subcategoria: "Farpado", marca: "Belgo", unidade: "por rolo",
    specs: { Tipo: "Farpado", Comprimento: "500 m", Bitola: "1,60 mm", Marca: "Belgo" }, estoque: true
  },
  {
    id: "arame-liso-kg", nome: "Arame Liso Belgo Z-700", preco: 389.00, precoOriginal: 458.00,
    descricao: "Arame ovalado galvanizado de alta resistência, indicado para cercas rurais e contenção de animais em terrenos planos ou acidentados.",
    imagem: "https://agrotechgrupo.pages.dev/assets/z700.webp",
    imagens: ["https://agrotechgrupo.pages.dev/assets/z700.webp"],
    categoria: "Arames", subcategoria: "Liso", marca: "Belgo", unidade: "por rolo",
    specs: { Tipo: "Liso ovalado", Comprimento: "1.000 m", Modelo: "Z-700", Marca: "Belgo" }, estoque: true
  },
  {
    id: "arame-ovalado-1000m", nome: "Arame Farpado Belgo Fortte", preco: 219.00, precoOriginal: 274.00,
    descricao: "Arame farpado galvanizado Belgo Fortte com torção alternada, indicado para cercamento rural.",
    imagem: "https://agrotechgrupo.pages.dev/assets/belgofortte.webp",
    imagens: ["https://agrotechgrupo.pages.dev/assets/belgofortte.webp"],
    categoria: "Arames", subcategoria: "Farpado", marca: "Belgo", unidade: "por rolo",
    specs: { Tipo: "Farpado", Comprimento: "500 m", Bitola: "1,60 mm", Marca: "Belgo Fortte" }, estoque: true
  },
  {
    id: "arame-liso-ovalado", nome: "Arame Liso Gerdau Ovalado", preco: 409.00, precoOriginal: 487.00,
    descricao: "Arame liso ovalado galvanizado para cercas rurais, com rolo de 1.000 metros.",
    imagem: "https://agrotechgrupo.pages.dev/assets/gerdauoval.jpg",
    imagens: ["https://agrotechgrupo.pages.dev/assets/gerdauoval.jpg"],
    categoria: "Arames", subcategoria: "Ovalado", marca: "Gerdau", unidade: "por rolo",
    specs: { Tipo: "Liso ovalado", Comprimento: "1.000 m", Marca: "Gerdau" }, estoque: true
  },
  ...[
    {kg: 3, original: 105.00, preco: 68.25},
    {kg: 5, original: 152.00, preco: 98.80},
    {kg: 10, original: 272.00, preco: 176.80},
    {kg: 20, original: 544.00, preco: 353.60},
    {kg: 25, original: 680.00, preco: 442.00},
    {kg: 100, original: 2599.00, preco: 1689.35}
  ].map(function(v) {
    const img1 = "https://cdn.awsli.com.br/600x450/2759/2759452/produto/326379021/mg12-paredaomg5-xaraes-z8krlz7sag.png";
    const img2 = "https://cdn.awsli.com.br/1200x900/2759/2759452/produto/326379021/paredao-mg12-lkx9hsqgsy.jpeg";
    return {
      id: "sementes-mg12-paredao-incrustada-" + v.kg + "kg",
      nome: "Sementes de Capim MG12 Paredão Incrustada - " + v.kg + " kg",
      preco: v.preco, precoOriginal: v.original,
      descricao: "Sementes de capim MG12 Paredão incrustadas, indicadas para formação de pastagens e produção de forragem para bovinos de corte e leite. Recomendadas para solos de alta fertilidade e uso em pastejo direto ou silagem.",
      imagem: img1, imagens: [img1, img2], categoria: "Sementes", subcategoria: "Capim para pastagem", marca: "AgroJão", unidade: "por embalagem",
      specs: { "Peso da embalagem": v.kg + " kg", "Nome científico": "Panicum maximum", "Sinonímia": "Megathyrsus maximus", "Cultivar": "MG12 Paredão", "Solo recomendado": "Alta fertilidade", "Utilização": "Pastejo direto e silagem", "Produção de forragem": "30 a 35 t/ha/ano de matéria seca", "Proteína na matéria seca": "10 a 16%", "Altura da planta": "1,80 a 2,00 m", "Digestibilidade in vitro": "55 a 59%", "Ciclo vegetativo": "Perene", "Tolerância à seca": "Alta", "Tolerância ao frio": "Média", "Manejo inicial": "Pastejo entre 80 e 90 cm; saída entre 20 e 25 cm" },
      estoque: true, urlFornecedor: "https://www.agrojao.com.br/sementes-mg12-paredao-incrustada"
    };
  }),
  {
    id: "lona-silagem-18x50-200micras", nome: "Lona para Silagem Preta e Branca 200 Micras 18 x 50 m Reforçada", preco: 2644.92, precoOriginal: 4069.11,
    descricao: "Lona agrícola preta e branca de 200 micras, tamanho 18 x 50 m. A face branca reflete parte da luz solar e a face preta bloqueia a passagem de luz. Indicada para silagem, coberturas e proteção de materiais. Produto multicamadas com proteção UV e garantia informada de 12 meses.",
    imagem: "https://images.tcdn.com.br/img/img_prod/1398971/lona_para_silagem_preta_e_branca_200_micras_18x50m_reforcada_1899_1_b7ab26d138f555a62151ac4a6006112d.jpg",
    imagens: ["https://images.tcdn.com.br/img/img_prod/1398971/lona_para_silagem_preta_e_branca_200_micras_18x50m_reforcada_1899_1_b7ab26d138f555a62151ac4a6006112d.jpg", "https://images.tcdn.com.br/img/img_prod/1398971/lona_para_silagem_preta_e_branca_200_micras_18x50m_reforcada_1899_2_39026a78b74908269c30acd7f65ec0ae.jpg"],
    categoria: "Silagem", subcategoria: "Lonas agrícolas", marca: "Azul Pack", unidade: "por lona",
    specs: { Medida: "18 x 50 m", Espessura: "200 micras", Cores: "Preta e branca", Proteção: "UV e barreira de luz", Garantia: "12 meses" }, estoque: true,
    urlFornecedor: "https://www.agricolashop.com.br/lonas-e-filmes/silagem/lona-para-silagem-preta-e-branca-200-micras-18x50m-reforcada"
  },
  {
    id: "mangueira-gotejamento-netafim-1000m", nome: "Mangueira de Irrigação Streamline Netafim 1,60 L/h 20 cm - 1.000 m", preco: 331.46, precoOriginal: 509.94,
    descricao: "Tubo gotejador Streamline X com vazão de 1,60 L/h e emissores espaçados a cada 20 cm. A superfície com ranhuras foi projetada para reduzir danos durante instalação, uso e recolhimento.",
    imagem: "https://down-br.img.susercontent.com/file/sg-11134201-7reo9-m9074a4s7d7t24",
    imagens: ["https://down-br.img.susercontent.com/file/sg-11134201-7reo9-m9074a4s7d7t24"],
    categoria: "Irrigação", subcategoria: "Gotejamento", marca: "Netafim", unidade: "por bobina",
    specs: { Vazão: "1,60 L/h", Espaçamento: "20 cm", Comprimento: "1.000 m", "Diâmetro nominal": "16 mm", Espessura: "0,20 mm (8 mil)", "Pressão máxima de trabalho": "1,2 bar", "Pressão máxima de lavagem": "1,4 bar", Certificação: "ISO 9241" }, estoque: true,
    urlFornecedor: "https://www.instaagro.com/mangueira-irrigac-o-streamline-netafim-16080-1-60-l-h-20cm-1000m"
  },
  {
    id: "fertilizante-ruralphos-premium-20l", nome: "Fertilizante Líquido Foliar Ruralphós Premium - Galão 20 L", preco: 2210.00, precoOriginal: 3400.00,
    descricao: "Fertilizante foliar mineral misto líquido Ruralphós Premium em galão de 20 litros. Produto destinado à nutrição de culturas agrícolas. Confira a recomendação e as instruções de uso no rótulo e na ficha técnica do fabricante antes da aplicação.",
    imagem: "https://static.wixstatic.com/media/4dc0f0_6d0cc2577b0d487d9f0aaf697752b1ee~mv2.png/v1/fill/w_516%2Ch_516%2Cal_c%2Clg_1%2Cq_85%2Cenc_avif%2Cquality_auto/4dc0f0_6d0cc2577b0d487d9f0aaf697752b1ee~mv2.png",
    imagens: ["https://static.wixstatic.com/media/4dc0f0_6d0cc2577b0d487d9f0aaf697752b1ee~mv2.png/v1/fill/w_516%2Ch_516%2Cal_c%2Clg_1%2Cq_85%2Cenc_avif%2Cquality_auto/4dc0f0_6d0cc2577b0d487d9f0aaf697752b1ee~mv2.png"],
    categoria: "Fertilizantes", subcategoria: "Fertilizante foliar", marca: "Ruralphós", unidade: "por galão de 20 L",
    specs: { Volume: "20 litros", Tipo: "Fertilizante foliar mineral misto líquido", Marca: "Ruralphós Premium", "Preço de referência": "A partir de R$ 3.400,00 na página informada" }, estoque: true,
    urlFornecedor: "https://agrotake.com.br/produtos/fertilizante-liquido-foliar-ruralphos-premium-galao-de-20-litros-a95fcb8e"
  },
  {
    id: "herbicida-roundup-original-mais-20l", nome: "Herbicida Roundup Original Mais - 20 L", preco: 650.00, precoOriginal: 1000.00,
    descricao: "Herbicida à base de glifosato indicado para controle de plantas daninhas conforme registro, bula e recomendação técnica do produto. Utilize somente de acordo com as instruções oficiais do fabricante e a legislação aplicável.",
    imagem: "https://interno3.1.rtcagro.com.br/php/uploads/arquivo_pjedegxvmlhdajgzedtwfsmrgwzcjgydktwkopbb.png",
    imagens: ["https://interno3.1.rtcagro.com.br/php/uploads/arquivo_pjedegxvmlhdajgzedtwfsmrgwzcjgydktwkopbb.png"],
    categoria: "Defensivos", subcategoria: "Herbicidas", marca: "Roundup", unidade: "por galão de 20 L",
    specs: { Volume: "20 litros", "Ingrediente informado": "Glifosato", Finalidade: "Controle de plantas daninhas", "Uso seguro": "Seguir a bula e o rótulo do produto" }, estoque: true,
    urlFornecedor: "https://agrotake.com.br/produtos/herbicida-roundup-original-mais-20l-glifosato-para-controle-de-plantas-daninhas-fb5e3ba9"
  },
  {
    id: "grampo-cerca-belgo-1kg", nome: "Grampo para Cerca Belgo 1/9 - 1 kg", preco: 11.69, precoOriginal: 17.98,
    descricao: "Embalagem de grampos Belgo para fixação de arames em cercas e estruturas de madeira.",
    imagem: "https://cocamarstore.vtexassets.com/arquivos/ids/161867-800-800?aspect=true&height=800&v=638022082072730000&width=800",
    imagens: ["https://cocamarstore.vtexassets.com/arquivos/ids/161867-800-800?aspect=true&height=800&v=638022082072730000&width=800"],
    categoria: "Cercas", subcategoria: "Grampos", marca: "Belgo", unidade: "por embalagem",
    specs: { Tipo: "Grampo para cerca", Bitola: "1/9", Peso: "1 kg", Marca: "Belgo" }, estoque: true,
    urlFornecedor: "https://www.lojacocamar.com.br/grampo-para-cerca-1-9-1kg-belgo-gerdau/p?idsku=3999"
  },
  {
    id: "tela-galinheiro-acerosid-180x50", nome: "Tela Galinheiro Galvanizada Acerosid 1,80 x 50 m", preco: 200.72, precoOriginal: 308.80,
    descricao: "Tela hexagonal de arame galvanizado para cercas e galinheiros. O revestimento galvanizado ajuda a resistir à corrosão.",
    imagem: "https://cdn.ferramentaskennedy.com.br/storage/kennedy/1000/tela-galinheiro-galvanizada-hexagonal-50m-x-180m-acerosid17807143379410700.avif",
    imagens: ["https://cdn.ferramentaskennedy.com.br/storage/kennedy/1000/tela-galinheiro-galvanizada-hexagonal-50m-x-180m-acerosid17807143379410700.avif"],
    categoria: "Cercas", subcategoria: "Tela para galinheiro", marca: "Acerosid", unidade: "por rolo",
    specs: { Comprimento: "50 m", Altura: "1,80 m", Material: "Fio de ferro galvanizado", Malha: "Hexagonal, 2 polegadas", Fio: "Calibre 23", Aplicação: "Cercas e galinheiros" }, estoque: true,
    urlFornecedor: "https://www.ferramentaskennedy.com.br/tela-galinheiro-galvanizado-2x23-180x50m-acerosid-479845/p"
  },
  {
    id: "tela-galinheiro-belgo-150x50", nome: "Tela para Galinheiro Belgo 1,50 x 50 m", preco: 206.12, precoOriginal: 317.10,
    descricao: "Tela galvanizada Belgo em rolo de 50 metros e 1,50 metro de altura, indicada para cercamentos de galinheiros e áreas para aves.",
    imagem: "https://cocamarstore.vtexassets.com/arquivos/ids/169299-800-800?aspect=true&height=800&v=638606239143500000&width=800",
    imagens: ["https://cocamarstore.vtexassets.com/arquivos/ids/169299-800-800?aspect=true&height=800&v=638606239143500000&width=800"],
    categoria: "Cercas", subcategoria: "Tela para galinheiro", marca: "Belgo", unidade: "por rolo",
    specs: { Comprimento: "50 m", Altura: "1,50 m", Marca: "Belgo", Aplicação: "Galinheiros e cercamentos de aves" }, estoque: true,
    urlFornecedor: "https://www.lojacocamar.com.br/tela-para-galinheiro-150-x-50mt-belgo/p?idsku=3651"
  },
  {
    id: "pulverizador-ss20b-20l", nome: "Pulverizador Elétrico SS-20B 2 em 1 - 20 L", preco: 289.25, precoOriginal: 445.00,
    descricao: "Pulverizador costal de 20 litros com funcionamento elétrico a bateria e opção manual. A página do fornecedor informa bateria recarregável de 12 V, pressão máxima de 5,5 bar e kit com cinco bicos e reparo.",
    imagem: "https://images.tcdn.com.br/img/img_prod/723200/pulverizador_ss_20b_2_em_1_a_bateria_e_manual_20_l_1_20260915132305_2b1968a53c81.jpg",
    imagens: ["https://images.tcdn.com.br/img/img_prod/723200/pulverizador_ss_20b_2_em_1_a_bateria_e_manual_20_l_1_20260915132305_2b1968a53c81.jpg"],
    categoria: "Pulverização", subcategoria: "Pulverizadores", marca: "Agrosis / Brudden", unidade: "por unidade",
    specs: { Capacidade: "20 L", Alimentação: "Bateria recarregável 12 V e operação manual", "Pressão máxima informada": "5,5 bar", Acessórios: "5 bicos e kit de reparo", Peso: "5,8 kg" }, estoque: true,
    urlFornecedor: "https://www.portaldaterra.com.br/pulverizadores/pulverizador-eletrico/pulverizador-ss-20b"
  },
  {
    id: "rocadeira-toyama-tbc43h", nome: "Roçadeira Lateral Toyama TBC43H 42,7 cc 1,7 HP", preco: 579.08, precoOriginal: 890.89,
    descricao: "Roçadeira lateral a gasolina com guidão ergonômico, motor 2 tempos e partida retrátil manual. Acompanha lâmina de três pontas, carretel de nylon, kit de ferramentas e recipiente misturador de combustível.",
    imagem: "https://img.lojadomecanico.com.br/IMAGENS/33/781/77010/Rocadeira-Lateral-a-Gasolina-com-Guidao--toyama-tbc43h1.JPG",
    imagens: ["https://img.lojadomecanico.com.br/IMAGENS/33/781/77010/Rocadeira-Lateral-a-Gasolina-com-Guidao--toyama-tbc43h1.JPG"],
    categoria: "Máquinas", subcategoria: "Roçadeiras", marca: "Toyama", unidade: "por unidade",
    specs: { Motor: "2 tempos", Cilindrada: "42,7 cc", Potência: "1,7 HP / 1,25 kW", Combustível: "Gasolina + óleo 2T", "Capacidade do tanque": "1,2 L", Partida: "Retrátil manual", Garantia: "3 meses" }, estoque: true,
    urlFornecedor: "https://www.lojadomecanico.com.br/produto/77010/33/781/rocadeira-lateral-a-gasolina-tbc43h-com-guidao-ergonomico-427cc-17hp-toyama-300-016/153/"
  },
  {
    id: "alambrado-malha3-fio12-20x1m", nome: "Alambrado Galvanizado Malha 3 pol. Fio 12 - 20 x 1,00 m", preco: 426.67, precoOriginal: 656.42,
    descricao: "Tela alambrado galvanizada em malha losangular, indicada para cercamentos residenciais, rurais, industriais e áreas esportivas. O rolo tem 20 metros de comprimento e 1 metro de altura.",
    imagem: "https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_76_20mm_fio_2_75_mm_25x1_00m_883_1_9b3ec2b9cd74035418c207f197b68f85.jpeg",
    imagens: ["https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_76_20mm_fio_2_75_mm_25x1_00m_883_1_9b3ec2b9cd74035418c207f197b68f85.jpeg"],
    categoria: "Cercas", subcategoria: "Alambrado galvanizado", marca: "Catumbi Telas", unidade: "por rolo",
    specs: { Malha: "3 pol. (aprox. 80 x 80 mm)", Fio: "12 BWG / 2,77 mm", Altura: "1,00 m", Comprimento: "20 m", Material: "Aço galvanizado", Formato: "Losangular" }, estoque: true,
    urlFornecedor: "https://www.catumbitelas.com.br/telas/alambrado-galvanizado-malha-76-20mm-fio-2-75-mm-25x1-00m"
  },
  {
    id: "alambrado-malha3-fio12-20x2m", nome: "Alambrado Galvanizado Malha 3 pol. Fio 12 - 20 x 2,00 m", preco: 852.67, precoOriginal: 1311.80,
    descricao: "Tela alambrado galvanizada em malha losangular, indicada para cercamentos residenciais, rurais, industriais e áreas esportivas. O rolo tem 20 metros de comprimento e 2 metros de altura.",
    imagem: "https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_76_20mm_fio_2_75_mm_25x1_00m_885_1_9b3ec2b9cd74035418c207f197b68f85.jpeg",
    imagens: ["https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_76_20mm_fio_2_75_mm_25x1_00m_885_1_9b3ec2b9cd74035418c207f197b68f85.jpeg"],
    categoria: "Cercas", subcategoria: "Alambrado galvanizado", marca: "Catumbi Telas", unidade: "por rolo",
    specs: { Malha: "3 pol. (aprox. 80 x 80 mm)", Fio: "12 BWG / 2,77 mm", Altura: "2,00 m", Comprimento: "20 m", Material: "Aço galvanizado", Formato: "Losangular" }, estoque: true,
    urlFornecedor: "https://www.catumbitelas.com.br/telas/alambrado-galvanizado-malha-76-20mm-fio-2-75-mm-25x1-00m-885"
  },
  {
    id: "alambrado-malha25-fio14-20x2m", nome: "Alambrado Galvanizado Malha 2½ pol. Fio 14 - 20 x 2,00 m", preco: 814.62, precoOriginal: 1253.26,
    descricao: "Tela alambrado galvanizada com malha losangular de aproximadamente 64 mm, fio 14, em rolo fechado de 20 metros. Indicada para cercamentos residenciais, rurais, industriais e esportivos.",
    imagem: "https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_63_50_mm_fio_2_11_mm_25x2_00m_875_1_9b3ec2b9cd74035418c207f197b68f85.jpeg",
    imagens: ["https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_63_50_mm_fio_2_11_mm_25x2_00m_875_1_9b3ec2b9cd74035418c207f197b68f85.jpeg"],
    categoria: "Cercas", subcategoria: "Alambrado galvanizado", marca: "Catumbi Telas", unidade: "por rolo",
    specs: { Malha: "2½ pol. (aprox. 64 x 64 mm)", Fio: "14 BWG / 2,11 mm", Altura: "2,00 m", Comprimento: "20 m", Material: "Aço galvanizado", Formato: "Losangular" }, estoque: true,
    urlFornecedor: "https://www.catumbitelas.com.br/telas/alambrado-galvanizado-malha-63-50-mm-fio-2-11-mm-25x2-00m"
  },
  {
    id: "alambrado-malha25-fio14-20x15m", nome: "Alambrado Galvanizado Malha 2½ pol. Fio 14 - 20 x 1,50 m", preco: 610.95, precoOriginal: 939.93,
    descricao: "Tela alambrado galvanizada com malha losangular de aproximadamente 64 mm, fio 14, em rolo fechado de 20 metros. Indicada para cercamentos residenciais, rurais, industriais e esportivos.",
    imagem: "https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_63_50_mm_fio_2_11_mm_25x1_50m_873_1_9b3ec2b9cd74035418c207f197b68f85.jpeg",
    imagens: ["https://images.tcdn.com.br/img/img_prod/1200936/alambrado_galvanizado_malha_63_50_mm_fio_2_11_mm_25x1_50m_873_1_9b3ec2b9cd74035418c207f197b68f85.jpeg"],
    categoria: "Cercas", subcategoria: "Alambrado galvanizado", marca: "Catumbi Telas", unidade: "por rolo",
    specs: { Malha: "2½ pol. (aprox. 64 x 64 mm)", Fio: "14 BWG / 2,11 mm", Altura: "1,50 m", Comprimento: "20 m", Material: "Aço galvanizado", Formato: "Losangular" }, estoque: true,
    urlFornecedor: "https://www.catumbitelas.com.br/telas/alambrado-galvanizado-malha-63-50-mm-fio-2-11-mm-25x1-50m"
  }
];

window.PRODUTOS.forEach(function(produto) {
  produto.preco = Math.round(produto.preco * 1.025 * 100) / 100;
  produto.precoOriginal = Math.round(produto.precoOriginal * 1.025 * 100) / 100;
});

// Imagens remotas podem sair do ar; use um fallback local para nunca deixar os cards em branco.
window.PRODUTO_PLACEHOLDER = "assets/placeholder.svg";
