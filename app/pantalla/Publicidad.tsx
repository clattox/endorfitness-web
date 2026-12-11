"use client";

import type { CSSProperties } from "react";
import type { Aviso, Marca } from "./sanity";
import styles from "./publicidad.module.css";

/** Colores y logo de cada marca */
const MARCAS: Record<
  Marca,
  { color: string; colorTexto: string; logo?: string; nombre: string }
> = {
  endorfitness: {
    color: "#f26b1d",
    colorTexto: "#151515",
    nombre: "Endorfitness",
  },
  dojo: {
    color: "#d81f2a",
    colorTexto: "#ffffff",
    logo: "/pantalla/marcas/dojo-ichigeki.png",
    nombre: "Dojo Ichigeki",
  },
  claunet: { color: "#1a6fff", colorTexto: "#ffffff", nombre: "ClauNet" },
};

/**
 * Modo publicidad: un aviso a pantalla completa, cambia cada `segundos` con un fundido.
 * `indice` y `progreso` los calcula Pantalla (mismo reloj que las rutinas).
 */
export default function Publicidad({
  avisos,
  indice,
  progreso,
  hora,
}: {
  avisos: Aviso[];
  indice: number;
  progreso: number;
  hora: string;
}) {
  const a = avisos[indice];
  if (!a) return null;
  const m = MARCAS[a.marca] ?? MARCAS.endorfitness;
  // Imagen propia: ocupa toda la pantalla, sin hora, puntitos ni barra encima
  const soloImagen = a.formato === "imagen" && !!a.imagen;

  return (
    <div
      className={styles.publicidad}
      style={
        { "--marca": m.color, "--marcaTexto": m.colorTexto } as CSSProperties
      }
    >
      {soloImagen ? (
        // Con la tele en vertical usa la versión vertical si existe
        <picture key={a._id}>
          {a.imagenVertical && (
            <source
              media="(orientation: portrait)"
              srcSet={`${a.imagenVertical}?h=1920&auto=format`}
            />
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={`${styles.imagenCompleta} ${a.ajuste === "completa" ? styles.imagenContenida : ""} ${a.imagenVertical ? "" : styles.sinVertical} ${styles.entra}`}
            src={`${a.imagen}?w=1920&auto=format`}
            alt=""
          />
        </picture>
      ) : (
        <article key={a._id} className={`${styles.plantilla} ${styles.entra}`}>
          <div className={styles.foto}>
            {a.foto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={a.foto} alt="" />
            ) : (
              <div className={styles.fotoVacia} />
            )}
            <span className={styles.franja} />
          </div>

          <div className={styles.texto}>
            <Logo marca={a.marca} />
            {a.etiqueta && <div className={styles.etiqueta}>{a.etiqueta}</div>}
            <h2 className={styles.titulo}>{a.titulo}</h2>
            {a.texto && <p className={styles.parrafo}>{a.texto}</p>}
            {!!a.puntos?.length && (
              <ul className={styles.puntos}>
                {a.puntos.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            )}

            {a.qr && (
              <div className={styles.qrCaja}>
                <div
                  className={styles.qr}
                  dangerouslySetInnerHTML={{ __html: a.qr }}
                />
                {/* Texto y número junto al QR: cada uno se puede ocultar desde el Studio */}
                {(!a.ocultarTextoQr || !a.ocultarEnlaceQr) && (
                  <div>
                    {!a.ocultarTextoQr && (
                      <div className={styles.qrTexto}>
                        {a.textoEnlace || "Escanea con tu celular"}
                      </div>
                    )}
                    {!a.ocultarEnlaceQr && (
                      <div className={styles.qrEnlace}>{a.enlaceVisible}</div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </article>
      )}

      {/* Abajo: hora, puntos de avance y barra del aviso actual (no en imágenes propias) */}
      {!soloImagen && (
        <div className={styles.pie}>
          {avisos.length > 1 && (
            <div className={styles.puntitos}>
              {avisos.map((x, i) => (
                <span
                  key={x._id}
                  className={
                    i === indice ? styles.puntitoActivo : styles.puntito
                  }
                />
              ))}
            </div>
          )}
          <span className={styles.hora}>{hora}</span>
        </div>
      )}
      {!soloImagen && (
        <span
          className={styles.barra}
          style={{ transform: `scaleX(${progreso})` }}
        />
      )}
    </div>
  );
}

function Logo({ marca }: { marca: Marca }) {
  const m = MARCAS[marca];
  if (marca === "endorfitness") {
    return (
      <div className={styles.logoTexto}>
        ENDOR<span>FITNESS</span>
      </div>
    );
  }
  if (marca === "claunet") {
    return <div className={styles.logoClaunet}>ClauNet</div>;
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={styles.logoImagen} src={m.logo} alt={m.nombre} />
  );
}
