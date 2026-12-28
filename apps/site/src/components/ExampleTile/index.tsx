import { Skeleton } from "@gaia-dev/ui";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import type { CatalogItem } from "../../catalog";
import { loadExample } from "../../libs/examples";
import { Preview } from "../Preview";
import styles from "./styles.module.css";

/** `inert` ainda não está nos tipos do React 18, que o @gaia-dev/ui usa. */
const inert = { inert: true } as object;

/**
 * Um componente na galeria. A prévia é o componente de verdade, só para olhar:
 * quem recebe o clique e o foco é o link.
 */
export const ExampleTile = ({ item }: { item: CatalogItem }) => {
  const ref = useRef<HTMLLIElement>(null);
  const [isNear, setIsNear] = useState(false);
  const Example = useMemo(
    () => lazy(async () => ({ default: await loadExample(item.slug) })),
    [item.slug],
  );

  // Carrega o exemplo só quando está para aparecer.
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <li ref={ref} className={styles.tile}>
      <div className={styles.stage} aria-hidden {...inert}>
        {isNear && (
          <Suspense fallback={<Skeleton className={styles.loading} />}>
            <Preview>
              <Example />
            </Preview>
          </Suspense>
        )}
      </div>
      <div className={styles.text}>
        <h3 className={styles.name}>
          <Link to={`/componentes/${item.slug}`} className={styles.link}>
            {item.name}
          </Link>
        </h3>
        <p className={styles.description}>{item.description}</p>
      </div>
    </li>
  );
};
