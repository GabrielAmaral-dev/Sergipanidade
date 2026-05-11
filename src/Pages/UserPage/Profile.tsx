import React, { useState, useRef, useEffect } from 'react';
import styles from './Profile.module.scss';

// Ícones do Material UI
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MapIcon from '@mui/icons-material/Map';
import EditIcon from '@mui/icons-material/Edit';
import CloseIcon from '@mui/icons-material/Close';
import SettingsIcon from '@mui/icons-material/Settings';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import StarIcon from '@mui/icons-material/Star';
import LockIcon from '@mui/icons-material/Lock';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import VpnKeyIcon from '@mui/icons-material/VpnKey';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';

const Profile: React.FC = () => {
  // Aba inicial: Medalhas
  const [activeTab, setActiveTab] = useState<'medalhas' | 'locais'>('medalhas');

  const [user, setUser] = useState({
    name: "Viajante Sergipano",
    username: "viajante_aju",
    pronouns: "Ele/Dele",
    location: "Aracaju, SE",
    level: "Explorador Nível 5",
    bio: "Apaixonado pela culinária de Aracaju e pelas praias do litoral sul.",
    stats: { visited: 12, reviews: 8, medals: 4 },
    visitedPlacesDetailed: [
      { id: 1, name: "Praia de Atalaia", type: "Praia", date: "08 Mai 2026", rating: 5 },
      { id: 2, name: "Museu da Gente Sergipana", type: "Cultura", date: "02 Mai 2026", rating: 5 },
      { id: 3, name: "Cânion do Xingó", type: "Natureza", date: "15 Abr 2026", rating: 4 },
      { id: 4, name: "Passarela do Caranguejo", type: "Gastronomia", date: "10 Abr 2026", rating: 5 },
      { id: 5, name: "Orla Pôr do Sol", type: "Lazer", date: "28 Mar 2026", rating: 4 }
    ]
  });

  // Estados das Modais
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [currentAvatar, setCurrentAvatar] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editPronouns, setEditPronouns] = useState("");
  const [editLocation, setEditLocation] = useState("");
  const [editBio, setEditBio] = useState("");
  const [isPrivacyMenuOpen, setIsPrivacyMenuOpen] = useState(false);

  // Bloquear scroll do fundo quando modal estiver aberta
  useEffect(() => {
    if (isSettingsModalOpen || isPhotoModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isSettingsModalOpen, isPhotoModalOpen]);

  const handleOpenPhotoModal = () => { setIsPhotoModalOpen(true); setSelectedImage(null); setPreviewUrl(currentAvatar); };
  const handleClosePhotoModal = () => { setIsPhotoModalOpen(false); setSelectedImage(null); setPreviewUrl(null); };
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSavePhoto = () => { if (selectedImage) setCurrentAvatar(previewUrl); handleClosePhotoModal(); };

  const handleOpenSettingsModal = () => {
    setEditName(user.name); setEditUsername(user.username); setEditPronouns(user.pronouns); setEditLocation(user.location); setEditBio(user.bio);   
    setIsSettingsModalOpen(true);
    setIsPrivacyMenuOpen(false);
  };
  
  const handleCloseSettingsModal = () => setIsSettingsModalOpen(false);
  
  const handleSaveSettings = () => {
    setUser(prev => ({ ...prev, name: editName, username: editUsername, pronouns: editPronouns, location: editLocation, bio: editBio }));
    handleCloseSettingsModal();
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        
        {/* header */}
        <section className={styles.headerCard}>
          <button className={styles.settingsBtn} title="Editar Perfil" onClick={handleOpenSettingsModal}>
            <SettingsIcon />
          </button>
          
          <div className={styles.avatarWrapper}>
            {currentAvatar ? (
                <img src={currentAvatar} alt="Avatar" className={styles.avatarImage} />
            ) : (
                <AccountCircleIcon className={styles.avatarIcon} />
            )}
            <button className={styles.editBtn} onClick={handleOpenPhotoModal} title="Alterar foto">
                <EditIcon />
            </button>
          </div>
          
          <h2 className={styles.userName}>{user.name} <span className={styles.userPronouns}>({user.pronouns})</span></h2>
          <p className={styles.userUsername}>@{user.username}</p>
          <p className={styles.userLocation}><LocationOnIcon fontSize="small" /> {user.location}</p>
          <span className={styles.userLevel}>{user.level}</span>
          <p className={styles.userBio}>{user.bio}</p>
        </section>

        {/* abas clicáveis */}
        <section className={styles.statsGrid}>
          <div 
            className={`${styles.statTile} ${activeTab === 'medalhas' ? styles.activeTile : ''}`}
            onClick={() => setActiveTab('medalhas')}
          >
            <EmojiEventsIcon className={styles.statIcon} />
            <div className={styles.statInfo}>
              <strong>{user.stats.medals}</strong>
              <span>Medalhas</span>
            </div>
          </div>

          <div 
            className={`${styles.statTile} ${activeTab === 'locais' ? styles.activeTile : ''}`}
            onClick={() => setActiveTab('locais')}
          >
            <MapIcon className={styles.statIcon} />
            <div className={styles.statInfo}>
              <strong>{user.stats.visited}</strong>
              <span>Locais</span>
            </div>
          </div>
        </section>

        {/* conteúdo dinâmico */}
        <div className={styles.tabContent}>
          {activeTab === 'medalhas' ? (
            <section className={styles.passportSection}>
              <h3 className={styles.sectionTitle}>Meu Passaporte</h3>
              <div className={styles.medalsGrid}>
                <div className={`${styles.medal} ${styles.unlocked}`} title="Visitou 10 praias">
                  <div className={styles.medalIcon}>🦀</div>
                  <span>Caranguejo de Ouro</span>
                </div>
                <div className={`${styles.medal} ${styles.unlocked}`} title="Fez 5 avaliações">
                  <div className={styles.medalIcon}>☀️</div>
                  <span>Sol de Atalaia</span>
                </div>
                <div className={styles.medal} title="Visite 3 museus para desbloquear">
                  <div className={styles.medalIcon}>⛪</div>
                  <span>Historiador</span>
                </div>
                <div className={styles.medal} title="Passeio no Cânion necessário">
                  <div className={styles.medalIcon}>⛵</div>
                  <span>Navegador</span>
                </div>
              </div>
            </section>
          ) : (
            <section className={styles.visitedDetailedSection}>
              {user.visitedPlacesDetailed.map((place) => (
                <div key={place.id} className={styles.placeCard}>
                  <div className={styles.placeIconWrapper}><LocationOnIcon className={styles.placeCardIcon} /></div>
                  <div className={styles.placeDetails}>
                    <h4>{place.name}</h4>
                    <span className={styles.placeType}>{place.type}</span>
                    <div className={styles.placeMeta}>
                      <span className={styles.placeDate}><CalendarTodayIcon fontSize="small" /> {place.date}</span>
                      <span className={styles.placeRating}>
                        {[...Array(place.rating)].map((_, i) => <StarIcon key={i} fontSize="small" className={styles.starIcon} />)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>

      {/* modal foto */}
      {isPhotoModalOpen && (
        <div className={styles.modalOverlay} onClick={handleClosePhotoModal}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Editar Foto</h3>
              <button className={styles.closeModalBtn} onClick={handleClosePhotoModal}><CloseIcon /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.previewAvatarWrapper}>
                {previewUrl ? <img src={previewUrl} alt="Preview" className={styles.previewAvatarImage} /> : <AccountCircleIcon className={styles.previewAvatarIcon} />}
              </div>
              <input type="file" accept="image/*" ref={fileInputRef} style={{display: 'none'}} onChange={handleFileChange} />
              <button className={styles.chooseImageBtn} onClick={() => fileInputRef.current?.click()}>Escolher Imagem</button>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.cancelBtn} onClick={handleClosePhotoModal}>Cancelar</button>
              <button className={styles.saveBtn} onClick={handleSavePhoto} disabled={!selectedImage}>Salvar</button>
            </div>
          </div>
        </div>
      )}

      {/* modal config */}
      {isSettingsModalOpen && (
        <div className={styles.modalOverlay} onClick={handleCloseSettingsModal}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h3>Editar Perfil</h3>
              <button className={styles.closeModalBtn} onClick={handleCloseSettingsModal}><CloseIcon /></button>
            </div>
            <div className={styles.scrollableBody}>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nome de Exibição</label>
                <input type="text" className={styles.inputField} value={editName} onChange={e => setEditName(e.target.value)} />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Nome de Usuário (@)</label>
                <input type="text" className={styles.inputField} value={editUsername} onChange={e => setEditUsername(e.target.value)} />
              </div>
              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Pronomes</label>
                  <input type="text" className={styles.inputField} value={editPronouns} onChange={e => setEditPronouns(e.target.value)} />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.formLabel}>Localização</label>
                  <input type="text" className={styles.inputField} value={editLocation} onChange={e => setEditLocation(e.target.value)} />
                </div>
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel}>Biografia</label>
                <textarea className={styles.textareaField} rows={3} value={editBio} onChange={e => setEditBio(e.target.value)} />
              </div>

              <div className={styles.privacySection}>
                <div className={styles.privacyHeader} onClick={() => setIsPrivacyMenuOpen(!isPrivacyMenuOpen)}>
                  <div className={styles.privacyHeaderLeft}><LockIcon className={styles.privacyIcon} /><span>Conta e Privacidade</span></div>
                  {isPrivacyMenuOpen ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
                </div>
                {isPrivacyMenuOpen && (
                  <div className={styles.privacyOptions}>
                    <button className={styles.privacyOptionBtn}><VpnKeyIcon fontSize="small" /> Alterar Senha</button>
                    <button className={styles.privacyOptionBtn}><VisibilityIcon fontSize="small" /> Visibilidade</button>
                    <button className={`${styles.privacyOptionBtn} ${styles.dangerBtn}`}><DeleteForeverIcon fontSize="small" /> Excluir Conta</button>
                  </div>
                )}
              </div>
            </div>
            <div className={styles.modalFooter}>
              <button className={styles.cancelBtn} onClick={handleCloseSettingsModal}>Cancelar</button>
              <button className={styles.saveBtn} onClick={handleSaveSettings}>Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;