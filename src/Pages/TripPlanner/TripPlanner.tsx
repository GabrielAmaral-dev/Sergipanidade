import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './TripPlanner.module.scss';
import { Map, Plus, X, Users, Star, MapPin, GripVertical, Calendar } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────
interface Establishment {
  id: string;
  nome: string;
  tipo: string;
  cidade: string;
  avaliacao: number;
  imagem: string;
  tempo: number;
  preco: number | string;
}

interface TimelineStep {
  id: string;
  time: string;
  est: Establishment;
}

interface DayRoute {
  id: string;
  dayNumber: number;
  date: string;
  steps: TimelineStep[];
}

// ─────────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────────
const ESTABLISHMENTS: Establishment[] = [
  { id: 'e1',  nome: 'Casa da Feijoada',         tipo: 'Restaurante', cidade: 'Aracaju',        avaliacao: 4.7, imagem: '/assets/restaurante-feijoada.jpg',        tempo: 90,  preco: 45 },
  { id: 'e2',  nome: 'Mandacaru',                tipo: 'Restaurante', cidade: 'Canindé',         avaliacao: 4.5, imagem: '/assets/restaurante-mandacaru.jpg',       tempo: 120, preco: 60 },
  { id: 'e3',  nome: 'Hotel Beira-Mar',           tipo: 'Hotel',       cidade: 'Aracaju',        avaliacao: 4.6, imagem: '/assets/hotel-beira-mar.jpg',             tempo: 0,   preco: 350 },
  { id: 'e4',  nome: 'Pousada Lua Nova',          tipo: 'Pousada',     cidade: 'Aracaju',        avaliacao: 4.8, imagem: '/assets/hotel-pousada-lua-nova.jpg',      tempo: 0,   preco: 220 },
  { id: 'e5',  nome: 'Pousada Xingó',             tipo: 'Pousada',     cidade: 'Canindé',        avaliacao: 4.8, imagem: '/assets/hotel-xingo.jpg',                 tempo: 0,   preco: 280 },
  { id: 'e6',  nome: 'Cantina Italiana',          tipo: 'Restaurante', cidade: 'Aracaju',        avaliacao: 4.0, imagem: '/assets/restaurante-cantina.jpg',        tempo: 90,  preco: 85 },
  { id: 'e7',  nome: 'Sabor Nordestino',          tipo: 'Restaurante', cidade: 'São Cristóvão', avaliacao: 4.8, imagem: '/assets/restaurante-sabor-nordestino.jpg',tempo: 80,  preco: 50 },
  { id: 'e8',  nome: 'Tempero do Agreste',        tipo: 'Restaurante', cidade: "Itaporanga",     avaliacao: 4.9, imagem: '/assets/restaurante-tempero-agreste.jpg', tempo: 70,  preco: 55 },
  { id: 'e9',  nome: 'Noriko Sushi',              tipo: 'Restaurante', cidade: 'Itabaiana',      avaliacao: 4.0, imagem: '/assets/restaurante-sushi.jpg',           tempo: 100, preco: 95 },
  { id: 'e10', nome: 'Hotel Villa Nova',           tipo: 'Hotel',       cidade: 'Barra dos Coqueiros', avaliacao: 4.3, imagem: '/assets/hotel-villa-nova.jpg',   tempo: 0,   preco: 300 },
  { id: 'e11', nome: 'Pousada Sheik',              tipo: 'Pousada',     cidade: 'Itabaiana',     avaliacao: 4.0, imagem: '/assets/hotel-sheik.jpg',                tempo: 0,   preco: 150 },
  { id: 'e12', nome: 'Hotel Palace',               tipo: 'Hotel',       cidade: "Itaporanga",    avaliacao: 4.9, imagem: '/assets/hotel-palace.jpg',               tempo: 0,   preco: 240 },
];

// Cards para o carrossel "Mais visitados de Aracaju"
const CAROUSEL_ITEMS = ESTABLISHMENTS.filter(e => e.cidade === 'Aracaju');

// Alturas variadas para efeito masonry autêntico (simula imagens em proportion diferentes)
const HEIGHTS: Record<string, number> = {
  e1: 220, e2: 165, e3: 260, e4: 200, e5: 180,
  e6: 240, e7: 170, e8: 210, e9: 195, e10: 230,
  e11: 180, e12: 250,
};

// Helper para gerar tempo baseado nos anteriores
function computeTime(steps: TimelineStep[], newEst: Establishment): string {
  if (steps.length === 0) return '09:00';
  const last = steps[steps.length - 1];
  const [h, m] = last.time.split(':').map(Number);
  const total = h * 60 + m + last.est.tempo + 30;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

// ─────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────
export default function TripPlanner() {
  const navigate = useNavigate();

  const [activeDayId, setActiveDayId] = useState<string>('d1');
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');

  const [routes, setRoutes] = useState<DayRoute[]>([
    {
      id: 'd1', dayNumber: 1, date: '12 Out',
      steps: [
        { id: 's1', time: '09:00', est: ESTABLISHMENTS[0] },
        { id: 's2', time: '11:00', est: ESTABLISHMENTS[6] },
      ]
    },
    { id: 'd2', dayNumber: 2, date: '13 Out', steps: [] },
  ]);

  // ─── Drag state from grid ────────────────────────────────────────
  const draggingFromGrid = useRef<Establishment | null>(null);
  const [dropZoneActive, setDropZoneActive] = useState(false);

  // ─── Drag state inside timeline (reorder) ────────────────────────
  const draggingTimelineId = useRef<string | null>(null);
  const [dragOverTimelineId, setDragOverTimelineId] = useState<string | null>(null);
  const [draggingCardId, setDraggingCardId] = useState<string | null>(null);

  // ─── Active route ─────────────────────────────────────────────────
  const activeRoute = routes.find(r => r.id === activeDayId)!;

  // ─── Add step ─────────────────────────────────────────────────────
  const addStep = useCallback((est: Establishment) => {
    setRoutes(prev => prev.map(route => {
      if (route.id !== activeDayId) return route;
      const newTime = computeTime(route.steps, est);
      return {
        ...route,
        steps: [...route.steps, { id: `step_${Date.now()}`, time: newTime, est }]
      };
    }));
  }, [activeDayId]);

  // ─── Remove step ──────────────────────────────────────────────────
  const removeStep = (stepId: string) => {
    setRoutes(prev => prev.map(r =>
      r.id === activeDayId
        ? { ...r, steps: r.steps.filter(s => s.id !== stepId) }
        : r
    ));
  };

  // ─── DRAG FROM GRID: handlers ────────────────────────────────────
  const onGridDragStart = (e: React.DragEvent, est: Establishment) => {
    draggingFromGrid.current = est;
    e.dataTransfer.effectAllowed = 'copy';
    // Add a ghost image
    const el = e.currentTarget as HTMLElement;
    e.dataTransfer.setDragImage(el, el.offsetWidth / 2, el.offsetHeight / 2);
  };

  const onGridDragEnd = () => {
    draggingFromGrid.current = null;
    setDropZoneActive(false);
  };

  // Sidebar as drop target
  const onSidebarDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (draggingFromGrid.current) setDropZoneActive(true);
  };

  const onSidebarDragLeave = () => {
    setDropZoneActive(false);
  };

  const onSidebarDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDropZoneActive(false);
    if (draggingFromGrid.current) {
      addStep(draggingFromGrid.current);
      draggingFromGrid.current = null;
    }
  };

  // ─── DRAG WITHIN TIMELINE: handlers ─────────────────────────────
  const onTimelineDragStart = (e: React.DragEvent, stepId: string) => {
    e.stopPropagation(); // Don't bubble to sidebar drop handler
    draggingTimelineId.current = stepId;
    setDraggingCardId(stepId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const onTimelineDragOver = (e: React.DragEvent, stepId: string) => {
    e.preventDefault();
    e.stopPropagation();
    if (draggingTimelineId.current && draggingTimelineId.current !== stepId) {
      setDragOverTimelineId(stepId);
    }
  };

  const onTimelineDrop = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const sourceId = draggingTimelineId.current;
    if (!sourceId || sourceId === targetId) return;

    setRoutes(prev => prev.map(r => {
      if (r.id !== activeDayId) return r;
      const steps = [...r.steps];
      const srcIdx = steps.findIndex(s => s.id === sourceId);
      const tgtIdx = steps.findIndex(s => s.id === targetId);
      if (srcIdx === -1 || tgtIdx === -1) return r;
      const [moved] = steps.splice(srcIdx, 1);
      steps.splice(tgtIdx, 0, moved);
      return { ...r, steps };
    }));

    draggingTimelineId.current = null;
    setDragOverTimelineId(null);
    setDraggingCardId(null);
  };

  const onTimelineDragEnd = () => {
    draggingTimelineId.current = null;
    setDragOverTimelineId(null);
    setDraggingCardId(null);
  };

  return (
    <div className={styles.container}>

      {/* ── SIDEBAR ─────────────────────────────────────────── */}
      <aside
        className={styles.sidebar}
        onDragOver={onSidebarDragOver}
        onDragLeave={onSidebarDragLeave}
        onDrop={onSidebarDrop}
      >
        {/* Header */}
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarTitleRow}>
            <h1>Meu Roteiro</h1>
          </div>
          <p className={styles.sidebarSubtitle}>
            Arraste locais para cá ou adicione pelo botão.
          </p>

          {/* Friends row */}
          <div className={styles.friendsRow}>
            <div className={styles.avatarStack}>
              <div className={styles.avatar}>EU</div>
              <div className={styles.avatar} style={{ background: '#4A7FD6' }}>MB</div>
              <div className={styles.avatar} style={{ background: '#7C3AED' }}>JP</div>
            </div>
            <button className={styles.inviteBtn} onClick={() => setIsInviteOpen(true)}>
              <Plus size={12} strokeWidth={3} /> Convidar
            </button>
          </div>
        </div>

        {/* Day Tabs */}
        <div className={styles.dayTabs}>
          {routes.map(r => (
            <button
              key={r.id}
              className={`${styles.dayTab} ${activeDayId === r.id ? styles.activeTab : ''}`}
              onClick={() => setActiveDayId(r.id)}
            >
              Dia {r.dayNumber} · {r.date}
            </button>
          ))}
        </div>

        {/* Timeline body */}
        <div className={styles.timelineBody}>
          {/* Drop zone flash */}
          {dropZoneActive && (
            <div className={styles.timelineDropZone}>
              ✦ Solte aqui para adicionar ao Dia {activeRoute.dayNumber}
            </div>
          )}

          {activeRoute.steps.length === 0 && !dropZoneActive ? (
            <div className={styles.emptyTimeline}>
              <Calendar size={40} className={styles.emptyIcon} />
              <h3>Nenhum local ainda</h3>
              <p>Arraste um card da direita ou clique em "Adicionar" nos cards.</p>
            </div>
          ) : (
            <div className={styles.timelineList}>
              {activeRoute.steps.map((step, idx) => (
                <div
                  key={step.id}
                  className={`
                    ${styles.timelineItem}
                    ${draggingCardId === step.id ? styles.dragging : ''}
                    ${dragOverTimelineId === step.id ? styles.dragOver : ''}
                  `}
                  draggable
                  onDragStart={e => onTimelineDragStart(e, step.id)}
                  onDragOver={e => onTimelineDragOver(e, step.id)}
                  onDrop={e => onTimelineDrop(e, step.id)}
                  onDragEnd={onTimelineDragEnd}
                >
                  {/* Orange bullet on the gray rail */}
                  <div className={styles.timelineBullet} />

                  {/* TIMELINE CARD */}
                  <div className={styles.timelineCard}>
                    <img
                      className={styles.timelineCardImage}
                      src={step.est.imagem}
                      alt={step.est.nome}
                    />
                    {/* Gradient bleed from photo → white */}
                    <div className={styles.timelineCardGradient} />

                    <div className={styles.timelineCardBody}>
                      <div className={styles.timelineCardInfo}>
                        <p className={styles.tcName}>{step.est.nome}</p>
                        <div className={styles.tcMeta}>
                          <span className={styles.tcType}>{step.est.tipo}</span>
                          <span>·</span>
                          <MapPin size={11} />
                          <span>{step.est.cidade}</span>
                          <span>·</span>
                          <Star size={11} fill="#FFD60A" color="#FFD60A" />
                          <span>{step.est.avaliacao}</span>
                        </div>
                      </div>
                      <button
                        className={styles.tcRemoveBtn}
                        onClick={() => removeStep(step.id)}
                        title="Remover"
                      >
                        <X size={12} strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* ── EXPLORE AREA ────────────────────────────────────── */}
      <main className={styles.exploreArea}>

        {/* Top bar */}
        <div className={styles.exploreHeader}>
          <h2>Explorar Locais</h2>
          <button className={styles.mapNavBtn} onClick={() => navigate('/mapa')}>
            <Map size={16} />
            Ver no Mapa
          </button>
        </div>

        {/* CAROUSEL – Mais visitados de Aracaju */}
        <div className={styles.carouselSection}>
          <p className={styles.carouselLabel}>⭐ Mais visitados de Aracaju</p>
          <div className={styles.carouselTrack}>
            {CAROUSEL_ITEMS.map(est => (
              <div
                key={`car-${est.id}`}
                className={styles.carouselCard}
                draggable
                onDragStart={e => onGridDragStart(e, est)}
                onDragEnd={onGridDragEnd}
                title={`Arraste para adicionar: ${est.nome}`}
              >
                <img src={est.imagem} alt={est.nome} />
                <div className={styles.carouselCardOverlay}>
                  <p className={styles.carouselCardName}>{est.nome}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MASONRY PINTEREST GRID */}
        <div className={styles.masonryGrid}>
          {ESTABLISHMENTS.map(est => (
            <div
              key={est.id}
              className={`${styles.pinterestCard} ${draggingCardId ? styles.isDraggingActive : ''}`}
              draggable
              onDragStart={e => onGridDragStart(e, est)}
              onDragEnd={onGridDragEnd}
              title={`Arraste para adicionar ao roteiro: ${est.nome}`}
            >
              <img
                src={est.imagem}
                alt={est.nome}
                style={{ height: `${HEIGHTS[est.id] ?? 200}px`, objectFit: 'cover' }}
              />

              {/* Hover overlay */}
              <div className={styles.pinterestOverlay}>
                <p className={styles.poName}>{est.nome}</p>
                <p className={styles.poCity}>
                  <MapPin size={11} /> {est.cidade}
                </p>
                <div className={styles.poMeta}>
                  <span className={styles.poType}>{est.tipo}</span>
                  <span className={styles.poRating}>
                    <Star size={12} fill="#FFD60A" color="#FFD60A" /> {est.avaliacao}
                  </span>
                </div>
              </div>

              {/* Drag grip hint */}
              <div className={styles.dragHint}>
                <GripVertical size={14} color="white" />
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ── INVITE MODAL ─────────────────────────────────────── */}
      {isInviteOpen && (
        <div className={styles.modalOverlay} onClick={() => setIsInviteOpen(false)}>
          <div className={styles.modalBox} onClick={e => e.stopPropagation()}>
            <button className={styles.modalCloseBtn} onClick={() => setIsInviteOpen(false)}>
              <X size={16} />
            </button>
            <Users size={36} color="#E86C2C" />
            <h3>Viaje com a galera!</h3>
            <p>
              Convide amigos para co-editar e visualizar este roteiro em tempo real.
            </p>
            <div className={styles.inviteInputRow}>
              <input
                type="email"
                placeholder="E-mail do amigo..."
                value={inviteEmail}
                onChange={e => setInviteEmail(e.target.value)}
                autoFocus
              />
              <button
                onClick={() => {
                  if (inviteEmail) {
                    alert(`Convite enviado para ${inviteEmail}!`);
                    setInviteEmail('');
                    setIsInviteOpen(false);
                  }
                }}
              >
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
