import { useState } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import CustomAvatar from "./CustomAvatar";
import {
  AvatarConfig,
  DEFAULT_AVATAR,
  SKIN_COLORS,
  HAIR_COLORS,
  BG_COLORS,
  HAIR_STYLES,
  EYE_STYLES,
  MOUTH_STYLES,
  ACCESSORIES,
} from "./AvatarConfig";

interface AvatarEditorProps {
  initialConfig?: AvatarConfig | null;
  onSave: (config: AvatarConfig) => void;
  onCancel?: () => void;
  isSaving?: boolean;
}

export default function AvatarEditor({
  initialConfig,
  onSave,
  onCancel,
  isSaving = false,
}: AvatarEditorProps) {
  const [config, setConfig] = useState<AvatarConfig>(initialConfig || DEFAULT_AVATAR);

  const updateConfig = (key: keyof AvatarConfig, value: string) => {
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const ColorPicker = ({
    label,
    colors,
    selected,
    onChange,
  }: {
    label: string;
    colors: Record<string, string>;
    selected: string;
    onChange: (value: string) => void;
  }) => (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex flex-wrap gap-2">
        {Object.entries(colors).map(([name, color]) => (
          <button
            key={name}
            onClick={() => onChange(name)}
            className={cn(
              "w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center",
              selected === name
                ? "border-primary scale-110"
                : "border-transparent hover:scale-105"
            )}
            style={{ backgroundColor: color }}
            title={name}
          >
            {selected === name && (
              <Check className="w-4 h-4 text-white drop-shadow-md" />
            )}
          </button>
        ))}
      </div>
    </div>
  );

  const OptionPicker = ({
    label,
    options,
    selected,
    onChange,
  }: {
    label: string;
    options: string[];
    selected: string;
    onChange: (value: string) => void;
  }) => (
    <div className="space-y-2">
      <Label className="text-sm font-medium">{label}</Label>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <Button
            key={option}
            variant={selected === option ? "default" : "outline"}
            size="sm"
            onClick={() => onChange(option)}
            className="capitalize"
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Preview */}
      <div className="flex justify-center">
        <div className="relative">
          <CustomAvatar config={config} size={150} />
        </div>
      </div>

      {/* Options */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
        <ColorPicker
          label="Background"
          colors={BG_COLORS}
          selected={config.bgColor}
          onChange={(v) => updateConfig("bgColor", v)}
        />

        <ColorPicker
          label="Skin Color"
          colors={SKIN_COLORS}
          selected={config.skinColor}
          onChange={(v) => updateConfig("skinColor", v)}
        />

        <OptionPicker
          label="Hair Style"
          options={HAIR_STYLES}
          selected={config.hairStyle}
          onChange={(v) => updateConfig("hairStyle", v)}
        />

        <ColorPicker
          label="Hair Color"
          colors={HAIR_COLORS}
          selected={config.hairColor}
          onChange={(v) => updateConfig("hairColor", v)}
        />

        <OptionPicker
          label="Eyes"
          options={EYE_STYLES}
          selected={config.eyeStyle}
          onChange={(v) => updateConfig("eyeStyle", v)}
        />

        <OptionPicker
          label="Mouth"
          options={MOUTH_STYLES}
          selected={config.mouthStyle}
          onChange={(v) => updateConfig("mouthStyle", v)}
        />

        <OptionPicker
          label="Accessory"
          options={ACCESSORIES}
          selected={config.accessory}
          onChange={(v) => updateConfig("accessory", v)}
        />
      </div>

      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t">
        {onCancel && (
          <Button variant="outline" onClick={onCancel} className="flex-1">
            Cancel
          </Button>
        )}
        <Button onClick={() => onSave(config)} disabled={isSaving} className="flex-1">
          {isSaving ? "Saving..." : "Save Avatar"}
        </Button>
      </div>
    </div>
  );
}
