const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Limpando banco e inserindo dados fake...');

  // Limpa na ordem certa pra não dar erro de FK
  await prisma.descarte.deleteMany();
  await prisma.pontoColeta.deleteMany();
  await prisma.categoria.deleteMany();

  // ── CATEGORIAS ────────────────────────────────────────────
  const categorias = await Promise.all([
    prisma.categoria.create({ data: { nome: 'Computadores e Notebooks', descricao: 'Desktops, laptops, mouses, teclados, webcams e acessórios de informática em geral.', icone: '💻' } }),
    prisma.categoria.create({ data: { nome: 'Celulares e Tablets',      descricao: 'Smartphones, tablets, smartwatches, fones de ouvido e carregadores.', icone: '📱' } }),
    prisma.categoria.create({ data: { nome: 'Eletrodomésticos',         descricao: 'Geladeiras, fogões, micro-ondas, máquinas de lavar, ar-condicionado e similares.', icone: '🏠' } }),
    prisma.categoria.create({ data: { nome: 'Pilhas e Baterias',        descricao: 'Pilhas alcalinas e recarregáveis, baterias de celular, power banks e nobreaks.', icone: '🔋' } }),
    prisma.categoria.create({ data: { nome: 'TVs e Monitores',          descricao: 'Televisores LCD/LED/Plasma, monitores de computador e projetores.', icone: '📺' } }),
    prisma.categoria.create({ data: { nome: 'Cabos e Periféricos',      descricao: 'Cabos USB/HDMI, impressoras, scanners, roteadores e modens.', icone: '🔌' } }),
    prisma.categoria.create({ data: { nome: 'Câmeras e Fotografia',     descricao: 'Câmeras digitais, filmadoras, drones e acessórios fotográficos.', icone: '📷' } }),
    prisma.categoria.create({ data: { nome: 'Games e Consoles',         descricao: 'Videogames, controles, headsets gamer e periféricos de jogos.', icone: '🎮' } }),
  ]);

  const [compCat, celCat, eletroCat, pilhaCat, tvCat, caboCat, camCat, gameCat] = categorias;

  // ── PONTOS DE COLETA ──────────────────────────────────────
  const pontos = await Promise.all([
    // São Paulo - SP
    prisma.pontoColeta.create({ data: {
      nome: 'CEDIR – USP',
      endereco: 'Rua do Matão, 1010 – Cidade Universitária',
      cidade: 'São Paulo', estado: 'SP', cep: '05508-090',
      telefone: '(11) 3091-9999', email: 'cedir@usp.br',
      horario: 'Seg–Sex 9h–17h',
      descricao: 'Centro de Descarte e Reúso de Resíduos de Informática da USP. Aceita equipamentos de TI em geral.',
      categoriaId: compCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'Ecopoint Shopping Ibirapuera',
      endereco: 'Av. Ibirapuera, 3103 – Moema',
      cidade: 'São Paulo', estado: 'SP', cep: '04029-200',
      telefone: '(11) 5090-2500',
      horario: 'Seg–Dom 10h–22h',
      descricao: 'Totem de coleta no piso L2, próximo à praça de alimentação. Aceita celulares, tablets e acessórios.',
      categoriaId: celCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'Supermercado Pão de Açúcar – Vila Madalena',
      endereco: 'Rua Mourato Coelho, 1100 – Vila Madalena',
      cidade: 'São Paulo', estado: 'SP', cep: '05417-010',
      telefone: '(11) 3813-4400',
      horario: 'Todos os dias 7h–23h',
      descricao: 'Container verde na entrada da loja. Aceita pilhas, baterias e pequenos eletrônicos.',
      categoriaId: pilhaCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'TechRecicla Paulista',
      endereco: 'Av. Paulista, 900 – Bela Vista',
      cidade: 'São Paulo', estado: 'SP', cep: '01310-100',
      telefone: '(11) 3000-1234', email: 'contato@techrecicla.com.br',
      horario: 'Seg–Sex 8h–18h, Sáb 9h–13h',
      descricao: 'Loja especializada em recondicionamento de eletrônicos. Aceita qualquer equipamento, funcionando ou não.',
      categoriaId: compCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'EletroDescarte Vila Prudente',
      endereco: 'Rua Javari, 340 – Vila Prudente',
      cidade: 'São Paulo', estado: 'SP', cep: '03132-000',
      telefone: '(11) 2071-5500',
      horario: 'Seg–Sex 8h–17h',
      descricao: 'Ponto municipal de coleta de eletrodomésticos e eletrônicos de grande porte.',
      categoriaId: eletroCat.id, ativo: true,
    }}),

    // Curitiba - PR
    prisma.pontoColeta.create({ data: {
      nome: 'Eletro Recicla Curitiba Centro',
      endereco: 'Rua XV de Novembro, 500 – Centro',
      cidade: 'Curitiba', estado: 'PR', cep: '80020-310',
      telefone: '(41) 3000-9876', email: 'contato@eletrorecicla.pr',
      horario: 'Seg–Sex 8h–18h, Sáb 8h–12h',
      descricao: 'Referência no Paraná para descarte de TVs, monitores e eletrodomésticos.',
      categoriaId: tvCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'PUC-PR – Ponto Verde',
      endereco: 'Rua Imaculada Conceição, 1155 – Prado Velho',
      cidade: 'Curitiba', estado: 'PR', cep: '80215-901',
      telefone: '(41) 3271-1600',
      horario: 'Seg–Sex 7h30–22h, Sáb 7h30–12h',
      descricao: 'Ponto de coleta no bloco administrativo da universidade. Aceita pilhas, baterias e pequenos eletrônicos.',
      categoriaId: pilhaCat.id, ativo: true,
    }}),

    // Rio de Janeiro - RJ
    prisma.pontoColeta.create({ data: {
      nome: 'RioRecicla – Botafogo',
      endereco: 'Rua São João Batista, 45 – Botafogo',
      cidade: 'Rio de Janeiro', estado: 'RJ', cep: '22270-100',
      telefone: '(21) 3900-5678', email: 'riorecicla@email.com',
      horario: 'Seg–Sex 9h–18h',
      descricao: 'Coleta câmeras, drones e equipamentos fotográficos além de eletrônicos em geral.',
      categoriaId: camCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'Shopping Rio Sul – Ecoponto',
      endereco: 'Rua Lauro Muller, 116 – Botafogo',
      cidade: 'Rio de Janeiro', estado: 'RJ', cep: '22290-160',
      telefone: '(21) 2275-8234',
      horario: 'Seg–Sáb 10h–22h, Dom 13h–21h',
      descricao: 'Totem de coleta no 3º piso. Foco em celulares, tablets e acessórios descartados.',
      categoriaId: celCat.id, ativo: true,
    }}),

    // Belo Horizonte - MG
    prisma.pontoColeta.create({ data: {
      nome: 'GreenTech BH – Savassi',
      endereco: 'Rua Pernambuco, 1200 – Savassi',
      cidade: 'Belo Horizonte', estado: 'MG', cep: '30130-151',
      telefone: '(31) 3226-0011', email: 'greentech@bh.com',
      horario: 'Seg–Sex 9h–19h, Sáb 9h–14h',
      descricao: 'Especializado em games, consoles e periféricos gamer. Recolhe também TVs e monitores.',
      categoriaId: gameCat.id, ativo: true,
    }}),
    prisma.pontoColeta.create({ data: {
      nome: 'UFMG – Central de Resíduos',
      endereco: 'Av. Presidente Antônio Carlos, 6627 – Pampulha',
      cidade: 'Belo Horizonte', estado: 'MG', cep: '31270-901',
      telefone: '(31) 3409-4000',
      horario: 'Seg–Sex 8h–17h',
      descricao: 'Central universitária que aceita qualquer tipo de resíduo eletrônico para destinação correta.',
      categoriaId: caboCat.id, ativo: true,
    }}),

    // Porto Alegre - RS
    prisma.pontoColeta.create({ data: {
      nome: 'Recicla Eletrônicos – Moinhos de Vento',
      endereco: 'Rua Padre Chagas, 66 – Moinhos de Vento',
      cidade: 'Porto Alegre', estado: 'RS', cep: '90570-080',
      telefone: '(51) 3346-7890',
      horario: 'Seg–Sex 9h–18h, Sáb 9h–13h',
      descricao: 'Ponto de coleta completo: aceita desde pilhas até eletrodomésticos de grande porte.',
      categoriaId: eletroCat.id, ativo: true,
    }}),
  ]);

  // ── DESCARTES ─────────────────────────────────────────────
  const usuarios = [
    { nome: 'Ana Paula Ferreira',   email: 'ana.ferreira@gmail.com' },
    { nome: 'Carlos Eduardo Lima',  email: 'carlosedu@hotmail.com' },
    { nome: 'Juliana Mendes',       email: 'ju.mendes@outlook.com' },
    { nome: 'Roberto Alves',        email: null },
    { nome: 'Fernanda Castro',      email: 'fernanda.c@yahoo.com' },
    { nome: 'Marcos Oliveira',      email: 'marcos.oli@gmail.com' },
    { nome: 'Tatiane Rocha',        email: 'tati.rocha@gmail.com' },
    { nome: 'Diego Santos',         email: null },
    { nome: 'Priscila Nunes',       email: 'pri.nunes@email.com' },
    { nome: 'Leonardo Carvalho',    email: 'leo.carvalho@gmail.com' },
  ];

  const itensDescarte = [
    { item: 'Notebook Dell Inspiron 15', qtd: 1, obs: 'Tela funcionando, bateria viciada' },
    { item: 'iPhone 7 com tela trincada', qtd: 1, obs: 'Não liga mais' },
    { item: 'Pilhas AA alcalinas usadas', qtd: 24, obs: null },
    { item: 'Geladeira Brastemp 400L', qtd: 1, obs: 'Parou de gelar, compressor com defeito' },
    { item: 'Monitor LG 24" LED', qtd: 2, obs: 'Um funciona, outro com tela queimada' },
    { item: 'Cabo HDMI e adaptadores sortidos', qtd: 8, obs: null },
    { item: 'Samsung Galaxy S8', qtd: 1, obs: 'Bateria inchada' },
    { item: 'PlayStation 3 com 2 controles', qtd: 1, obs: 'Lendo disco com dificuldade' },
    { item: 'Câmera Sony Cybershot DSC-W800', qtd: 1, obs: 'Objetiva com arranhão' },
    { item: 'Roteador TP-Link antigo', qtd: 3, obs: null },
    { item: 'Teclado e mouse USB sem fio', qtd: 2, obs: 'Receptor USB perdido' },
    { item: 'Tablet Samsung Tab A 2018', qtd: 1, obs: 'Tela quebrada, placa principal OK' },
    { item: 'Micro-ondas Electrolux 31L', qtd: 1, obs: 'Prato giratório quebrado' },
    { item: 'Fone de ouvido JBL Tune 500', qtd: 1, obs: 'Cabo partido' },
    { item: 'Bateria de notebook Asus 4400mAh', qtd: 2, obs: 'Inchadas, risco de vazamento' },
    { item: 'Smart TV LG 32" Full HD', qtd: 1, obs: 'Placa queimada por raio' },
    { item: 'Drone DJI Mini 2 com defeito', qtd: 1, obs: 'Motor dianteiro travado' },
    { item: 'Xbox One com fonte', qtd: 1, obs: 'Lente do drive com problema' },
    { item: 'Impressora HP DeskJet 2776', qtd: 1, obs: 'Cabeça de impressão entupida' },
    { item: 'Power bank 10000mAh inchado', qtd: 2, obs: 'Não carrega mais' },
  ];

  // Distribui os descartes pelos pontos
  const descartesData = itensDescarte.map((d, i) => ({
    nomeUsuario:  usuarios[i % usuarios.length].nome,
    emailUsuario: usuarios[i % usuarios.length].email,
    item:         d.item,
    quantidade:   d.qtd,
    observacao:   d.obs,
    pontoColetaId: pontos[i % pontos.length].id,
  }));

  await prisma.descarte.createMany({ data: descartesData });

  console.log(`✅ Seed concluído!`);
  console.log(`   📦 ${categorias.length} categorias`);
  console.log(`   📍 ${pontos.length} pontos de coleta`);
  console.log(`   ♻️  ${descartesData.length} descartes registrados`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
