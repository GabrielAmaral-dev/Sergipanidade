import React, { useEffect, useRef, useState } from "react";
import { Feature, Map, View } from "ol";
import TileLayer from "ol/layer/Tile.js";
import { OSM } from "ol/source.js";
import { fromLonLat } from "ol/proj.js";
import styles from "./Mapa.module.scss";
import Sidebar from "./SideBar.tsx";
import Point from "ol/geom/Point.js";
import { getLocais } from "../../services/api.tsx";
import Style from "ol/style/Style.js";
import Icon from "ol/style/Icon.js";
import VectorSource from "ol/source/Vector.js";
import VectorLayer from "ol/layer/Vector.js";
import  Estabelecimento from '../../domain/Estabelecimentos.tsx';
import Geolocation from "ol/Geolocation.js";
import { Circle as CircleStyle, Fill, Stroke } from "ol/style.js";

const topFilterPills = [
  { id: "restaurantes", label: "🍽️ Restaurantes" },
  { id: "hoteis", label: "🛏️ Hotéis" },
  { id: "praia", label: "🏖️ Praias" },
  { id: "artesanato", label: "🏺 Artesanato" },
  { id: "centros-historicos", label: "🏛️ Centros Históricos" },
  { id: "ecoturismo", label: "🌿 Ecoturismo" },
];

function Mapa() {
  const mapElement = useRef<HTMLDivElement | null>(null);
  const [mapInstance, setMapInstance] = useState<Map | undefined>();

  const vectorSourceRef = useRef(new VectorSource());

  const userLocationSourceRef = useRef(new VectorSource());

  const geolocationRef = useRef<Geolocation | null>(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [locaisData, setLocaisData] = useState<any[]>([]);
  const [selectedFilterId, setSelectedFilterId] = useState<string | null>(null);

    var estabelecimentos: Estabelecimento[];

  useEffect(() => {
    if (!mapElement.current) return;

    const initialMap = new Map({
      target: mapElement.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        new VectorLayer({ source: vectorSourceRef.current }),
        new VectorLayer({
          source: userLocationSourceRef.current,
          zIndex: 10,
        }),
      ],
      view: new View({
        center: fromLonLat([-37.0715, -10.9472]),
        zoom: 13,
      }),
      controls: [],
    });


    loadPoints().then(() => {
      // após o loadPoints terminar, pegue as features carregadas no vector source
      const featuresLoaded = vectorSourceRef.current.getFeatures();
      const featuresProps = featuresLoaded.map((f) => {
        const p = { ...f.getProperties() } as any;
        delete p.geometry; // remover geometry para não quebrar o JSON/alert
        return p;
      });

      console.log("Retorno de loadPoints() (propriedades das features):", featuresProps);
      setLocaisData(featuresProps);

      // adiciona um listener de clique que identifica a feature clicada e mostra suas propriedades
      initialMap.on("singleclick", (evt) => {
        const feature = initialMap.forEachFeatureAtPixel(evt.pixel, (feat) => feat);
        if (feature) {
          const props = { ...feature.getProperties() } as any;
          console.log("Feature clicada:", props);
        } else {
          console.log("Clique no mapa, sem feature neste pixel.");
        }
      });
    });
    setMapInstance(initialMap);

  
    

    const geolocation = new Geolocation({
      trackingOptions: {
        enableHighAccuracy: true,
      },
      projection: initialMap.getView().getProjection(),
    });

    geolocationRef.current = geolocation;

    const positionFeature = new Feature();
    positionFeature.setStyle(
      new Style({
        image: new CircleStyle({
          radius: 8,
          fill: new Fill({ color: "#3399CC" }),
          stroke: new Stroke({ color: "#fff", width: 3 }),
        }),
      }),
    );

    geolocation.on("change:position", function () {
      const coordinates = geolocation.getPosition();
      if (coordinates) {
        positionFeature.setGeometry(new Point(coordinates));
      }
    });

    userLocationSourceRef.current.addFeature(positionFeature);

    

    geolocation.setTracking(true);

    return () => {
      initialMap.setTarget(undefined);
      geolocation.setTracking(false);
    };
  }, []);

  useEffect(() => {
    if (!mapInstance) return;

    mapInstance.updateSize();
    const resizeTimer = window.setTimeout(() => {
      mapInstance.updateSize();
    }, 320);

    return () => window.clearTimeout(resizeTimer);
  }, [isSidebarOpen, mapInstance]);

  const handleZoomIn = () => {
    if (mapInstance) {
      const view = mapInstance.getView();
      const zoom = view.getZoom() || 0;
      view.setZoom(zoom + 1);
    }
  };

  const handleZoomOut = () => {
    if (mapInstance) {
      const view = mapInstance.getView();
      const zoom = view.getZoom() || 0;
      view.setZoom(zoom - 1);
    }
  };

  const handleGoToMyLocation = () => {
    if (mapInstance && geolocationRef.current) {
      const position = geolocationRef.current.getPosition();
      if (position) {
        mapInstance.getView().animate({
          center: position,
          zoom: 15,
          duration: 1000,
        });
      } else {
        alert(
          "Ainda estamos buscando sua localização ou a permissão foi negada.",
        );
      }
    }
  };

  const handleTopFilterClick = (filterId: string) => {
    setSelectedFilterId((currentFilter) =>
      currentFilter === filterId ? null : filterId,
    );
    setIsSidebarOpen(true);
  };

    const loadPoints = async () => {
        try{
            estabelecimentos = await getLocais();

            const features = estabelecimentos.map((local: any) => {
                const feature = new Feature({
                    geometry: new Point(fromLonLat([local.longitude, local.latitude])),
                    nome: local.nome,
                    descricao: local.descricao,
                    categoria: local.categoria,
                });
                feature.setStyle( new Style({
                    image: new Icon({
                        anchor: [0.5, 1],
                        scale: 0.05,
                        src: 'https://cdn-icons-png.flaticon.com/512/684/684908.png' //TODO: trocar por ícone personalizado
                    })
                }));

        return feature;
      });
      vectorSourceRef.current.addFeatures(features);
    } catch (error) {
      console.error("Erro ao carregar pontos:", error);
    }
  };

  return (
    <main className={styles.mapWrapper}>
      <Sidebar
        isOpen={isSidebarOpen}
        onToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onFilterClick={() => console.log("Filtro clicado!")}
        locais={locaisData}
        selectedFilterId={selectedFilterId}
        onSelectedFilterChange={setSelectedFilterId}
      />

      <section className={styles.mapArea}>
        <div ref={mapElement} className={styles.mapCanvas}></div>

        <div className={styles["map-overlay"]}>
          <div className={styles["map-filters"]}>
            {topFilterPills.map((filter) => (
              <button
                key={filter.id}
                className={`${styles["filter-pill"]} ${
                  selectedFilterId === filter.id ? styles.active : ""
                }`}
                onClick={() => handleTopFilterClick(filter.id)}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>

          <div className={styles["map-controls"]}>
            <button className={styles["control-btn"]} onClick={handleZoomIn}>
              +
            </button>
            <button className={styles["control-btn"]} onClick={handleZoomOut}>
              -
            </button>

            <button
              className={styles["control-btn"]}
              onClick={handleGoToMyLocation}
              title="Minha Localização"
            >
              🎯
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Mapa;
