const n=`/* Calendário (react-day-picker) no padrão shadcn; cores só dos tokens. */

/* ---------- Root wrapper ---------- */
.calendar {
  padding: var(--space-2);
  border-radius: var(--radius-lg);
  background: var(--background);
  color: var(--foreground);
  font-size: var(--text-sm);
}

/* When rendered inside common container slots, make background transparent */
:global([data-slot="card-content"]) :global([data-slot="calendar"]),
:global([data-slot="popover-content"]) :global([data-slot="calendar"]) {
  background: transparent;
}

/* ---------- Layout ---------- */
.root {
  width: 300px;
}

.months {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  position: relative;
}

@media (min-width: 768px) {
  .months {
    flex-direction: row;
  }
}

.month {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: var(--space-4);
}

.nav {
  display: flex;
  align-items: center;
  gap: var(--space-1);
  width: 100%;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  justify-content: space-between;
}

.monthCaption {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  width: 100%;
  padding-left: 28px;
  padding-right: 28px;
}

.dropdowns {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 28px;
  gap: var(--space-1-5);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
}

.dropdownRoot {
  position: relative;
  border: 1px solid var(--input);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-xs);
}

.dropdownRoot:has(:focus-visible) {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* O <select> nativo fica invisível por cima do rótulo. */
.dropdown {
  position: absolute;
  inset: 0;
  background: var(--popover);
  color: var(--popover-foreground);
  opacity: 0;
}

.captionLabel {
  color: var(--foreground-strong);
  user-select: none;
  font-weight: var(--font-weight-medium);
}

.captionLabelText {
  font-size: var(--text-sm);
}

.captionLabelDropdown {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  height: 2rem;
  padding-inline: var(--space-2) var(--space-1);
  font-size: var(--text-sm);
  border-radius: var(--radius-md);
}

.captionLabelDropdown > svg {
  color: var(--foreground-subtle);
  width: 14px;
  height: 14px;
}

.table {
  width: 100%;
  border-collapse: collapse;
}

.weekdays {
  display: flex;
}

.weekday {
  flex: 1;
  color: var(--muted-foreground);
  border-radius: var(--radius-md);
  font-weight: var(--font-weight-normal);
  font-size: var(--text-xs);
  user-select: none;
}

.week {
  display: flex;
  width: 100%;
  margin-top: var(--space-2);
}

.weekNumberHeader {
  width: 28px;
  user-select: none;
}

.weekNumber {
  font-size: var(--text-xs);
  user-select: none;
  color: var(--muted-foreground);
}

.hidden {
  visibility: hidden;
}

/* ---------- Icon + generic button reset ---------- */
.chevron {
  width: 16px;
  height: 16px;
}

.rtlFlip:dir(rtl) {
  transform: rotate(180deg);
}

.buttonReset {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: inherit;
  padding: 0;
  margin: 0;
  text-align: inherit;
}

.buttonReset:disabled,
.buttonReset[aria-disabled="true"] {
  cursor: not-allowed;
}

.focusRing:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
}

/* ---------- Nav buttons (replaces Button + buttonVariants) ---------- */
.navButton {
  width: 28px;
  height: 28px;
  border-radius: var(--radius-md);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  cursor: pointer;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.navButton:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}

.navButton:disabled,
.navButton[aria-disabled="true"] {
  opacity: 0.5;
}

/* ---------- Day cell wrapper (td) ---------- */
.day {
  display: flex;
  align-items: center;
  justify-content: center;

  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  text-align: center;
  border-radius: var(--radius-md);
  aspect-ratio: 1 / 1;
  user-select: none;
}

/* When the day cell is selected, DayPicker often expects the button inside to be squared off */
.day[data-selected="true"] :global(button) {
  border-radius: 0;
}

/* Left rounding for selected ranges (no week numbers) */
.day:first-child[data-selected="true"] :global(button) {
  border-top-left-radius: var(--radius-md);
  border-bottom-left-radius: var(--radius-md);
}

/* Left rounding when week numbers are shown (first day may be 2nd td) */
:global(.rdp-weeknumber) + .day[data-selected="true"] :global(button),
.day:nth-child(2)[data-selected="true"] :global(button) {
  border-top-left-radius: var(--radius-md);
  border-bottom-left-radius: var(--radius-md);
}

/* Right rounding for selected ranges */
.day:last-child[data-selected="true"] :global(button) {
  border-top-right-radius: var(--radius-md);
  border-bottom-right-radius: var(--radius-md);
}

/* ---------- Range cells (td) ---------- */
.rangeStart {
  border-top-left-radius: var(--radius-md);
  border-bottom-left-radius: var(--radius-md);
  background: var(--accent);
  position: relative;
  z-index: 0;
  isolation: isolate;
}

.rangeStart::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  width: 16px;
  background: var(--accent);
}

.rangeMiddle {
  border-radius: 0;
}

.rangeEnd {
  border-top-right-radius: var(--radius-md);
  border-bottom-right-radius: var(--radius-md);
  background: var(--accent);
  position: relative;
  z-index: 0;
  isolation: isolate;
}

.rangeEnd::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 16px;
  background: var(--accent);
}

.today {
  background: var(--accent);
  color: var(--accent-foreground);
  border-radius: var(--radius-md);
}

.outside {
  color: var(--muted-foreground);
}

.outside[aria-selected="true"] {
  color: var(--muted-foreground);
}

.disabled {
  color: var(--muted-foreground);
  opacity: 0.5;
}

/* ---------- Week number cell wrapper ---------- */
.weekNumberCell {
  display: flex;
  width: 28px;
  height: 28px;
  align-items: center;
  justify-content: center;
  text-align: center;
}

/* ---------- Day button (actual clickable) ---------- */
.dayButton {
  /* reset */
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;

  position: relative;
  isolation: isolate;
  z-index: 10;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  width: 100%;
  min-width: 28px;
  aspect-ratio: 1 / 1;

  border-radius: var(--radius-md);
  cursor: pointer !important;

  font-weight: var(--font-weight-normal);
  line-height: 1;
  transition:
    background-color var(--duration-fast) var(--ease-out),
    color var(--duration-fast) var(--ease-out);
}

.dayButton:hover {
  background: var(--accent);
  color: var(--accent-foreground);
}

.dayButton:focus-visible {
  outline: var(--ring-width) solid var(--ring);
  outline-offset: var(--ring-offset);
  z-index: 20;
}

.dayButton:disabled,
.dayButton[aria-disabled="true"] {
  cursor: not-allowed;
  opacity: 0.5;
}

.dayButton:disabled:hover,
.dayButton[aria-disabled="true"] {
  background: transparent;
}

.dayButton > span {
  font-size: var(--text-xs);
  opacity: 0.7;
}

/* Selected single (not range) */
.dayButton[data-selected-single="true"] {
  background: var(--primary);
  color: var(--primary-foreground);
  border-radius: var(--radius-md) !important;
}

/* Range middle */
.dayButton[data-range-middle="true"] {
  background: var(--accent);
  color: var(--accent-foreground);
  border-radius: 0;
}

/* Range start/end */
.dayButton[data-range-start="true"],
.dayButton[data-range-end="true"] {
  background: var(--primary);
  color: var(--primary-foreground);
}

.dayButton[data-range-start="true"] {
  border-top-left-radius: var(--radius-md) !important;
  border-bottom-left-radius: var(--radius-md) !important;
}

.dayButton[data-range-end="true"] {
  border-top-right-radius: var(--radius-md) !important;
  border-bottom-right-radius: var(--radius-md) !important;
}
`;export{n as default};
