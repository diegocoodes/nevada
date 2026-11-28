import {
  BadgeCheck,
  Eclipse,
  Layers,
  Paintbrush,
  ShieldCheck,
  Sparkles,
  SunDim,
} from "lucide-react";
import type {
  FilmPerformance as Performance,
  PpfPerformance,
} from "@/types/store";
import styles from "./film-performance.module.css";

export function FilmPerformance({
  performance,
  compact = false,
  brand = "origin",
}: {
  performance: Performance | PpfPerformance;
  compact?: boolean;
  brand?: "nevada" | "origin";
}) {
  const isPpf = "thickness" in performance;
  const metrics = isPpf
    ? [
        {
          label: "Espessura",
          compactLabel: "Espessura",
          value: performance.thickness,
          Icon: Layers,
          description: "Espessura da película de proteção de pintura.",
        },
        {
          label: "Autorregeneração",
          compactLabel: "Regeneração",
          value: performance.selfHealing,
          Icon: Sparkles,
          description: "Recuperação de riscos superficiais, conforme a linha.",
        },
        {
          label: "Acabamento",
          compactLabel: "Acabamento",
          value: performance.finish,
          Icon: Paintbrush,
          description: "Aparência da superfície após a aplicação.",
        },
      ]
    : [
        {
          label: "Rejeição de energia solar",
          compactLabel: "Solar (TSER)",
          value: performance.solar,
          upTo: performance.solarUpTo,
          Icon: Eclipse,
          description: "Menos calor acumulado no interior.",
        },
        {
          label: "Retenção de raios IR",
          compactLabel: "Raios IR",
          value: performance.infrared,
          upTo: performance.infraredUpTo,
          Icon: SunDim,
          description: "Redução do calor causado pelos raios infravermelhos.",
        },
        {
          label: "Proteção UV / UVR",
          compactLabel: "UV / UVR",
          value: performance.ultraviolet,
          Icon: ShieldCheck,
          description: "Bloqueio dos raios ultravioleta UVA e UVB.",
        },
      ];

  return (
    <div
      className={`${styles.panel}${compact ? ` ${styles.compact}` : ""}${isPpf ? ` ${styles.ppf}` : ""}${brand === "nevada" ? ` ${styles.nevada}` : ""}`}
      data-film-brand={brand}
    >
      <dl
        className={styles.metrics}
        aria-label={
          isPpf
            ? "Características e garantia do PPF"
            : "Desempenho e garantia da película"
        }
      >
        {metrics.map((metric) => {
          const { label, compactLabel, value, Icon, description } = metric;
          const upTo = "upTo" in metric && metric.upTo;
          return (
            <div className={styles.metric} key={label}>
              <Icon className={styles.icon} size={32} aria-hidden="true" />
              <dt title={compact ? label : undefined}>
                {compact ? compactLabel : label}
              </dt>
              <dd>
                <span
                  className={`${styles.value}${isPpf ? ` ${styles.warranty}` : ""}${value === null ? ` ${styles.pending}` : ""}`}
                >
                  {value === null ? (
                    "Sob consulta"
                  ) : (
                    <>
                      {upTo && <small>até </small>}
                      {value}
                      {!isPpf && "%"}
                    </>
                  )}
                </span>
                {!compact && (
                  <span className={styles.description}>{description}</span>
                )}
              </dd>
            </div>
          );
        })}
        <div className={styles.metric}>
          <BadgeCheck className={styles.icon} size={32} aria-hidden="true" />
          <dt>Garantia</dt>
          <dd>
            <span
              className={`${styles.value} ${styles.warranty}`}
              title={performance.warrantyDetails}
            >
              {compact &&
              performance.warranty === "Vitalícia" &&
              performance.warrantyDetails?.startsWith("Vitalícia no automotivo")
                ? "Vitalícia auto."
                : (performance.warranty ?? "Sob consulta")}
            </span>
            {!compact && performance.warrantyDetails && (
              <span className={styles.description}>
                {performance.warrantyDetails}
              </span>
            )}
          </dd>
        </div>
      </dl>
      <p className={styles.note}>
        {isPpf
          ? "Consulte as condições de aplicação e garantia."
          : compact
            ? "Varia conforme a tonalidade."
            : "Índices de referência da linha. O desempenho varia conforme a tonalidade."}
      </p>
    </div>
  );
}
