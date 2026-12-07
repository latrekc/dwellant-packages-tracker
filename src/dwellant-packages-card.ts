/* Dwellant Packages card, styled with ha-portal-design-kit.
 * Shows available packages for a dwellant_packages sensor; collected history
 * opens in a dialog. Config: { entity, show_collected=true, title?, icon? }
 * Collection codes are internal tracking keys only and are never displayed.
 * Built with esbuild into custom_components/dwellant_packages/www/ (npm run build).
 */
import { LitElement, css, html, nothing, type PropertyValues } from 'lit';
import {
  pkCardShell,
  pkCss,
  pkDialog,
  pkIconTile,
  pkRowButton,
  pkStyles,
  pkTable,
  type PkTableColumn,
  type PkTableRow,
} from 'ha-portal-design-kit';

const CARD_TYPE = 'dwellant-packages-card';
const DEFAULT_ICON = 'mdi:package-variant-closed';
const ITEM_ICON = 'mdi:package-variant';

interface CardConfig {
  type: string;
  entity: string;
  show_collected?: boolean;
  title?: string;
  icon?: string;
}

interface Package {
  type?: string;
  icon?: string;
  description?: string;
  delivery_time?: string | null;
  delivery_time_raw?: string | null;
  collected_at?: string | null;
}

interface HassEntity {
  state: string;
  attributes: {
    packages?: Package[];
    collected?: Package[];
    email?: string;
    friendly_name?: string;
  };
}

interface Hass {
  states: Record<string, HassEntity | undefined>;
  locale?: { language?: string };
}

class DwellantPackagesCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _collectedOpen: { state: true },
  };

  static styles = [
    pkStyles,
    css`
      :host {
        display: block;
      }
      .head {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .when-date {
        font-size: 13px;
        white-space: nowrap;
      }
      .when-rel {
        white-space: nowrap;
      }
      .missing {
        color: ${pkCss.text2};
      }
    `,
  ];

  declare hass?: Hass;
  declare _config?: CardConfig;
  declare _collectedOpen: boolean;

  constructor() {
    super();
    this._collectedOpen = false;
  }

  setConfig(config: CardConfig) {
    if (!config || !config.entity) {
      throw new Error("Dwellant Packages card: 'entity' is required");
    }
    this._config = { show_collected: true, ...config };
  }

  getCardSize() {
    const count = this._entity()?.attributes.packages?.length ?? 0;
    return 3 + Math.max(count, 1);
  }

  getGridOptions() {
    return { columns: 12, rows: 'auto', min_columns: 6 };
  }

  static getStubConfig() {
    return { entity: '', show_collected: true };
  }

  // HA pushes `hass` on every entity's change. Re-render only when our own
  // entity object actually changed (or local state did).
  protected shouldUpdate(changed: PropertyValues<this>) {
    if (changed.size !== 1 || !changed.has('hass')) return true;
    const previous = changed.get('hass') as Hass | undefined;
    const id = this._config?.entity;
    return !previous || !id || previous.states[id] !== this.hass?.states[id];
  }

  render() {
    if (!this.hass || !this._config) return nothing;
    const config = this._config;
    const entity = this._entity();
    const icon = config.icon ?? DEFAULT_ICON;
    if (!entity) {
      return pkCardShell(
        html`<div class="pk-stack-sub">
          ${this._header(config.title ?? 'Dwellant Packages', icon)}
          <div class="pk-body missing">Entity not found: ${config.entity}</div>
        </div>`,
        { padding: 'list' },
      );
    }
    const attrs = entity.attributes;
    const packages = attrs.packages ?? [];
    const collected = attrs.collected ?? [];
    const title = config.title ?? attrs.email ?? attrs.friendly_name ?? config.entity;
    const showCollected = config.show_collected !== false && collected.length > 0;

    return html`${pkCardShell(
      html`<div class="pk-stack-sub">
        ${this._header(title, icon)}
        ${pkTable(
          [
            { id: 'icon', label: '', width: 'icon' },
            { id: 'item', label: 'Package' },
            { id: 'delivered', label: 'Delivered', width: '96px' },
          ],
          packages.map((p, i) => this._row(p, i)),
          'No packages waiting',
          undefined,
          { label: 'Packages waiting' },
        )}
        ${
          showCollected
            ? pkRowButton('Collected', collected.length, () => (this._collectedOpen = true), {
                ariaLabel: `Collected, ${collected.length}`,
              })
            : nothing
        }
      </div>`,
      { padding: 'list' },
    )}
    ${showCollected && this._collectedOpen ? this._collectedDialog(title, icon, collected) : nothing}`;
  }

  private _header(title: string, icon: string) {
    return html`<div class="head">
      <span class="pk-title pk-ellipsis">${title}</span>
      ${pkIconTile(icon, 48)}
    </div>`;
  }

  private _collectedDialog(title: string, icon: string, collected: Package[]) {
    const columns: PkTableColumn[] = [
      { id: 'icon', label: '', width: 'icon' },
      { id: 'item', label: 'Package' },
      { id: 'delivered', label: 'Delivered', width: '96px' },
      { id: 'collected', label: 'Collected', width: '96px' },
    ];
    return pkDialog({
      title: 'Collected',
      subtitle: title,
      icon,
      width: '640px',
      onClose: () => (this._collectedOpen = false),
      body: pkTable(
        columns,
        collected.map((p, i) => ({
          ...this._row(p, i),
          collected: this._when(p.collected_at, null),
        })),
        'Nothing collected yet',
        undefined,
        { label: 'Collected packages' },
      ),
    });
  }

  private _row(p: Package, index: number): PkTableRow {
    return {
      key: index,
      icon: pkIconTile(p.icon || ITEM_ICON, 36),
      item: p.description || p.type || '–',
      delivered: this._when(p.delivery_time, p.delivery_time_raw),
    };
  }

  // "11 Nov 17:13" over "7h ago"; falls back to the portal's raw text.
  private _when(iso?: string | null, raw?: string | null) {
    const date = iso ? new Date(iso) : null;
    if (!date || Number.isNaN(date.getTime())) {
      return html`<div class="when-date">${raw || '–'}</div>`;
    }
    const lang = this.hass?.locale?.language;
    const day = date.toLocaleDateString(lang, { day: 'numeric', month: 'short' });
    const time = date.toLocaleTimeString(lang, { hour: '2-digit', minute: '2-digit' });
    return html`<div class="when-date">${day} ${time}</div>
      <div class="pk-small when-rel">${relative(date, new Date())}</div>`;
  }

  private _entity() {
    const id = this._config?.entity;
    return id ? this.hass?.states[id] : undefined;
  }
}

function relative(then: Date, now: Date): string {
  const diffMs = now.getTime() - then.getTime();
  const mins = Math.round(Math.abs(diffMs) / 60000);
  if (mins < 1) return 'just now';
  let text: string;
  if (mins < 60) text = `${mins}m`;
  else if (mins < 60 * 24) text = `${Math.round(mins / 60)}h`;
  else if (mins < 60 * 24 * 7) text = `${Math.round(mins / (60 * 24))}d`;
  else text = `${Math.round(mins / (60 * 24 * 7))}w`;
  return diffMs < 0 ? `in ${text}` : `${text} ago`;
}

// The module can be evaluated twice (integration resource plus a manual one).
if (!customElements.get(CARD_TYPE)) {
  customElements.define(CARD_TYPE, DwellantPackagesCard);
}

const w = window as unknown as {
  customCards?: { type: string; name: string; description: string }[];
};
w.customCards = w.customCards || [];
if (!w.customCards.some((c) => c.type === CARD_TYPE)) {
  w.customCards.push({
    type: CARD_TYPE,
    name: 'Dwellant Packages Card',
    description: 'Per-user Dwellant parcel list (type + delivery time).',
  });
}
