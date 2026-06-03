import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './Stores.module.scss';

import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import SearchIcon from '@mui/icons-material/Search';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import StarIcon from '@mui/icons-material/Star';
import PoolOutlinedIcon from '@mui/icons-material/PoolOutlined';
import LocalParkingOutlinedIcon from '@mui/icons-material/LocalParkingOutlined';
import WifiOutlinedIcon from '@mui/icons-material/WifiOutlined';

const Icon = {
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  fork: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
      <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><line x1="7" y1="2" x2="7" y2="22" />
      <path d="M21 15V2a5 5 0 0 0-5 5v6h3.5a1.5 1.5 0 0 1 0 3H14v4" />
    </svg>
  ),
  hotel: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
      <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  house: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20">
      <path d="M2 20h20M4 20V10l8-8 8 8v10" /><rect x="9" y="14" width="6" height="6" />
    </svg>
  ),
};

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
    galeria: ['/assets/restaurante-feijoada.jpg',
       '/assets/restaurante-feijoada-2.jpg',
  '/assets/restaurante-feijoada-3.jpg',
],
    endereco: 'Rua das Laranjeiras, 245 – Bairro Industrial, Aracaju – SE',
    telefone: '(79) 3212-4567',
    horario: 'Ter–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$$',
    sobre:
      'A Casa da Feijoada é referência em culinária nordestina em Aracaju. Oferece pratos regionais em um ambiente familiar e acolhedor.',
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
    galeria: ['/assets/restaurante-mandacaru.jpg',
      '/assets/restaurante-mandacaru-2.jpg',
'/assets/restaurante-mandacaru-3.jpg',
],
    endereco: 'Av. Getúlio Vargas, 123 – Centro, Canindé – SE',
    telefone: '(79) 3212-4568',
    horario: 'Seg–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$',
    sobre:
      'O Mandacaru oferece uma experiência gastronômica regional em Canindé, com pratos tradicionais e ambiente aconchegante.',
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
    galeria: ['/assets/restaurante-sabor-nordestino.jpg',
      '/assets/restaurante-sabor-nordestino-2.jpg',
'/assets/restaurante-sabor-nordestino-3.jpg',
],
    endereco: 'Rua do Comércio, 456 – Centro, São Cristóvão – SE',
    telefone: '(79) 3212-4569',
    horario: 'Ter–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$$',
    sobre:
      'O Sabor Nordestino valoriza a culinária regional, com pratos típicos e ambiente rústico.',
    destaques: ['Pratos tradicionais', 'Ambiente rústico', 'Atendimento cordial'],
    tags: ['Típico', 'Familiar', 'Almoço'],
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
    galeria: ['/assets/restaurante-cantina.jpg',
      '/assets/restaurante-cantina-2.jpg',
'/assets/restaurante-cantina-3.jpg',
],
    endereco: 'Av. Santos Dumont, 789 – Bairro Jardins, Aracaju – SE',
    telefone: '(79) 3212-4570',
    horario: 'Seg–Dom: 12h às 15h / 19h às 23h',
    preco: '$$$',
    sobre:
      'A Cantina Italiana oferece massas, vinhos e sobremesas em um ambiente confortável.',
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
    galeria: ['/assets/restaurante-tempero-agreste.jpg',
      '/assets/restaurante-tempero-agreste-2.jpg',
'/assets/restaurante-tempero-agreste-3.jpg',
],
    endereco: "Rua do Comércio, 789 – Centro, Itaporanga d'Ajuda – SE",
    telefone: '(79) 3212-4571',
    horario: 'Ter–Dom: 11h30 às 15h30 / 18h às 22h',
    preco: '$$',
    sobre:
      'O Tempero do Agreste apresenta pratos tradicionais em um ambiente simples e acolhedor.',
    destaques: ['Pratos tradicionais', 'Ambiente rústico', 'Atendimento cordial'],
    tags: ['Típico', 'Familiar', 'Interior'],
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
    galeria: ['/assets/restaurante-sushi.jpg',
      '/assets/restaurante-sushi-2.jpg',
'/assets/restaurante-sushi-3.jpg',
],
    endereco: 'Av. Getúlio Vargas, 456 – Centro, Itabaiana – SE',
    telefone: '(79) 3212-4572',
    horario: 'Seg–Dom: 12h às 15h / 19h às 23h',
    preco: '$$$',
    sobre:
      'O Noriko Sushi oferece comida oriental em Itabaiana, com pratos frescos e ambiente moderno.',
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
    galeria: ['/assets/hotel-pousada-lua-nova.jpg',
      '/assets/hotel-pousada-lua-nova-2.jpg',
  '/assets/hotel-pousada-lua-nova-3.jpg',
],
    endereco: 'Estrada do Mosqueiro, km 3 – Aracaju – SE',
    telefone: '(79) 3243-1100',
    horario: 'Check-in: 14h | Check-out: 12h',
    preco: '$$',
    sobre:
      'A Pousada Lua Nova oferece uma experiência tranquila em meio à natureza sergipana.',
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
    galeria: ['/assets/hotel-beira-mar.jpg',
       '/assets/hotel-beira-mar-2.jpg',
    '/assets/hotel-beira-mar-3.jpg',
  ],
    endereco: 'Av. Atlântica, 1500 – Atalaia, Aracaju – SE',
    telefone: '(79) 3211-8800',
    horario: 'Check-in: 15h | Check-out: 11h',
    preco: '$$$',
    sobre:
      'O Hotel Beira-Mar é uma opção de hospedagem na orla de Aracaju, com vista privilegiada e boa estrutura.',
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
    galeria: ['/assets/hotel-xingo.jpg',
      '/assets/hotel-xingo-2.jpg', 
    '/assets/hotel-xingo-3.jpg', 
  ],
    endereco: 'Rua do Cânion, 88 – Canindé de São Francisco – SE',
    telefone: '(79) 3461-2200',
    horario: 'Check-in: 14h | Check-out: 12h',
    preco: '$$',
    sobre:
      'A Pousada Xingó é ideal para quem deseja conhecer os cânions do São Francisco.',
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
    galeria: ['/assets/hotel-sheik.jpg',
      '/assets/hotel-sheik-2.jpg', 
    '/assets/hotel-sheik-3.jpg', 
  ],
    endereco: 'Rua Fausto Cardoso, 320 – Centro, Itabaiana – SE',
    telefone: '(79) 3431-4455',
    horario: 'Check-in: 13h | Check-out: 11h',
    preco: '$',
    sobre:
      'A Pousada Sheik é uma alternativa econômica em Itabaiana, com localização central.',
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
    galeria: ['/assets/hotel-palace.jpg',
      '/assets/hotel-palace-2.jpg', 
    '/assets/hotel-palace-3.jpg', 
  ],
    endereco: "Praça Fausto Cardoso, 10 – Centro, Itaporanga d'Ajuda – SE",
    telefone: '(79) 3269-3300',
    horario: 'Check-in: 14h | Check-out: 12h',
    preco: '$$',
    sobre:
      'O Hotel Palace é uma opção central em Itaporanga, ideal para viajantes a negócios ou estadias rápidas.',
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
    galeria: ['/assets/hotel-villa-nova.jpg',
      '/assets/hotel-villa-nova-2.jpg', 
    '/assets/hotel-villa-nova-3.jpg', 
  ],
    endereco: 'Av. Beira Mar, 450 – Barra dos Coqueiros – SE',
    telefone: '(79) 3261-7700',
    horario: 'Check-in: 15h | Check-out: 11h',
    preco: '$$$',
    sobre:
      'O Hotel Villa Nova fica próximo à praia da Barra dos Coqueiros, com estrutura para famílias e lazer.',
    destaques: ['Acesso à praia', 'Piscina adulto e infantil', 'Restaurante', 'Playground'],
    tags: ['Praia', 'Família', 'Lazer'],
  },
];

const DetailPage: React.FC<{ item: StoreItem; onBack: () => void }> = ({ item, onBack }) => {
  const [activeImg, setActiveImg] = useState(0);
  const galeria = item.galeria ?? [item.imagem];

  return (
    <div className={styles.detailPage}>
      <div className={styles.detailHero}>
        <img src={galeria[activeImg]} alt={item.nome} className={styles.detailHeroImg} />
        <div className={styles.detailHeroOverlay} />

        <button className={styles.detailBackBtn} onClick={onBack}>
          ← Voltar
        </button>

        <div className={styles.detailHeroContent}>
          <div className={styles.detailTags}>
            {item.tags?.map((tag) => (
              <span key={tag} className={styles.detailTag}>
                {tag}
              </span>
            ))}
          </div>

          <h1 className={styles.detailTitle}>{item.nome}</h1>
          <p className={styles.detailSubtitle}>
            {item.tipo} · {item.cidade} · {item.descricao}
          </p>
        </div>

        <div className={styles.detailRatingBadge}>
          <span className={styles.detailRatingNumber}>{item.avaliacao.toFixed(1)}</span>

          <div className={styles.detailStars}>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                sx={{ fontSize: 13 }}
                className={
                  star <= Math.round(item.avaliacao)
                    ? styles.starActive
                    : styles.starInactive
                }
              />
            ))}
          </div>

          <span className={styles.detailReviewCount}>{item.avaliacoes} avaliações</span>
        </div>

        {galeria.length > 1 && (
          <div className={styles.detailThumbs}>
            {galeria.map((img, index) => (
              <button
                key={img}
                className={`${styles.detailThumb} ${
                  index === activeImg ? styles.detailThumbActive : ''
                }`}
                onClick={() => setActiveImg(index)}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className={styles.detailBody}>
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
                {item.tipo === 'Hotel' || item.tipo === 'Pousada'
                  ? 'Comodidades'
                  : 'Destaques do cardápio'}
              </h2>

              <div className={styles.detailHighlights}>
                {item.destaques.map((destaque) => (
                  <div key={destaque} className={styles.detailHighlightItem}>
                    <span>{item.tipo === 'Restaurante' ? '🍽️' : '🏨'}</span>
                    <span>{destaque}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className={styles.detailSection}>
            <h2 className={styles.detailSectionTitle}>Avaliações recentes</h2>

            {[
              {
                nome: 'Maria S.',
                texto: 'Excelente experiência! Atendimento acolhedor e ambiente agradável.',
                nota: 5,
              },
              {
                nome: 'João P.',
                texto: 'Boa localização e ótima opção para conhecer melhor a região.',
                nota: 4,
              },
              {
                nome: 'Ana L.',
                texto: 'Gostei bastante da estrutura e recomendo para quem visita Sergipe.',
                nota: 5,
              },
            ].map((review, index) => (
              <div key={review.nome} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div
                    className={styles.reviewAvatar}
                    style={{ background: ['#EA580C', '#0891B2', '#7C3AED'][index] }}
                  >
                    {review.nome[0]}
                  </div>

                  <span className={styles.reviewName}>{review.nome}</span>

                  <div className={styles.reviewStars}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        sx={{ fontSize: 13 }}
                        className={
                          star <= review.nota ? styles.starActive : styles.starInactive
                        }
                      />
                    ))}
                  </div>
                </div>

                <p className={styles.reviewText}>{review.texto}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.detailRight}>
          <div className={styles.infoCard}>
            <div className={styles.infoCardHeader}>Informações</div>

            <div className={styles.infoCardBody}>
              {[
                { icon: '📍', label: 'Endereço', valor: item.endereco },
                { icon: '📞', label: 'Telefone', valor: item.telefone },
                { icon: '🕐', label: 'Horário', valor: item.horario },
                { icon: '💰', label: 'Faixa de preço', valor: item.preco },
              ]
                .filter((row) => row.valor)
                .map(({ icon, label, valor }) => (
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
                  {item.tags.map((tag) => (
                    <span key={tag} className={styles.infoTag}>
                      {tag}
                    </span>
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

const StoreCard: React.FC<{
  item: StoreItem;
  categoriaAtiva: Categoria;
  onSelect: (item: StoreItem) => void;
  selo?: string;
}> = ({ item, categoriaAtiva, onSelect, selo }) => {
  return (
    <article className={styles.card}>
      <div className={styles.cardImageWrapper}>
        {selo && <span className={styles.cardBadge}>{selo}</span>}
        <img src={item.imagem} alt={item.nome} className={styles.cardImage} />
      </div>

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

        {item.tags && item.tags.length > 0 && (
          <div className={styles.cardTags}>
            {item.tags.slice(0, 2).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        )}

        <button className={styles.detailsButton} onClick={() => onSelect(item)}>
          Ver detalhes
        </button>
      </div>
    </article>
  );
};

const HorizontalSection: React.FC<{
  titulo: string;
  subtitulo: string;
  itens: StoreItem[];
  categoriaAtiva: Categoria;
  selo: string;
  onSelect: (item: StoreItem) => void;
}> = ({ titulo, subtitulo, itens, categoriaAtiva, selo, onSelect }) => {
  if (itens.length === 0) return null;

  return (
    <section className={styles.horizontalSection}>
      <div className={styles.sectionHeader}>
        <div className={styles.sectionTitleBox}>
          <span className={styles.sectionEyebrow}>Explore por destaque</span>
          <h2>{titulo}</h2>
          <p>{subtitulo}</p>
        </div>

        <span className={styles.sectionCount}>{itens.length} opções</span>
      </div>

      <div className={styles.horizontalScroll}>
        {itens.map((item) => (
          <div className={styles.carouselCard} key={`${titulo}-${item.id}`}>
            <StoreCard
              item={item}
              categoriaAtiva={categoriaAtiva}
              onSelect={onSelect}
              selo={selo}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

const Stores: React.FC = () => {
  const location = useLocation();
  const stateBusca = location.state?.busca || '';
  
  // Auto-detect if the searched item is a hotel
  const isHotel = hoteis.some(h => h.nome.toLowerCase() === stateBusca.toLowerCase());
  
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria>(isHotel ? 'hoteis' : 'restaurantes');
  const [busca, setBusca] = useState(stateBusca);
  const [categoriaBusca, setCategoriaBusca] = useState('Todas as Categorias');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filtrosAbertos, setFiltrosAbertos] = useState(false);
  const [selectedItem, setSelectedItem] = useState<StoreItem | null>(null);

  useEffect(() => {
    if (stateBusca) {
      const match = [...restaurantes, ...hoteis].find(
        (item) => item.nome.toLowerCase() === stateBusca.toLowerCase()
      );
      if (match) {
        setSelectedItem(match);
      }
    }
  }, [stateBusca]);

  const dadosAtuais = categoriaAtiva === 'restaurantes' ? restaurantes : hoteis;

  const dadosFiltrados = dadosAtuais.filter((item) => {
    const textoBusca = busca.toLowerCase();
    const categoriaSelecionada = categoriaBusca.toLowerCase();

    const correspondeBusca =
      item.nome.toLowerCase().includes(textoBusca) ||
      item.cidade.toLowerCase().includes(textoBusca) ||
      item.descricao.toLowerCase().includes(textoBusca) ||
      item.tags?.some((tag) => tag.toLowerCase().includes(textoBusca));

    const correspondeCategoria =
      categoriaBusca === 'Todas as Categorias' ||
      item.tipo.toLowerCase().includes(categoriaSelecionada) ||
      item.descricao.toLowerCase().includes(categoriaSelecionada) ||
      item.tags?.some((tag) => tag.toLowerCase().includes(categoriaSelecionada));

    return correspondeBusca && correspondeCategoria;
  });

  const bannerAtual =
    categoriaAtiva === 'restaurantes'
      ? '/assets/banner-restaurantes.jpg'
      : '/assets/banner-hoteis.jpg';

  const secoesExtras =
    categoriaAtiva === 'restaurantes'
      ? [
          {
            titulo: 'Mais visitados',
            subtitulo:
              'Restaurantes populares entre os visitantes, com boas avaliações e maior procura.',
            selo: 'Mais visitado',
            itens: dadosFiltrados.filter((item) => item.avaliacoes >= 180),
          },
          {
            titulo: 'Comida típica',
            subtitulo:
              'Sabores regionais para conhecer melhor a culinária sergipana.',
            selo: 'Comida típica',
            itens: dadosFiltrados.filter((item) =>
              item.descricao.toLowerCase().includes('típica')
            ),
          },
          {
            titulo: 'Próximos ao centro',
            subtitulo:
              'Boas opções em regiões centrais ou de fácil acesso para turistas.',
            selo: 'Perto do centro',
            itens: dadosFiltrados.filter(
              (item) =>
                item.cidade === 'Aracaju' ||
                item.cidade === 'Itabaiana' ||
                item.endereco?.toLowerCase().includes('centro')
            ),
          },
        ]
      : [
          {
            titulo: 'Mais reservados',
            subtitulo:
              'Hospedagens com maior procura entre visitantes que passam por Sergipe.',
            selo: 'Mais reservado',
            itens: dadosFiltrados.filter((item) => item.avaliacoes >= 280),
          },
          {
            titulo: 'Próximos à praia',
            subtitulo:
              'Opções para quem deseja ficar perto do litoral e aproveitar melhor a viagem.',
            selo: 'Perto da praia',
            itens: dadosFiltrados.filter(
              (item) =>
                item.tags?.includes('Praia') ||
                item.descricao.toLowerCase().includes('praia')
            ),
          },
          {
            titulo: 'Próximos ao centro',
            subtitulo:
              'Hospedagens práticas para circular pela cidade com mais facilidade.',
            selo: 'Perto do centro',
            itens: dadosFiltrados.filter(
              (item) =>
                item.tags?.includes('Central') ||
                item.endereco?.toLowerCase().includes('centro')
            ),
          },
        ];

  if (selectedItem) {
    return <DetailPage item={selectedItem} onBack={() => setSelectedItem(null)} />;
  }

  return (
    <section className={styles.storesPage}>
      <section
        className={styles.hero}
        style={{ backgroundImage: `url(${bannerAtual})` }}
      >
        <div className={styles.heroOverlay}>
          <div className={styles.heroText}>
            <span>Sergipanidade Turismo</span>

            <h1>
              {categoriaAtiva === 'restaurantes'
                ? 'Descubra sabores de Sergipe'
                : 'Encontre sua hospedagem ideal'}
            </h1>

            <p>
              {categoriaAtiva === 'restaurantes'
                ? 'Explore restaurantes, comidas típicas e experiências gastronômicas pelo estado.'
                : 'Veja hotéis e pousadas para descansar e aproveitar melhor sua estadia.'}
            </p>
          </div>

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

            <div className={styles.filterWrapper}>
              <div 
                className={styles.selectField}
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                style={{ cursor: 'pointer' }}
              >
                <CategoryOutlinedIcon className={styles.searchIcon} />
                <span className={styles.categoryText}>{categoriaBusca}</span>
                <span className={`${styles.chevron} ${isFilterOpen ? styles.chevronOpen : ''}`}>
                  {Icon.chevron}
                </span>
              </div>

              <div className={`${styles.dropdown} ${isFilterOpen ? styles.dropdownActive : ''}`}>
                <div 
                  className={styles.dropdownItem} 
                  onClick={() => { setCategoriaBusca('Todas as Categorias'); setIsFilterOpen(false); }}
                >
                  <span className={styles.dropIcon} style={{ color: '#aaa' }}>{Icon.plus}</span>
                  <span>Todas as Categorias</span>
                </div>
                <div 
                  className={styles.dropdownItem} 
                  onClick={() => { setCategoriaBusca('Restaurantes'); setIsFilterOpen(false); }}
                >
                  <span className={styles.dropIcon} style={{ color: '#e86c2c' }}>{Icon.fork}</span>
                  <span>Restaurantes</span>
                </div>
                <div 
                  className={styles.dropdownItem} 
                  onClick={() => { setCategoriaBusca('Hotéis'); setIsFilterOpen(false); }}
                >
                  <span className={styles.dropIcon} style={{ color: '#4a7fd6' }}>{Icon.hotel}</span>
                  <span>Hotéis</span>
                </div>
                <div 
                  className={styles.dropdownItem} 
                  onClick={() => { setCategoriaBusca('Cultura'); setIsFilterOpen(false); }}
                >
                  <span className={styles.dropIcon} style={{ color: '#8b5cf6' }}>{Icon.house}</span>
                  <span>Cultura</span>
                </div>
              </div>
            </div>

            <button className={styles.searchButton}>
              <SearchIcon sx={{ fontSize: 18 }} />
              Buscar
            </button>
          </div>

          <div className={styles.tabs}>
            <div 
              className={styles.tabIndicator} 
              style={{ transform: categoriaAtiva === 'restaurantes' ? 'translateX(0)' : 'translateX(100%)' }}
            />
            <button
              className={
                categoriaAtiva === 'restaurantes'
                  ? `${styles.tabButton} ${styles.activeTab}`
                  : styles.tabButton
              }
              onClick={() => {
                setCategoriaAtiva('restaurantes');
                setCategoriaBusca('Todas as Categorias');
                setBusca('');
              }}
            >
              {Icon.fork}
              Restaurantes
            </button>

            <button
              className={
                categoriaAtiva === 'hoteis'
                  ? `${styles.tabButton} ${styles.activeTab}`
                  : styles.tabButton
              }
              onClick={() => {
                setCategoriaAtiva('hoteis');
                setCategoriaBusca('Todas as Categorias');
                setBusca('');
              }}
            >
              {Icon.hotel}
              Hotéis
            </button>
          </div>
        </div>
      </section>

      <section className={styles.content}>
        <div className={styles.titleRow}>
          <div>
            <h1>
              {categoriaAtiva === 'restaurantes'
                ? 'Restaurantes típicos'
                : 'Hotéis e Pousadas'}
            </h1>

            <p className={styles.resultCount}>
              {dadosFiltrados.length} estabelecimentos encontrados
            </p>
          </div>

          <button
            className={styles.filterButton}
            onClick={() => setFiltrosAbertos((prev) => !prev)}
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

        <div className={styles.pageIntro}>
          <p>
            {categoriaAtiva === 'restaurantes'
              ? 'Explore restaurantes selecionados em Sergipe, com opções de comida típica, ambientes familiares e experiências gastronômicas para diferentes estilos de viagem.'
              : 'Encontre hotéis e pousadas em Sergipe com boas avaliações, localização estratégica e opções para lazer, descanso ou viagens rápidas.'}
          </p>
        </div>

        <div className={styles.cardsGrid}>
          {dadosFiltrados.map((item) => (
            <StoreCard
              key={item.id}
              item={item}
              categoriaAtiva={categoriaAtiva}
              onSelect={setSelectedItem}
            />
          ))}
        </div>

        <div className={styles.extraSectionsWrapper}>
          {secoesExtras.map((secao) => (
            <HorizontalSection
              key={secao.titulo}
              titulo={secao.titulo}
              subtitulo={secao.subtitulo}
              itens={secao.itens}
              categoriaAtiva={categoriaAtiva}
              selo={secao.selo}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      </section>
    </section>
  );
};

export default Stores;