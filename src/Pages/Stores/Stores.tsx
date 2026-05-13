import React, { useState } from 'react';
import styles from './Stores.module.scss';

import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import SearchIcon from '@mui/icons-material/Search';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import StarIcon from '@mui/icons-material/Star';
import PoolOutlinedIcon from '@mui/icons-material/PoolOutlined';
import LocalParkingOutlinedIcon from '@mui/icons-material/LocalParkingOutlined';
import WifiOutlinedIcon from '@mui/icons-material/WifiOutlined';

type Categoria = 'restaurantes' | 'hoteis';

type StoreItem = {
    id: number;
    nome: string;
    tipo: string;
    cidade: string;
    descricao: string;
    avaliacao: number;
    avaliacoes: number;
    imagem: string;
    galeria?: string[];
    endereco?: string;
    telefone?: string;
    horario?: string;
    preco?: string;
    sobre?: string;
    destaques?: string[];
    tags?: string[];
};


const restaurantes: StoreItem[] = [
  {
    id: 1,
    nome: 'Casa da feijoada',
    tipo: 'Restaurante',
    cidade: 'Aracaju',
    descricao: 'Comida típica',
    avaliacao: 4.7,
    avaliacoes: 126,
    imagem: '/assets/restaurante-feijoada.jpg',
    galeria: [
      '/assets/restaurante-feijoada.jpg',
      '/assets/restaurante-feijoada-2.jpg',
      '/assets/restaurante-feijoada-3.jpg',
    ],
    endereco: 'Rua das Laranjeiras, 245 – Bairro Industrial, Aracaju – SE',
    telefone: '(79) 3212-4567',
    horario: 'Ter–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$$',
    sobre: 'A Casa da Feijoada é referência em culinária nordestina em Aracaju. Com mais de 20 anos de tradição, oferece a autêntica feijoada brasileira com ingredientes selecionados.',
    destaques: ['Feijoada completa', 'Caldos regionais', 'Baião de dois', 'Pamonha'],
    tags: ['Típico', 'Familiar', 'Almoço'],
  },
  {
    id: 2,
    nome: 'Mandacaru',
    tipo: 'Restaurante',
    cidade: 'Canindé',
    descricao: 'Comida típica',
    avaliacao: 4.5,
    avaliacoes: 450,
    imagem: '/assets/restaurante-mandacaru.jpg',
    galeria: [
      '/assets/restaurante-mandacaru.jpg',
      '/assets/restaurante-mandacaru-2.jpg',
      '/assets/restaurante-mandacaru-3.jpg',
    ],
    endereco: 'Av. Getúlio Vargas, 123 – Centro, Canindé – SE',
    telefone: '(79) 3212-4568',
    horario: 'Seg–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$',
    sobre: 'O Mandacaru é um restaurante que oferece uma experiência gastronômica única em Canindé. Com pratos tradicionais e ingredientes frescos, é o lugar perfeito para degustar a culinária nordestina.',
    destaques: ['Comida típica', 'Ambiente aconchegante', 'Atendimento amigável'],
    tags: ['Típico', 'Familiar', 'Jantar'],
  },
  {
    id: 3,
    nome: 'Sabor nordestino',
    tipo: 'Restaurante',
    cidade: 'São Cristóvão',
    descricao: 'Comida típica',
    avaliacao: 4.8,
    avaliacoes: 180,
    imagem: '/assets/restaurante-sabor-nordestino.jpg',
    galeria: [
      '/assets/restaurante-sabor-nordestino.jpg',
      '/assets/restaurante-sabor-nordestino-2.jpg',
      '/assets/restaurante-sabor-nordestino-3.jpg',
    ],
    endereco: 'Rua do Comércio, 456 – Centro, São Cristóvão – SE',
    telefone: '(79) 3212-4569',
    horario: 'Ter–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$$',
    sobre: 'O Sabor Nordestino é um restaurante que celebra a rica culinária do Nordeste. Com pratos autênticos e um ambiente acolhedor, é o destino ideal para quem deseja experimentar os sabores da região.',
    destaques: ['Pratos tradicionais', 'Ambiente rústico', 'Atendimento cordial'],
    tags: ['Típico', 'Familiar', 'Almoço e Jantar'],
  },
  {
    id: 4,
    nome: 'Cantina italiana',
    tipo: 'Restaurante',
    cidade: 'Aracaju',
    descricao: 'Comida italiana',
    avaliacao: 4.0,
    avaliacoes: 850,
    imagem: '/assets/restaurante-cantina.jpg',
    galeria: [
      '/assets/restaurante-cantina.jpg',
      '/assets/restaurante-cantina-2.jpg',
      '/assets/restaurante-cantina-3.jpg',
    ],
    endereco: 'Av. Santos Dumont, 789 – Bairro Jardins, Aracaju – SE',
    telefone: '(79) 3212-4570',
    horario: 'Seg–Dom: 12h às 15h / 19h às 23h',
    preco: '$$$',
    sobre: 'A Cantina Italiana é um restaurante que oferece uma autêntica experiência italiana em Aracaju. Com pratos clássicos e um ambiente acolhedor, é o lugar perfeito para os amantes da culinária italiana.',
    destaques: ['Massas artesanais', 'Vinhos selecionados', 'Sobremesas italianas'],
    tags: ['Italiana', 'Romântica', 'Jantar'],
  },
  {
    id: 5,
    nome: 'Tempero do agreste',
    tipo: 'Restaurante',
    cidade: 'Itaporanga',
    descricao: 'Comida típica',
    avaliacao: 4.9,
    avaliacoes: 190,
    imagem: '/assets/restaurante-tempero-agreste.jpg',
    galeria: [
      '/assets/restaurante-tempero-agreste.jpg',
      '/assets/restaurante-tempero-agreste-2.jpg',
      '/assets/restaurante-tempero-agreste-3.jpg',
    ],
    endereco: 'Rua do Comércio, 789 – Centro, Itaporanga – SE',
    telefone: '(79) 3212-4571',
    horario: 'Ter–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$$',
    sobre: 'O Tempero do Agreste é um restaurante que oferece uma experiência autêntica da culinária nordestina. Com pratos tradicionais e um ambiente acolhedor, é o destino ideal para os amantes da gastronomia regional.',
    destaques: ['Pratos tradicionais', 'Ambiente rústico', 'Atendimento cordial'],
    tags: ['Típico', 'Familiar', 'Almoço e Jantar'],
  },
  {
    id: 6,
    nome: 'Noriko Sushi',
    tipo: 'Restaurante',
    cidade: 'Itabaiana',
    descricao: 'Comida oriental',
    avaliacao: 4.0,
    avaliacoes: 550,
    imagem: '/assets/restaurante-sushi.jpg',
    galeria: [
      '/assets/restaurante-sushi.jpg',
      '/assets/restaurante-sushi-2.jpg',
      '/assets/restaurante-sushi-3.jpg',
    ],
    endereco: 'Av. Getúlio Vargas, 456 – Centro, Itabaiana – SE',
    telefone: '(79) 3212-4572',
    horario: 'Seg–Dom: 12h às 15h / 19h às 23h',
    preco: '$$$',
    sobre: 'O Noriko Sushi é um restaurante que oferece uma autêntica experiência de comida oriental em Itabaiana. Com pratos frescos e um ambiente moderno, é o lugar perfeito para os amantes da culinária japonesa.',
    destaques: ['Sushis e sashimis frescos', 'Temakis variados', 'Ambiente moderno'],
    tags: ['Oriental', 'Moderna', 'Jantar'],
  },
];

const hoteis: StoreItem[] = [
 {
    id: 1,
    nome: 'Pousada lua nova',
    tipo: 'Pousada',
    cidade: 'Aracaju',
    descricao: 'Aconchegante em contato com a natureza',
    avaliacao: 4.8,
    avaliacoes: 280,
    imagem: '/assets/hotel-pousada-lua-nova.jpg',
    galeria: [
      '/assets/hotel-pousada-lua-nova.jpg',
      '/assets/hotel-pousada-lua-nova-2.jpg',
      '/assets/hotel-pousada-lua-nova-3.jpg',
    ],
    endereco: 'Estrada do Mosqueiro, km 3 – Aracaju – SE',
    telefone: '(79) 3243-1100',
    horario: 'Check-in: 14h | Check-out: 12h',
    preco: '$$',
    sobre: 'A Pousada Lua Nova oferece uma experiência única em meio à natureza sergipana. Com chalés aconchegantes, área verde preservada e café da manhã regional, é o refúgio perfeito para quem busca tranquilidade sem abrir mão do conforto.',
    destaques: ['Café da manhã incluso', 'Área verde', 'Piscina natural', 'Wi-Fi gratuito'],
    tags: ['Natureza', 'Romântico', 'Família'],
  },
  {
    id: 2,
    nome: 'Hotel Beira-Mar',
    tipo: 'Hotel',
    cidade: 'Aracaju',
    descricao: 'Vista privilegiada e quartos confortáveis',
    avaliacao: 4.6,
    avaliacoes: 410,
    imagem: '/assets/hotel-beira-mar.jpg',
    galeria: [
      '/assets/hotel-beira-mar.jpg',
      '/assets/hotel-beira-mar-2.jpg',
      '/assets/hotel-beira-mar-3.jpg',
    ],
    endereco: 'Av. Atlântica, 1500 – Atalaia, Aracaju – SE',
    telefone: '(79) 3211-8800',
    horario: 'Check-in: 15h | Check-out: 11h',
    preco: '$$$',
    sobre: 'O Hotel Beira-Mar é referência em hospedagem na orla de Aracaju. Com vista privilegiada para o mar, quartos amplos e restaurante próprio, oferece tudo que o hóspede precisa para uma estadia memorável.',
    destaques: ['Vista para o mar', 'Restaurante próprio', 'Academia', 'Estacionamento'],
    tags: ['Praia', 'Negócios', 'Luxo'],
  },
  {
    id: 3,
    nome: 'Pousada Xingó',
    tipo: 'Pousada',
    cidade: 'Canindé',
    descricao: 'Piscina e vista natural para os cânions',
    avaliacao: 4.7,
    avaliacoes: 320,
    imagem: '/assets/hotel-xingo.jpg',
    galeria: [
      '/assets/hotel-xingo.jpg',
      '/assets/hotel-xingo-2.jpg',
      '/assets/hotel-xingo-3.jpg',
    ],
    endereco: 'Rua do Cânion, 88 – Canindé de São Francisco – SE',
    telefone: '(79) 3461-2200',
    horario: 'Check-in: 14h | Check-out: 12h',
    preco: '$$',
    sobre: 'Localizada às margens do Rio São Francisco, a Pousada Xingó oferece uma vista deslumbrante para os famosos cânions do sertão sergipano. Ideal para ecoturismo e aventura, com passeios de barco e trilhas disponíveis.',
    destaques: ['Passeio de barco', 'Trilhas guiadas', 'Piscina com vista', 'Café regional'],
    tags: ['Ecoturismo', 'Aventura', 'Cânions'],

  },
  {
    id: 4,
    nome: 'Pousada Sheik',
    tipo: 'Pousada',
    cidade: 'Itabaiana',
    descricao: 'Opção econômica e confortável',
    avaliacao: 4.0,
    avaliacoes: 168,
    imagem: '/assets/hotel-sheik.jpg',
    galeria: [
      '/assets/hotel-sheik.jpg',
      '/assets/hotel-sheik-2.jpg',
      '/assets/hotel-sheik-3.jpg',
    ],
    endereco: 'Rua Fausto Cardoso, 320 – Centro, Itabaiana – SE',
    telefone: '(79) 3431-4455',
    horario: 'Check-in: 13h | Check-out: 11h',
    preco: '$',
    sobre: 'A Pousada Sheik é a escolha certa para quem busca conforto com custo-benefício em Itabaiana. Quartos limpos, atendimento cordial e localização central, próxima ao comércio e principais pontos da cidade.',
    destaques: ['Café da manhã', 'Estacionamento gratuito', 'TV a cabo', 'Ar-condicionado'],
    tags: ['Econômico', 'Central', 'Executivo'],
  },
  {
    id: 5,
    nome: 'Hotel Palace',
    tipo: 'Hotel',
    cidade: 'Itaporanga',
    descricao: 'Hotel central ideal para estadias rápidas',
    avaliacao: 4.9,
    avaliacoes: 180,
    imagem: '/assets/hotel-palace.jpg',
    galeria: [
      '/assets/hotel-palace.jpg',
      '/assets/hotel-palace-2.jpg',
      '/assets/hotel-palace-3.jpg',
    ],
    endereco: 'Praça Fausto Cardoso, 10 – Centro, Itaporanga d\'Ajuda – SE',
    telefone: '(79) 3269-3300',
    horario: 'Check-in: 14h | Check-out: 12h',
    preco: '$$',
    sobre: 'O Hotel Palace é o mais bem avaliado da região de Itaporanga, com atendimento personalizado e instalações modernas. Perfeito para viajantes a negócios ou turistas que exploram o sul sergipano.',
    destaques: ['Salão de eventos', 'Café da manhã reforçado', 'Wi-Fi de alta velocidade', 'Serviço de quarto'],
    tags: ['Negócios', 'Eventos', 'Conforto'],

  },
  {
    id: 6,
    nome: 'Hotel Villa Nova',
    tipo: 'Hotel',
    cidade: 'Barra dos Coqueiros',
    descricao: 'Hotel confortável próximo à praia',
    avaliacao: 4.3,
    avaliacoes: 530,
    imagem: '/assets/hotel-villa-nova.jpg',
    galeria: [
      '/assets/hotel-villa-nova.jpg',
      '/assets/hotel-villa-nova-2.jpg',
      '/assets/hotel-villa-nova-3.jpg',
    ],
    endereco: 'Av. Beira Mar, 450 – Barra dos Coqueiros – SE',
    telefone: '(79) 3261-7700',
    horario: 'Check-in: 15h | Check-out: 11h',
    preco: '$$$',
    sobre: 'O Hotel Villa Nova fica a poucos metros da praia da Barra dos Coqueiros, com fácil acesso pela ponte Construtor João Alves. Estrutura completa com piscina, restaurante e área de lazer para toda a família.',
    destaques: ['Acesso à praia', 'Piscina adulto e infantil', 'Restaurante', 'Playground'],
    tags: ['Praia', 'Família', 'Lazer'],

  },
];

const DetailPage: React.FC<{ item: StoreItem; onBack: () => void }> = ({ item, onBack }) => {
  const [activeImg, setActiveImg] = useState(0);
  const galeria = item.galeria ?? [item.imagem];

  return (
    <div className={styles.detailPage}>

      {/* HERO */}
      <div className={styles.detailHero}>
        <img src={galeria[activeImg]} alt={item.nome} className={styles.detailHeroImg} />
        <div className={styles.detailHeroOverlay} />

        <button className={styles.detailBackBtn} onClick={onBack}>
          ← Voltar
        </button>

        <div className={styles.detailHeroContent}>
          <div className={styles.detailTags}>
            {item.tags?.map((t) => <span key={t} className={styles.detailTag}>{t}</span>)}
          </div>
          <h1 className={styles.detailTitle}>{item.nome}</h1>
          <p className={styles.detailSubtitle}>{item.tipo} · {item.cidade} · {item.descricao}</p>
        </div>

        <div className={styles.detailRatingBadge}>
          <span className={styles.detailRatingNumber}>{item.avaliacao.toFixed(1)}</span>
          <div className={styles.detailStars}>
            {[1,2,3,4,5].map((s) => (
              <StarIcon key={s} sx={{ fontSize: 13 }}
                className={s <= Math.round(item.avaliacao) ? styles.starActive : styles.starInactive}
              />
            ))}
          </div>
          <span className={styles.detailReviewCount}>{item.avaliacoes} avaliações</span>
        </div>

        {/* Miniaturas da galeria */}
        {galeria.length > 1 && (
          <div className={styles.detailThumbs}>
            {galeria.map((img, i) => (
              <button key={i}
                className={`${styles.detailThumb} ${i === activeImg ? styles.detailThumbActive : ''}`}
                onClick={() => setActiveImg(i)}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* BODY */}
      <div className={styles.detailBody}>

        {/* Coluna esquerda */}
        <div className={styles.detailLeft}>
          {item.sobre && (
            <div className={styles.detailSection}>
              <h2 className={styles.detailSectionTitle}>Sobre o estabelecimento</h2>
              <p className={styles.detailSobre}>{item.sobre}</p>
            </div>
          )}

          {item.destaques && item.destaques.length > 0 && (
            <div className={styles.detailSection}>
              <h2 className={styles.detailSectionTitle}>
                {item.tipo === 'Hotel' || item.tipo === 'Pousada' ? 'Comodidades' : 'Destaques do cardápio'}
              </h2>
              <div className={styles.detailHighlights}>
                {item.destaques.map((d) => (
                  <div key={d} className={styles.detailHighlightItem}>
                    <span>{item.tipo === 'Restaurante' ? '🍽️' : '🏨'}</span>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Avaliações simuladas */}
          <div className={styles.detailSection}>
            <h2 className={styles.detailSectionTitle}>Avaliações recentes</h2>
            {[
              { nome: 'Maria S.', texto: 'Excelente experiência! Comida deliciosa e atendimento impecável.', nota: 5 },
              { nome: 'João P.', texto: 'Pratos autênticos e porções generosas. Recomendo!', nota: 4 },
              { nome: 'Ana L.', texto: 'Ambiente agradável e ótima localização.', nota: 5 },
            ].map((r, i) => (
              <div key={i} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div className={styles.reviewAvatar}
                    style={{ background: ['#EA580C','#0891B2','#7C3AED'][i] }}>
                    {r.nome[0]}
                  </div>
                  <span className={styles.reviewName}>{r.nome}</span>
                  <div className={styles.reviewStars}>
                    {[1,2,3,4,5].map((s) => (
                      <StarIcon key={s} sx={{ fontSize: 13 }}
                        className={s <= r.nota ? styles.starActive : styles.starInactive}
                      />
                    ))}
                  </div>
                </div>
                <p className={styles.reviewText}>{r.texto}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Coluna direita — card de informações */}
        <div className={styles.detailRight}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardHeader}>Informações</div>
            <div className={styles.infoCardBody}>
              {[
                { icon: '📍', label: 'Endereço', valor: item.endereco },
                { icon: '📞', label: 'Telefone', valor: item.telefone },
                { icon: '🕐', label: 'Horário', valor: item.horario },
                { icon: '💰', label: 'Faixa de preço', valor: item.preco },
              ].filter(r => r.valor).map(({ icon, label, valor }) => (
                <div key={label} className={styles.infoRow}>
                  <span className={styles.infoIcon}>{icon}</span>
                  <div>
                    <div className={styles.infoLabel}>{label}</div>
                    <div className={styles.infoValue}>{valor}</div>
                  </div>
                </div>
              ))}

              {item.tags && (
                <div className={styles.infoTags}>
                  {item.tags.map((t) => (
                    <span key={t} className={styles.infoTag}>{t}</span>
                  ))}
                </div>
              )}

              <button className={styles.infoCtaPrimary}>📞 Fazer reserva</button>
              <button className={styles.infoCtaSecondary}>🗺️ Ver no mapa</button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

const Stores: React.FC = () => {
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria>('restaurantes');
  const [busca, setBusca] = useState('');
  const [categoriaBusca, setCategoriaBusca] = useState('Todas as Categorias');
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null);

  const toggleFiltros = () => {
  setFiltrosAbertos((prev) => !prev);
};

  const dadosAtuais = categoriaAtiva === 'restaurantes' ? restaurantes : hoteis;

  const dadosFiltrados = dadosAtuais.filter((item) => {
    const textoBusca = busca.toLowerCase();

    return (
      item.nome.toLowerCase().includes(textoBusca) ||
      item.cidade.toLowerCase().includes(textoBusca) ||
      item.descricao.toLowerCase().includes(textoBusca)
    );
  });

   const bannerAtual =
    categoriaAtiva === 'restaurantes'
      ? '/assets/banner-restaurantes.jpg'
      : '/assets/banner-hoteis.jpg';

  return (
    <>
      {selectedItem && (
        <DetailPage item={selectedItem} onBack={() => setSelectedItem(null)} />
      )}

      <section className={styles.storesPage}>
        <section
          className={styles.hero}
          style={{ backgroundImage: `url(${bannerAtual})` }}
        >
          <div className={styles.heroOverlay}>
            <div className={styles.searchBox}>
              <div className={styles.searchField}>
                <LocationOnOutlinedIcon className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder={
                    categoriaAtiva === 'restaurantes'
                      ? 'Digite o nome do restaurante'
                      : 'Digite o nome do hotel'
                  }
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                />
              </div>

              <div className={styles.selectField}>
                <CategoryOutlinedIcon className={styles.searchIcon} />
                <select
                  value={categoriaBusca}
                  onChange={(e) => setCategoriaBusca(e.target.value)}
                >
                  <option>Todas as Categorias</option>
                  <option>Restaurantes</option>
                  <option>Hotéis</option>
                  <option>Pousadas</option>
                  <option>Comida típica</option>
                </select>
              </div>

              <button className={styles.searchButton}>
                <SearchIcon sx={{ fontSize: 18 }} />
                Buscar
              </button>
            </div>

            <div className={styles.tabs}>
              <button
                className={
                  categoriaAtiva === 'restaurantes'
                    ? `${styles.tabButton} ${styles.activeTab}`
                    : styles.tabButton
                }
                onClick={() => setCategoriaAtiva('restaurantes')}
              >
                Restaurantes
              </button>

              <button
                className={
                  categoriaAtiva === 'hoteis'
                    ? `${styles.tabButton} ${styles.activeTab}`
                    : styles.tabButton
                }
                onClick={() => setCategoriaAtiva('hoteis')}
              >
                Hotéis
              </button>
            </div>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.titleRow}>
          <h1>
            {categoriaAtiva === 'restaurantes'
              ? 'Restaurantes típicos'
              : 'Hotéis e Pousadas'}
          </h1>

            <button 
              className={styles.filterButton} 
              onClick={() => setFiltrosAbertos(!filtrosAbertos)}
            >
              <FilterAltOutlinedIcon sx={{ fontSize: 24 }} />
            </button>
          </div>

            {filtrosAbertos && (
              <div className={styles.filterPanel}>
                <div className={styles.filterItem}>
                  <span className={styles.toggle}></span>
                  <strong>Promoções 🏷️</strong>
                  <span>5</span>
                </div>

              <div className={styles.filterItem}>
                <span className={styles.toggle}></span>
                <strong>Preço máximo</strong>
                <span>R$ 300</span>
              </div>

              <div className={styles.filterItem}>
                <span className={styles.toggle}></span>
                <strong>Populares 🔥</strong>
                <span>16</span>
              </div>
          </div>
          )}

          <div className={styles.cardsGrid}>
            {dadosFiltrados.map((item) => (
              <article className={styles.card} key={item.id}>
                <img src={item.imagem} alt={item.nome} className={styles.cardImage} />

                <div className={styles.cardBody}>
                  <h2>{item.nome}</h2>
                  <p className={styles.type}>{item.tipo}</p>

                  {categoriaAtiva === 'hoteis' && (
                    <div className={styles.amenities}>
                      <WifiOutlinedIcon sx={{ fontSize: 16 }} />
                      <PoolOutlinedIcon sx={{ fontSize: 16 }} />
                      <LocalParkingOutlinedIcon sx={{ fontSize: 16 }} />
                    </div>
                  )}

                  <div className={styles.rating}>
                    <div>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <StarIcon
                          key={star}
                          sx={{ fontSize: 15 }}
                          className={
                            star <= Math.round(item.avaliacao)
                              ? styles.starActive
                              : styles.starInactive
                          }
                        />
                      ))}
                    </div>

                    <span>
                      {item.avaliacao.toFixed(1)} · {item.avaliacoes} avaliações
                    </span>
                  </div>

                  <p className={styles.location}>
                    {item.cidade} | {item.descricao}
                  </p>

                  <button className={styles.detailsButton} onClick={() => setSelectedItem(item)}>
                    Ver detalhes
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </>  
  );
};

export default Stores;
