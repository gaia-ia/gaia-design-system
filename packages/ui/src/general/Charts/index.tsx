import {
  ComponentProps,
  createContext,
  CSSProperties,
  ReactNode,
  useContext,
  useId,
  useMemo,
} from "react";
import * as RechartsPrimitive from "recharts";

import clsx from "../../utils/clsx";
import { CHART_COLOR_COUNT, THEMES } from "./constants";
import styles from "./styles.module.css";
import {
  ChartConfig,
  ChartContextProps,
  ExtraTooltipProps,
  FillColorish,
  LegendExtras,
  PayloadLike,
  RLegendItem,
  RTooltipItem,
  RValue,
} from "./types";

const ChartContext = createContext<ChartContextProps | null>(null);

/**
 * Accesses the current chart configuration from the context.
 * Must be used within a `<ChartContainer />`.
 *
 * @returns {ChartContextProps} The chart config context (currently only `config`).
 * @throws If used outside of a valid `ChartContainer` provider.
 *
 * @example
 * const { config } = useChart();
 */
function useChart() {
  const context = useContext(ChartContext);
  if (!context)
    throw new Error("useChart must be used within a <ChartContainer />");
  return context;
}

/**
 * A wrapper component that sets up a styled chart environment with theme-aware colors,
 * configuration context, and responsive layout via `ResponsiveContainer` from Recharts.
 *
 * All custom colors or theming provided in the `config` are injected via scoped `<style>` tags,
 * allowing Recharts elements to dynamically pick up context-defined colors using CSS variables.
 *
 * @component
 * @param {ComponentProps<'div'> & {
 *   config: ChartConfig;
 *   children: ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children'];
 * }} props
 * @param {ChartConfig} props.config - Chart configuration map including labels and color or theme-based styles.
 * @param {string} [props.id] - Optional ID used for CSS scoping; defaults to a unique ID.
 * @param {string} [props.className] - Optional class name for the container.
 * @param {React.ReactNode} props.children - Children are passed to the internal `ResponsiveContainer`.
 * @param {string} [props.aria-label] - Accessible name of the chart (e.g. "Usuários por mês"). When it (or `aria-labelledby`) is set, the container becomes a `role="figure"`.
 * @param {React.ReactNode} [props.description] - Text alternative with the data the chart shows (trend, totals, key values). Rendered visually hidden and linked through `aria-describedby`. A chart conveys data only graphically, so give it a name and a description, or render a data table next to it (WCAG 1.1.1).
 * @returns {JSX.Element} A styled and context-aware Recharts container.
 *
 * Recharts 3 turns on `accessibilityLayer` by default: the SVG is focusable and the arrow keys walk the
 * data points, announcing them through the tooltip. For a static chart, pass `accessibilityLayer={false}`
 * to the chart and `role="img"` to the container.
 *
 * @example
 * <ChartContainer
 *   aria-label="Usuários por mês"
 *   description="Crescimento de 120 em janeiro para 310 em junho."
 *   config={{ users: { label: "Users", color: "var(--chart-1)" } }}
 * >
 *   <BarChart data={data}>
 *     <XAxis dataKey="name" />
 *     <Bar dataKey="users" />
 *   </BarChart>
 * </ChartContainer>
 */
function ChartContainer({
  id,
  className,
  children,
  config,
  description,
  "aria-describedby": ariaDescribedBy,
  ...props
}: ComponentProps<"div"> & {
  config: ChartConfig;
  description?: ReactNode;
  children: ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"];
}) {
  const uniqueId = useId();
  const chartId = `chart-${id || uniqueId.replace(/:/g, "")}`;
  const descriptionId = `${chartId}-description`;
  const isLabelled = Boolean(props["aria-label"] || props["aria-labelledby"]);
  const describedBy =
    [ariaDescribedBy, description ? descriptionId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-slot="chart"
        data-chart={chartId}
        className={clsx(styles.chartContainer, className)}
        role={isLabelled ? "figure" : undefined}
        aria-describedby={describedBy}
        {...props}
      >
        {description ? (
          <p id={descriptionId} className={styles.srOnly}>
            {description}
          </p>
        ) : null}
        <ChartStyle id={chartId} config={config} />
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

/**
 * Injects scoped CSS variables into the chart container for theming colors dynamically.
 *
 * Generates CSS custom properties for each config entry, respecting optional per-theme values.
 * Entries without `color` or `theme` default to `var(--chart-1)`…`var(--chart-5)`, in order.
 * This is scoped via a unique `data-chart={id}` attribute to isolate styles.
 *
 * @param {Object} props
 * @param {string} props.id - The unique chart ID used to scope the styles.
 * @param {ChartConfig} props.config - The config map of data keys to color/theme styling.
 * @returns {JSX.Element | null} A <style> tag with theme-aware CSS variables or null if nothing to render.
 */
const ChartStyle = ({ id, config }: { id: string; config: ChartConfig }) => {
  const entries = Object.entries(config);
  if (!entries.length) return null;

  // Séries sem `color`/`theme` recebem --chart-1..5, em ordem.
  const defaultColors = new Map<string, string>();
  entries
    .filter(([, c]) => !c.theme && !c.color)
    .forEach(([key], index) => {
      defaultColors.set(key, `var(--chart-${(index % CHART_COLOR_COUNT) + 1})`);
    });

  const css = Object.entries(THEMES)
    .map(([theme, prefix]) => {
      const lines = entries
        .map(([key, itemConfig]) => {
          const themed =
            "theme" in itemConfig
              ? itemConfig.theme?.[theme as keyof typeof THEMES]
              : undefined;
          const color =
            themed ??
            ("color" in itemConfig ? itemConfig.color : undefined) ??
            defaultColors.get(key);
          return color ? `  --color-${key}: ${color};` : null;
        })
        .filter((x): x is string => Boolean(x))
        .join("\n");

      return `${prefix} [data-chart=${id}] {\n${lines}\n}\n`;
    })
    .join("\n");

  return <style dangerouslySetInnerHTML={{ __html: css }} />;
};

const ChartTooltip = RechartsPrimitive.Tooltip;

/**
 * A custom tooltip content renderer for Recharts, designed to respect contextual chart configuration
 * such as labels, icons, colors, and theme-based styling.
 *
 * Supports optional hiding of indicators, formatting of label/value, and contextual fallback rendering.
 *
 * @component
 * @param {ExtraTooltipProps & { labelClassName?: string }} props
 * @param {boolean} [props.active] - Passed by Recharts to indicate whether the tooltip is visible.
 * @param {ReadonlyArray<RTooltipItem>} [props.payload] - Data payload provided by Recharts for the hovered point.
 * @param {string | number} [props.label] - Label value from Recharts (e.g. x-axis value).
 * @param {string} [props.className] - Optional container class name.
 * @param {string} [props.labelClassName] - Optional class name for the label section.
 * @param {boolean} [props.hideLabel=false] - If true, hides the top label from the tooltip.
 * @param {boolean} [props.hideIndicator=false] - If true, disables visual indicator (dot/line).
 * @param {'dot' | 'line' | 'dashed'} [props.indicator='dot'] - Controls the type of indicator rendered.
 * @param {TooltipFormatter} [props.formatter] - Custom formatter for each item row.
 * @param {TooltipLabelFormatter} [props.labelFormatter] - Formatter for the top-level label.
 * @param {string} [props.color] - Forces a custom color for the indicator (overrides series color).
 * @param {string} [props.nameKey] - Optional key to resolve config mapping.
 * @param {string} [props.labelKey] - Optional key to resolve label from config.
 * @returns {JSX.Element | null} Tooltip content or null if not active.
 *
 * @example
 * <Tooltip content={<ChartTooltipContent />} />
 */
function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: ExtraTooltipProps & { labelClassName?: string }) {
  const { config } = useChart();
  const items = useMemo(
    () => (payload ?? []) as ReadonlyArray<RTooltipItem>,
    [payload],
  );

  const tooltipLabel = useMemo(() => {
    if (hideLabel || !items.length) return null;

    const [item] = items;
    const key = `${labelKey || String(item?.dataKey ?? item?.name ?? "value")}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);

    const valueNode: ReactNode =
      !labelKey && typeof label === "string"
        ? (config[label as keyof typeof config]?.label ?? label)
        : itemConfig?.label;

    if (labelFormatter) {
      return (
        <div className={clsx(styles.tooltipLabel, labelClassName)}>
          {labelFormatter(valueNode, items)}
        </div>
      );
    }
    if (!valueNode) return null;
    return (
      <div className={clsx(styles.tooltipLabel, labelClassName)}>
        {valueNode}
      </div>
    );
  }, [
    label,
    labelFormatter,
    items,
    hideLabel,
    labelClassName,
    config,
    labelKey,
  ]);

  if (!active || !items.length) return null;

  const nestLabel = items.length === 1 && indicator !== "dot";

  return (
    <div data-slot="chart-tooltip" className={clsx(styles.tooltip, className)}>
      {!nestLabel ? tooltipLabel : null}
      <div className={styles.tooltipGrid}>
        {items.map((item, index) => {
          const key = `${nameKey || String(item.name ?? item.dataKey ?? "value")}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);

          // Extract color safely from payload or item
          const rawPayload = item.payload ?? {};
          const itemPayload: FillColorish =
            typeof rawPayload === "object" && rawPayload !== null
              ? (rawPayload as FillColorish)
              : {};
          const indicatorColor =
            (typeof color === "string" ? color : undefined) ??
            itemPayload.fill ??
            item.color;

          const indicatorClass =
            indicator === "dot"
              ? styles.dot
              : indicator === "line"
                ? styles.line
                : styles.dashed;

          return (
            <div
              key={String(item.dataKey ?? index)}
              className={clsx(
                styles.tooltipRow,
                indicator === "dot" && styles.tooltipRowDotAlign,
              )}
            >
              {formatter &&
              item?.value !== undefined &&
              item.name !== undefined ? (
                formatter(item.value, item.name, item, index, item.payload)
              ) : (
                <>
                  {itemConfig?.icon ? (
                    <itemConfig.icon />
                  ) : (
                    !hideIndicator && (
                      <div
                        className={clsx(
                          styles.tooltipRowIcon,
                          indicatorClass,
                          nestLabel &&
                            indicator === "dashed" &&
                            styles.dashedNestFix,
                        )}
                        style={
                          {
                            "--_indicator-bg": indicatorColor,
                            "--_indicator-border": indicatorColor,
                          } as CSSProperties
                        }
                      />
                    )
                  )}
                  <div
                    className={clsx(
                      styles.tooltipRowBody,
                      nestLabel
                        ? styles.tooltipRowBodyNestEnd
                        : styles.tooltipRowBodyCenter,
                    )}
                  >
                    <div className={styles.tooltipRowTextGroup}>
                      {nestLabel ? tooltipLabel : null}
                      <span className={styles.tooltipMuted}>
                        {itemConfig?.label ?? item.name}
                      </span>
                    </div>
                    {item.value !== undefined && item.value !== null && (
                      <span className={styles.tooltipValue}>
                        {formatValueForDisplay(item.value)}
                      </span>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const ChartLegend = RechartsPrimitive.Legend;

/**
 * A custom legend renderer for Recharts that uses chart config context for label text and optional icons.
 *
 * Applies optional icon hiding, vertical alignment styling, and gracefully handles unknown payload entries.
 *
 * @component
 * @param {LegendExtras} props
 * @param {boolean} [props.hideIcon=false] - If true, hides the icon or swatch for each series.
 * @param {ReadonlyArray<RLegendItem>} [props.payload] - Legend items from Recharts.
 * @param {'top' | 'middle' | 'bottom'} [props.verticalAlign='bottom'] - Controls vertical padding behavior.
 * @param {string} [props.nameKey] - Key to resolve the configuration for the legend label/icon.
 * @param {string} [props.className] - Optional class name.
 * @returns {JSX.Element | null} Legend UI or null if no items.
 *
 * @example
 * <Legend content={<ChartLegendContent />} />
 */
function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: LegendExtras) {
  const { config } = useChart();
  const items = (payload ?? []) as ReadonlyArray<RLegendItem>;

  if (!items.length) return null;

  return (
    <div
      data-slot="chart-legend"
      className={clsx(
        styles.legend,
        verticalAlign === "top" ? styles.legendPadBottom : styles.legendPadTop,
        className,
      )}
    >
      {items.map((item, i) => {
        const key = `${nameKey || String(item.dataKey ?? item.value ?? i)}`;
        const itemConfig = getPayloadConfigFromPayload(
          config,
          item as unknown as PayloadLike,
          key,
        );

        return (
          <div
            key={String(item.value ?? item.dataKey ?? i)}
            className={styles.legendItem}
          >
            {itemConfig?.icon && !hideIcon ? (
              <itemConfig.icon />
            ) : (
              <div
                className={styles.legendSwatch}
                style={{ backgroundColor: String(item.color ?? "") }}
              />
            )}
            {itemConfig?.label ?? item.value}
          </div>
        );
      })}
    </div>
  );
}

function getPayloadConfigFromPayload(
  config: ChartConfig,
  payload: unknown,
  key: string,
): ChartConfig[string] | undefined {
  if (typeof payload !== "object" || payload === null) return undefined;

  const base = payload as PayloadLike;

  const payloadPayload =
    "payload" in base &&
    typeof (base as { payload?: unknown }).payload === "object" &&
    (base as { payload?: unknown }).payload !== null
      ? ((base as { payload?: object }).payload as PayloadLike)
      : undefined;

  let configLabelKey = key;

  if (key in base && typeof base[key] === "string") {
    configLabelKey = String(base[key]);
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key] === "string"
  ) {
    configLabelKey = String(payloadPayload[key]);
  }

  if (configLabelKey in config) {
    return config[configLabelKey];
  }

  return (config as Record<string, ChartConfig[string]>)[key];
}

function formatValueForDisplay(value: RValue): string {
  if (Array.isArray(value)) {
    return value
      .map((v) => (typeof v === "number" ? v.toLocaleString() : String(v)))
      .join(", ");
  }
  return typeof value === "number" ? value.toLocaleString() : String(value);
}

export {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
};
