import type { ThemeContent } from "../../types/content";
import { Toggle } from "./primitives";

// The three brand-approved Phong Vũ blues, offered as one-click swatches
// alongside a free color picker and a raw hex field.
const PRESETS: readonly { value: string; label: string }[] = [
  { value: "#1435C3", label: "Phong Vũ Blue" },
  { value: "#0065EE", label: "Bright Blue" },
  { value: "#1A94FF", label: "Sky Blue" },
];

interface ThemeControlsProps {
  theme: ThemeContent;
  onColorChange: (hex: string) => void;
  onTextureChange: (show: boolean) => void;
}

export function ThemeControls({
  theme,
  onColorChange,
  onTextureChange,
}: ThemeControlsProps) {
  return (
    <div className="ed-theme">
      <div className="ed-field">
        <span className="ed-label">Phong Vũ co-brand blue</span>
        <div className="ed-color-row">
          <input
            type="color"
            className="ed-color-swatch"
            value={theme.brandColor}
            onChange={(e) => onColorChange(e.target.value)}
            aria-label="Pick Phong Vũ blue"
          />
          <input
            type="text"
            className="ed-input ed-color-hex"
            value={theme.brandColor}
            onChange={(e) => onColorChange(e.target.value)}
            aria-label="Phong Vũ blue hex value"
          />
        </div>
        <div className="ed-swatches">
          {PRESETS.map((preset) => {
            const active =
              theme.brandColor.toLowerCase() === preset.value.toLowerCase();
            return (
              <button
                type="button"
                key={preset.value}
                className="ed-preset"
                data-active={active}
                onClick={() => onColorChange(preset.value)}
              >
                <span
                  className="ed-preset-dot"
                  style={{ background: preset.value }}
                />
                <span className="ed-preset-label">{preset.label}</span>
                <span className="ed-preset-hex">{preset.value}</span>
              </button>
            );
          })}
        </div>
      </div>

      <Toggle
        label="Show texture overlay"
        checked={theme.showTexture}
        onChange={onTextureChange}
        hint="Low-opacity texture on the dark teal sections."
      />
    </div>
  );
}
