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
  },
];

const Stores: React.FC = () => {
  const [categoriaAtiva, setCategoriaAtiva] = useState<Categoria>('restaurantes');
  const [busca, setBusca] = useState('');
  const [categoriaBusca, setCategoriaBusca] = useState('Todas as Categorias');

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
              : 'Hotéis & Pousadas'}
          </h1>

          <button className={styles.filterButton}>
            <FilterAltOutlinedIcon sx={{ fontSize: 24 }} />
          </button>
        </div>

        {categoriaAtiva === 'hoteis' && (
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

                <button className={styles.detailsButton}>Ver detalhes</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};

export default Stores;
