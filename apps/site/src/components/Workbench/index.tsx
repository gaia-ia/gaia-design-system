import { Slider, ToggleGroup, ToggleGroupItem } from "@gaia-dev/ui";

import { type ColorScheme, useColorScheme } from "../../hooks/useColorScheme";
import { withTransition } from "../../libs/transition";
import {
  fonts,
  lightDark,
  palettes,
  useTweaks,
} from "../../providers/TweaksProvider";
import { CopyButton } from "../CopyButton";
import { Demo } from "./Demo";
import styles from "./styles.module.css";

/**
 * O arquivo de tokens com os valores vivos: mexer aqui muda o site inteiro,
 * que é feito com os mesmos componentes.
 */
export const Workbench = () => {
  const { palette, color, radius, font, css, isChanged, change } = useTweaks();
  const [scheme, setScheme] = useColorScheme();
  const fontValue = fonts.find((item) => item.id === font)?.value;

  return (
    <section className={styles.bench} aria-labelledby="bancada">
      <div className={styles.inner}>
        <div className={styles.panel}>
          <div className={styles.panelTop}>
            <h2 id="bancada" className={styles.panelTitle}>
              Experimente
            </h2>
            {isChanged && <CopyButton text={css} label="Copiar CSS" />}
          </div>

          <div className={styles.file}>
            <p aria-hidden>{":root {"}</p>

            <fieldset className={styles.line}>
              <legend className={styles.name}>--primary</legend>
              <div className={styles.swatches}>
                {palettes.map((item) => (
                  <label
                    key={item.id}
                    className={styles.swatch}
                    style={{ background: lightDark(item.primary) }}
                    title={item.label}
                  >
                    <input
                      type="radio"
                      name="palette"
                      value={item.id}
                      checked={palette === item.id}
                      onChange={() =>
                        withTransition(() => change({ palette: item.id }))
                      }
                      aria-label={item.label}
                    />
                  </label>
                ))}
              </div>
              <code className={styles.value}>{lightDark(color.primary)}</code>
            </fieldset>

            <div className={styles.line}>
              <span className={styles.name}>--radius</span>
              <Slider
                className={styles.slider}
                value={[radius]}
                min={0}
                max={1.25}
                step={0.125}
                thumbLabels={["Raio dos cantos"]}
                onValueChange={([value]) => change({ radius: value })}
              />
              <code className={styles.value}>{radius}rem</code>
            </div>

            <div className={styles.line}>
              <span className={styles.name}>--font-sans</span>
              <ToggleGroup
                type="single"
                size="sm"
                variant="outline"
                className={styles.toggles}
                value={font}
                aria-label="Fonte"
                onValueChange={(value) =>
                  value && withTransition(() => change({ font: value }))
                }
              >
                {fonts.map((item) => (
                  <ToggleGroupItem
                    key={item.id}
                    value={item.id}
                    style={{ fontFamily: item.value }}
                  >
                    {item.label}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <code className={styles.value}>{fontValue}</code>
            </div>

            <div className={styles.line}>
              <span className={styles.name}>color-scheme</span>
              <ToggleGroup
                type="single"
                size="sm"
                variant="outline"
                className={styles.toggles}
                value={scheme}
                aria-label="Modo"
                onValueChange={(value) =>
                  value && setScheme(value as ColorScheme)
                }
              >
                <ToggleGroupItem value="light">Claro</ToggleGroupItem>
                <ToggleGroupItem value="dark">Escuro</ToggleGroupItem>
              </ToggleGroup>
            </div>

            <p aria-hidden>{"}"}</p>
          </div>
        </div>

        <Demo />
      </div>
    </section>
  );
};
