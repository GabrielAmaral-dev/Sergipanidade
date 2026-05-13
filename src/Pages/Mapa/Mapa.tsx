import React, { useEffect, useRef, useState } from "react";
import { Map, View } from "ol";
import TileLayer from "ol/layer/Tile.js";
import { OSM } from "ol/source.js";
import { fromLonLat } from "ol/proj.js";
import styles from "./Mapa.module.scss";
import Sidebar from "./SideBar.tsx";

function Mapa() {
  const mapElement = useRef(null);
  const [mapInstance, setMapInstance] = useState<Map | undefined>();

  useEffect(() => {
    if (!mapElement.current) return;

    const initialMap = new Map({
      target: mapElement.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
      ],
      view: new View({
        center: fromLonLat([-37.0715, -10.9472]),
        zoom: 13,
      }),
      controls: [],
    });

    setMapInstance(initialMap);

    return () => {
      initialMap.setTarget(undefined);
    };
  }, []);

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

  const handleResetLocation = () => {
    if (mapInstance) {
      const view = mapInstance.getView();
      view.setCenter(fromLonLat([-37.0715, -10.9472]));
      view.setZoom(13);
      view.animate({
        center: fromLonLat([-37.0715, -10.9472]),
        zoom: 13,
        duration: 1000,
      });
    }
  };

  return (
    <main className={styles.mapWrapper}>
      <Sidebar onFilterClick={() => console.log("Filtro clicado!")} />

      <div ref={mapElement} className={styles.mapCanvas}></div>

      <div className={styles["map-overlay"]}>
        <div className={styles["map-filters"]} style={{ marginLeft: "280px" }}>
          <button className={styles["filter-pill"]}>🏖️ Praias</button>
          <button className={styles["filter-pill"]}>🏺 Artesanato</button>
          <button className={styles["filter-pill"]}>
            🏛️ Centros Históricos
          </button>
          <button className={styles["filter-pill"]}>🌿 Ecoturismo</button>
        </div>

        <div className={styles["map-controls"]}>
          <button className={styles["control-btn"]} onClick={handleZoomIn}>
            +
          </button>
          <button className={styles["control-btn"]} onClick={handleZoomOut}>
            -
          </button>
          <button
            className={`${styles["control-btn"]} ${styles["control-btn--blue"]}`}
            onClick={handleResetLocation}
          >
            📍
          </button>
        </div>
      </div>
    </main>
  );
}

export default Mapa;
