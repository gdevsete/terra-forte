create table if not exists public.catalogo_produtos (
    id text primary key,
    nome text not null,
    preco_unitario numeric(12, 2) not null check (preco_unitario >= 0),
    ativo boolean not null default true,
    atualizado_em timestamptz not null default now()
);

create table if not exists public.pedidos (
    id bigint generated always as identity primary key,
    codigo varchar(30) not null unique,
    produto_id varchar(120) not null references public.catalogo_produtos(id),
    produto_nome varchar(255) not null,
    preco_unitario numeric(12, 2) not null check (preco_unitario >= 0),
    quantidade integer not null check (quantidade between 1 and 1000),
    total numeric(12, 2) not null check (total >= 0),
    nome varchar(180) not null,
    telefone varchar(40) not null,
    documento varchar(30) not null,
    email varchar(180),
    cep varchar(20) not null,
    estado varchar(2) not null,
    cidade varchar(100) not null,
    bairro varchar(120) not null,
    endereco varchar(255) not null,
    numero varchar(30) not null,
    complemento varchar(150),
    pagamento varchar(60),
    observacoes text,
    status text not null default 'novo'
        check (status in ('novo', 'em_contato', 'confirmado', 'enviado', 'entregue', 'cancelado')),
    criado_em timestamptz not null default now(),
    atualizado_em timestamptz not null default now()
);

create index if not exists pedidos_status_idx on public.pedidos(status);
create index if not exists pedidos_telefone_idx on public.pedidos(telefone);
create index if not exists pedidos_criado_em_idx on public.pedidos(criado_em desc);

create or replace function public.atualizar_data_modificacao()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.atualizado_em = pg_catalog.now();
    return new;
end;
$$;

drop trigger if exists pedidos_atualizado_em on public.pedidos;
create trigger pedidos_atualizado_em
before update on public.pedidos
for each row execute function public.atualizar_data_modificacao();

alter table public.catalogo_produtos enable row level security;
alter table public.pedidos enable row level security;
revoke all on table public.catalogo_produtos, public.pedidos from anon, authenticated;
grant all on table public.catalogo_produtos, public.pedidos to service_role;
grant usage, select on sequence public.pedidos_id_seq to service_role;
revoke all on function public.atualizar_data_modificacao() from public, anon, authenticated;
grant execute on function public.atualizar_data_modificacao() to service_role;

insert into public.catalogo_produtos (id, nome, preco_unitario) values
    ('arame-farpado-500m', 'Arame Farpado Belgo Motto', 214.23),
    ('arame-liso-kg', 'Arame Liso Belgo Z-700', 398.73),
    ('arame-ovalado-1000m', 'Arame Farpado Belgo Fortte', 224.48),
    ('arame-liso-ovalado', 'Arame Liso Gerdau Ovalado', 419.23),
    ('sementes-mg12-paredao-incrustada-3kg', 'Sementes de Capim MG12 Paredão Incrustada - 3 kg', 69.96),
    ('sementes-mg12-paredao-incrustada-5kg', 'Sementes de Capim MG12 Paredão Incrustada - 5 kg', 101.27),
    ('sementes-mg12-paredao-incrustada-10kg', 'Sementes de Capim MG12 Paredão Incrustada - 10 kg', 181.22),
    ('sementes-mg12-paredao-incrustada-20kg', 'Sementes de Capim MG12 Paredão Incrustada - 20 kg', 362.44),
    ('sementes-mg12-paredao-incrustada-25kg', 'Sementes de Capim MG12 Paredão Incrustada - 25 kg', 453.05),
    ('sementes-mg12-paredao-incrustada-100kg', 'Sementes de Capim MG12 Paredão Incrustada - 100 kg', 1731.58),
    ('lona-silagem-18x50-200micras', 'Lona para Silagem Preta e Branca 200 Micras 18 x 50 m Reforçada', 2711.04),
    ('mangueira-gotejamento-netafim-1000m', 'Mangueira de Irrigação Streamline Netafim 1,60 L/h 20 cm - 1.000 m', 339.75),
    ('fertilizante-ruralphos-premium-20l', 'Fertilizante Líquido Foliar Ruralphós Premium - Galão 20 L', 2265.25),
    ('herbicida-roundup-original-mais-20l', 'Herbicida Roundup Original Mais - 20 L', 666.25),
    ('grampo-cerca-belgo-1kg', 'Grampo para Cerca Belgo 1/9 - 1 kg', 11.98),
    ('tela-galinheiro-acerosid-180x50', 'Tela Galinheiro Galvanizada Acerosid 1,80 x 50 m', 205.74),
    ('tela-galinheiro-belgo-150x50', 'Tela para Galinheiro Belgo 1,50 x 50 m', 211.27),
    ('pulverizador-ss20b-20l', 'Pulverizador Elétrico SS-20B 2 em 1 - 20 L', 296.48),
    ('rocadeira-toyama-tbc43h', 'Roçadeira Lateral Toyama TBC43H 42,7 cc 1,7 HP', 593.56),
    ('alambrado-malha3-fio12-20x1m', 'Alambrado Galvanizado Malha 3 pol. Fio 12 - 20 x 1,00 m', 437.34),
    ('alambrado-malha3-fio12-20x2m', 'Alambrado Galvanizado Malha 3 pol. Fio 12 - 20 x 2,00 m', 873.99),
    ('alambrado-malha25-fio14-20x2m', 'Alambrado Galvanizado Malha 2½ pol. Fio 14 - 20 x 2,00 m', 834.99),
    ('alambrado-malha25-fio14-20x15m', 'Alambrado Galvanizado Malha 2½ pol. Fio 14 - 20 x 1,50 m', 626.22)
on conflict (id) do update
set nome = excluded.nome,
    preco_unitario = excluded.preco_unitario,
    ativo = true,
    atualizado_em = now();
