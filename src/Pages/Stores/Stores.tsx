import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './Stores.module.scss';


import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import SearchIcon from "@mui/icons-material/Search";
import FilterAltOutlinedIcon from "@mui/icons-material/FilterAltOutlined";
import StarIcon from "@mui/icons-material/Star";
import PoolOutlinedIcon from "@mui/icons-material/PoolOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import WifiOutlinedIcon from "@mui/icons-material/WifiOutlined";

type Categoria = 'restaurantes' | 'hoteis';
export interface IEstabelecimento {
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
}
class Estabelecimento implements IEstabelecimento {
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




 constructor(dados: IEstabelecimento) {
   this.id = dados.id;
   this.nome = dados.nome;
   this.tipo = dados.tipo;
   this.cidade = dados.cidade;
   this.descricao = dados.descricao;
   this.avaliacao = dados.avaliacao;
   this.avaliacoes = dados.avaliacoes;
   this.imagem = dados.imagem;
   this.galeria = dados.galeria;
   this.endereco = dados.endereco;
   this.telefone = dados.telefone;
   this.horario = dados.horario;
   this.preco = dados.preco;
   this.sobre = dados.sobre;
   this.destaques = dados.destaques;
   this.tags = dados.tags;
 }


 getEstrelas(): number {
   return Math.round(this.avaliacao);
 }


 getPrecoLabel(): string {
   if (this.preco === '$') return '$ – Econômico';
   if (this.preco === '$$') return '$$ – Moderado';
   return '$$$ – Premium';
 }
}


class Restaurante extends Estabelecimento {
 constructor(dados: IEstabelecimento) {
   super({ ...dados, tipo: dados.tipo || 'Restaurante' });
 }


 getTipoIcone(): string {
   return '🍽️';
 }
}


class Hotel extends Estabelecimento {
 constructor(dados: IEstabelecimento) {
   super({ ...dados, tipo: dados.tipo || 'Hotel' });
 }


 getTipoIcone(): string {
   return '🏨';
 }
}


// Mantém como interface (não como type) e a classe implementa:




 class CasaDaFeijoada extends Restaurante {
 constructor() {
   super({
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
   });
 }
}


class Mandacaru extends Restaurante {
 constructor() {
   super({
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
     endereco: 'Av. Deputado Bezerra, 780 – Centro, Canindé – SE',
     telefone: '(79) 3461-9900',
     horario: 'Seg–Dom: 11h às 15h / 18h às 23h',
     preco: '$$$',
     sobre: 'O Mandacaru é um dos restaurantes mais tradicionais do sertão sergipano, com ambiente decorado ao estilo forró pé-de-serra.',
     destaques: ['Buchada de bode', 'Carne de sol na pedra', 'Sarapatel', 'Mocotó'],
     tags: ['Sertanejo', 'Festivo', 'Grupos'],
   });
 }
}


class SaborNordestino extends Restaurante {
 constructor() {
   super({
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
     endereco: 'Praça São Francisco, 12 – Centro Histórico, São Cristóvão – SE',
     telefone: '(79) 3261-3344',
     horario: 'Qui–Dom: 11h às 16h',
     preco: '$$',
     sobre: 'Localizado no coração do centro histórico de São Cristóvão, cidade mais antiga de Sergipe, serve pratos típicos em ambiente colonial encantador.',
     destaques: ['Arrumadinho', 'Feijão verde com carne de sol', 'Tapioca recheada', 'Queijo coalho grelhado'],
     tags: ['Histórico', 'Turístico', 'Almoço'],
   });
 }
}


class CantinaItaliana extends Restaurante {
 constructor() {
   super({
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
     endereco: 'Rua Laranjeiras, 1024 – Salgado Filho, Aracaju – SE',
     telefone: '(79) 3218-7788',
     horario: 'Ter–Dom: 12h às 15h / 19h às 23h',
     preco: '$$$',
     sobre: 'A Cantina Italiana traz os sabores autênticos da Itália para Aracaju. Com massas artesanais produzidas diariamente e ambiente que remete às trattorias do norte italiano.',
     destaques: ['Lasanha bolognesa', 'Ossobuco', 'Risoto de funghi', 'Tiramisù artesanal'],
     tags: ['Italiano', 'Romântico', 'Jantar'],
   });
 }
}


class TemperoDoAgreste extends Restaurante {
 constructor() {
   super({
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
     endereco: "Rua Coronel Charinho, 330 – Centro, Itaporanga d'Ajuda – SE",
     telefone: '(79) 3269-1122',
     horario: 'Sex–Dom: 11h às 16h',
     preco: '$',
     sobre: 'O Tempero do Agreste é uma joia escondida no interior sergipano. Com receitas transmitidas por quatro gerações, serve iguarias do agreste em porções generosas.',
     destaques: ['Espetinho de carne seca', 'Maxixe com camarão', 'Galinha caipira guisada', 'Rapadura com queijo'],
     tags: ['Interiorano', 'Econômico', 'Autêntico'],
   });
 }
}


class NorikoSushi extends Restaurante {
 constructor() {
   super({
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
     endereco: 'Av. Etelvino Mendonça, 567 – Centro, Itabaiana – SE',
     telefone: '(79) 3431-5566',
     horario: 'Seg–Sáb: 18h às 23h | Dom: 12h às 22h',
     preco: '$$$',
     sobre: 'O Noriko Sushi trouxe a tradição da culinária japonesa para Itabaiana, com ingredientes frescos e criações exclusivas com ingredientes regionais sergipanos.',
     destaques: ['Hot roll com coalho', 'Sashimi premium', 'Temaki de camarão', 'Uramaki especial da casa'],
     tags: ['Japonês', 'Contemporâneo', 'Jantar'],
   });
 }
}


export const restaurantes: Restaurante[] = [
 new CasaDaFeijoada(),
 new Mandacaru(),
 new SaborNordestino(),
 new CantinaItaliana(),
 new TemperoDoAgreste(),
 new NorikoSushi(),
];


class PousadaLuaNova extends Hotel {
 constructor() {
   super({
     id: 1,
     nome: 'Pousada lua nova',
     tipo: 'Pousada',
     cidade: 'Aracaju',
     descricao: 'Aconchegante em contato com a natureza',
     avaliacao: 4.8,
     avaliacoes: 280,
     imagem: '/assets/hotel-pousada-lua-nova.jpg',
     galeria: ['/assets/hotel-pousada-lua-nova.jpg', '/assets/hotel-pousada-lua-nova-2.jpg', '/assets/hotel-pousada-lua-nova-3.jpg'],
     endereco: 'Estrada do Mosqueiro, km 3 – Aracaju – SE',
     telefone: '(79) 3243-1100',
     horario: 'Check-in: 14h | Check-out: 12h',
     preco: '$$',
     sobre: 'A Pousada Lua Nova oferece uma experiência única em meio à natureza sergipana, com chalés aconchegantes e café da manhã regional.',
     destaques: ['Café da manhã incluso', 'Área verde', 'Piscina natural', 'Wi-Fi gratuito'],
     tags: ['Natureza', 'Romântico', 'Família'],
   });
 }
}


class HotelBeiraMarClass extends Hotel {
 constructor() {
   super({
     id: 2,
     nome: 'Hotel Beira-Mar',
     tipo: 'Hotel',
     cidade: 'Aracaju',
     descricao: 'Vista privilegiada e quartos confortáveis',
     avaliacao: 4.6,
     avaliacoes: 410,
     imagem: '/assets/hotel-beira-mar.jpg',
     galeria: ['/assets/hotel-beira-mar.jpg', '/assets/hotel-beira-mar-2.jpg', '/assets/hotel-beira-mar-3.jpg'],
     endereco: 'Av. Atlântica, 1500 – Atalaia, Aracaju – SE',
     telefone: '(79) 3211-8800',
     horario: 'Check-in: 15h | Check-out: 11h',
     preco: '$$$',
     sobre: 'O Hotel Beira-Mar é referência em hospedagem na orla de Aracaju, com vista privilegiada para o mar e restaurante próprio.',
     destaques: ['Vista para o mar', 'Restaurante próprio', 'Academia', 'Estacionamento'],
     tags: ['Praia', 'Negócios', 'Luxo'],
   });
 }
}


class PousadaXingo extends Hotel {
 constructor() {
   super({
     id: 3,
     nome: 'Pousada Xingó',
     tipo: 'Pousada',
     cidade: 'Canindé',
     descricao: 'Piscina e vista natural para os cânions',
     avaliacao: 4.7,
     avaliacoes: 320,
     imagem: '/assets/hotel-xingo.jpg',
     galeria: ['/assets/hotel-xingo.jpg', '/assets/hotel-xingo-2.jpg', '/assets/hotel-xingo-3.jpg'],
     endereco: 'Rua do Cânion, 88 – Canindé de São Francisco – SE',
     telefone: '(79) 3461-2200',
     horario: 'Check-in: 14h | Check-out: 12h',
     preco: '$$',
     sobre: 'Localizada às margens do Rio São Francisco, a Pousada Xingó oferece vista deslumbrante para os cânions do sertão sergipano.',
     destaques: ['Passeio de barco', 'Trilhas guiadas', 'Piscina com vista', 'Café regional'],
     tags: ['Ecoturismo', 'Aventura', 'Cânions'],
   });
 }
}


class PousadaSheik extends Hotel {
 constructor() {
   super({
     id: 4,
     nome: 'Pousada Sheik',
     tipo: 'Pousada',
     cidade: 'Itabaiana',
     descricao: 'Opção econômica e confortável',
     avaliacao: 4.0,
     avaliacoes: 168,
     imagem: '/assets/hotel-sheik.jpg',
     galeria: ['/assets/hotel-sheik.jpg', '/assets/hotel-sheik-2.jpg', '/assets/hotel-sheik-3.jpg'],
     endereco: 'Rua Fausto Cardoso, 320 – Centro, Itabaiana – SE',
     telefone: '(79) 3431-4455',
     horario: 'Check-in: 13h | Check-out: 11h',
     preco: '$',
     sobre: 'A Pousada Sheik é a escolha certa para quem busca conforto com custo-benefício em Itabaiana, com localização central.',
     destaques: ['Café da manhã', 'Estacionamento gratuito', 'TV a cabo', 'Ar-condicionado'],
     tags: ['Econômico', 'Central', 'Executivo'],
   });
 }
}


class HotelPalace extends Hotel {
 constructor() {
   super({
     id: 5,
     nome: 'Hotel Palace',
     tipo: 'Hotel',
     cidade: 'Itaporanga',
     descricao: 'Hotel central ideal para estadias rápidas',
     avaliacao: 4.9,
     avaliacoes: 180,
     imagem: '/assets/hotel-palace.jpg',
     galeria: ['/assets/hotel-palace.jpg', '/assets/hotel-palace-2.jpg', '/assets/hotel-palace-3.jpg'],
     endereco: "Praça Fausto Cardoso, 10 – Centro, Itaporanga d'Ajuda – SE",
     telefone: '(79) 3269-3300',
     horario: 'Check-in: 14h | Check-out: 12h',
     preco: '$$',
     sobre: 'O Hotel Palace é o mais bem avaliado da região de Itaporanga, com atendimento personalizado e instalações modernas.',
     destaques: ['Salão de eventos', 'Café da manhã reforçado', 'Wi-Fi de alta velocidade', 'Serviço de quarto'],
     tags: ['Negócios', 'Eventos', 'Conforto'],
   });
 }
}


class HotelVillaNova extends Hotel {
 constructor() {
   super({
     id: 6,
     nome: 'Hotel Villa Nova',
     tipo: 'Hotel',
     cidade: 'Barra dos Coqueiros',
     descricao: 'Hotel confortável próximo à praia',
     avaliacao: 4.3,
     avaliacoes: 530,
     imagem: '/assets/hotel-villa-nova.jpg',
     galeria: ['/assets/hotel-villa-nova.jpg', '/assets/hotel-villa-nova-2.jpg', '/assets/hotel-villa-nova-3.jpg'],
     endereco: 'Av. Beira Mar, 450 – Barra dos Coqueiros – SE',
     telefone: '(79) 3261-7700',
     horario: 'Check-in: 15h | Check-out: 11h',
     preco: '$$$',
     sobre: 'O Hotel Villa Nova fica a poucos metros da praia da Barra dos Coqueiros, com piscina, restaurante e área de lazer completa.',
     destaques: ['Acesso à praia', 'Piscina adulto e infantil', 'Restaurante', 'Playground'],
     tags: ['Praia', 'Família', 'Lazer'],
   });
 }
}


export const hoteis: Hotel[] = [
 new PousadaLuaNova(),
 new HotelBeiraMarClass(),
 new PousadaXingo(),
 new PousadaSheik(),
 new HotelPalace(),
 new HotelVillaNova(),
];


const DetailPage: React.FC<{ item: Estabelecimento; onBack: () => void }> = ({ item, onBack }) => {
 const [activeImg, setActiveImg] = useState(0);
 const galeria = item.galeria ?? [item.imagem];


 return (
   <div className={styles.detailPage}>


     {/* HERO */}
     <div className={styles.detailHero}>
       <img
          src={galeria[activeImg]}
          alt={item.nome}
          className={styles.detailHeroImg}
        />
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
 const [selectedItem, setSelectedItem] = useState<Estabelecimento | null>(null);


 const toggleFiltros = () => {
 setFiltrosAbertos((prev) => !prev);
};


 const dadosAtuais : Estabelecimento[] = categoriaAtiva === 'restaurantes' ? restaurantes : hoteis;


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

  const secoesExtras =
    categoriaAtiva === "restaurantes"
      ? [
          {
            titulo: "Mais visitados",
            subtitulo:
              "Restaurantes populares entre os visitantes, com boas avaliações e maior procura.",
            selo: "Mais visitado",
            itens: dadosFiltrados.filter((item) => item.avaliacoes >= 180),
          },
          {
            titulo: "Comida típica",
            subtitulo:
              "Sabores regionais para conhecer melhor a culinária sergipana.",
            selo: "Comida típica",
            itens: dadosFiltrados.filter((item) =>
              item.descricao.toLowerCase().includes("típica"),
            ),
          },
          {
            titulo: "Próximos ao centro",
            subtitulo:
              "Boas opções em regiões centrais ou de fácil acesso para turistas.",
            selo: "Perto do centro",
            itens: dadosFiltrados.filter(
              (item) =>
                item.cidade === "Aracaju" ||
                item.cidade === "Itabaiana" ||
                item.endereco?.toLowerCase().includes("centro"),
            ),
          },
        ]
      : [
          {
            titulo: "Mais reservados",
            subtitulo:
              "Hospedagens com maior procura entre visitantes que passam por Sergipe.",
            selo: "Mais reservado",
            itens: dadosFiltrados.filter((item) => item.avaliacoes >= 280),
          },
          {
            titulo: "Próximos à praia",
            subtitulo:
              "Opções para quem deseja ficar perto do litoral e aproveitar melhor a viagem.",
            selo: "Perto da praia",
            itens: dadosFiltrados.filter(
              (item) =>
                item.tags?.includes("Praia") ||
                item.descricao.toLowerCase().includes("praia"),
            ),
          },
          {
            titulo: "Próximos ao centro",
            subtitulo:
              "Hospedagens práticas para circular pela cidade com mais facilidade.",
            selo: "Perto do centro",
            itens: dadosFiltrados.filter(
              (item) =>
                item.tags?.includes("Central") ||
                item.endereco?.toLowerCase().includes("centro"),
            ),
          },
        ];

  if (selectedItem) {
    return (
      <DetailPage item={selectedItem} onBack={() => setSelectedItem(null)} />
    );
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
              {categoriaAtiva === "restaurantes"
                ? "Descubra sabores de Sergipe"
                : "Encontre sua hospedagem ideal"}
            </h1>

            <p>
              {categoriaAtiva === "restaurantes"
                ? "Explore restaurantes, comidas típicas e experiências gastronômicas pelo estado."
                : "Veja hotéis e pousadas para descansar e aproveitar melhor sua estadia."}
            </p>
          </div>

          <div className={styles.searchBox}>
            <div className={styles.searchField}>
              <LocationOnOutlinedIcon className={styles.searchIcon} />

              <input
                type="text"
                placeholder={
                  categoriaAtiva === "restaurantes"
                    ? "Digite o nome do restaurante"
                    : "Digite o nome do hotel"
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

        <div className={styles.pageIntro}>
          <p>
            {categoriaAtiva === "restaurantes"
              ? "Explore restaurantes selecionados em Sergipe, com opções de comida típica, ambientes familiares e experiências gastronômicas para diferentes estilos de viagem."
              : "Encontre hotéis e pousadas em Sergipe com boas avaliações, localização estratégica e opções para lazer, descanso ou viagens rápidas."}
          </p>
        </div>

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
 );
};


export default Stores;
