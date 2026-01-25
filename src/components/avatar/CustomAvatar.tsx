import { AvatarConfig, DEFAULT_AVATAR, SKIN_COLORS, HAIR_COLORS, BG_COLORS } from "./AvatarConfig";

interface CustomAvatarProps {
  config?: AvatarConfig | null;
  size?: number;
  className?: string;
}

export default function CustomAvatar({ config, size = 100, className = "" }: CustomAvatarProps) {
  const avatarConfig = config || DEFAULT_AVATAR;
  const skinColor = SKIN_COLORS[avatarConfig.skinColor] || SKIN_COLORS.warm;
  const hairColor = HAIR_COLORS[avatarConfig.hairColor] || HAIR_COLORS.black;
  const bgColor = BG_COLORS[avatarConfig.bgColor] || BG_COLORS.blue;

  const renderHair = () => {
    switch (avatarConfig.hairStyle) {
      case "short":
        return (
          <path
            d="M30 45 Q30 25 50 20 Q70 25 70 45 Q70 35 50 30 Q30 35 30 45"
            fill={hairColor}
          />
        );
      case "medium":
        return (
          <path
            d="M25 50 Q25 20 50 15 Q75 20 75 50 L75 60 Q70 55 65 55 L35 55 Q30 55 25 60 Z"
            fill={hairColor}
          />
        );
      case "long":
        return (
          <>
            <path
              d="M25 50 Q25 20 50 15 Q75 20 75 50 L75 80 Q70 85 65 85 L35 85 Q30 85 25 80 Z"
              fill={hairColor}
            />
            <path
              d="M30 45 Q30 30 50 25 Q70 30 70 45"
              fill={hairColor}
            />
          </>
        );
      case "curly":
        return (
          <>
            <circle cx="30" cy="35" r="10" fill={hairColor} />
            <circle cx="45" cy="28" r="10" fill={hairColor} />
            <circle cx="55" cy="28" r="10" fill={hairColor} />
            <circle cx="70" cy="35" r="10" fill={hairColor} />
            <circle cx="25" cy="48" r="8" fill={hairColor} />
            <circle cx="75" cy="48" r="8" fill={hairColor} />
          </>
        );
      case "spiky":
        return (
          <path
            d="M30 45 L35 20 L42 40 L50 15 L58 40 L65 20 L70 45 Q70 35 50 30 Q30 35 30 45"
            fill={hairColor}
          />
        );
      case "ponytail":
        return (
          <>
            <path
              d="M30 45 Q30 25 50 20 Q70 25 70 45 Q70 35 50 30 Q30 35 30 45"
              fill={hairColor}
            />
            <ellipse cx="75" cy="55" rx="8" ry="20" fill={hairColor} />
          </>
        );
      case "bun":
        return (
          <>
            <path
              d="M30 45 Q30 25 50 20 Q70 25 70 45 Q70 35 50 30 Q30 35 30 45"
              fill={hairColor}
            />
            <circle cx="50" cy="18" r="12" fill={hairColor} />
          </>
        );
      default:
        return null;
    }
  };

  const renderEyes = () => {
    switch (avatarConfig.eyeStyle) {
      case "happy":
        return (
          <>
            <path d="M36 52 Q40 48 44 52" stroke="#333" strokeWidth="2" fill="none" />
            <path d="M56 52 Q60 48 64 52" stroke="#333" strokeWidth="2" fill="none" />
          </>
        );
      case "sleepy":
        return (
          <>
            <line x1="36" y1="52" x2="44" y2="52" stroke="#333" strokeWidth="2" />
            <line x1="56" y1="52" x2="64" y2="52" stroke="#333" strokeWidth="2" />
          </>
        );
      case "wink":
        return (
          <>
            <circle cx="40" cy="50" r="4" fill="#333" />
            <path d="M56 52 Q60 48 64 52" stroke="#333" strokeWidth="2" fill="none" />
          </>
        );
      case "surprised":
        return (
          <>
            <circle cx="40" cy="50" r="5" fill="#333" />
            <circle cx="60" cy="50" r="5" fill="#333" />
          </>
        );
      default: // normal
        return (
          <>
            <circle cx="40" cy="50" r="4" fill="#333" />
            <circle cx="60" cy="50" r="4" fill="#333" />
          </>
        );
    }
  };

  const renderMouth = () => {
    switch (avatarConfig.mouthStyle) {
      case "grin":
        return (
          <path
            d="M40 68 Q50 78 60 68"
            stroke="#333"
            strokeWidth="2"
            fill="none"
          />
        );
      case "neutral":
        return (
          <line x1="42" y1="68" x2="58" y2="68" stroke="#333" strokeWidth="2" />
        );
      case "open":
        return (
          <ellipse cx="50" cy="68" rx="8" ry="5" fill="#333" />
        );
      case "cat":
        return (
          <>
            <path d="M42 66 Q50 72 58 66" stroke="#333" strokeWidth="2" fill="none" />
            <line x1="50" y1="66" x2="50" y2="72" stroke="#333" strokeWidth="1.5" />
          </>
        );
      default: // smile
        return (
          <path
            d="M42 66 Q50 74 58 66"
            stroke="#333"
            strokeWidth="2"
            fill="none"
          />
        );
    }
  };

  const renderAccessory = () => {
    switch (avatarConfig.accessory) {
      case "glasses":
        return (
          <>
            <circle cx="40" cy="50" r="10" stroke="#333" strokeWidth="2" fill="none" />
            <circle cx="60" cy="50" r="10" stroke="#333" strokeWidth="2" fill="none" />
            <line x1="50" y1="50" x2="50" y2="50" stroke="#333" strokeWidth="2" />
            <line x1="30" y1="50" x2="25" y2="48" stroke="#333" strokeWidth="2" />
            <line x1="70" y1="50" x2="75" y2="48" stroke="#333" strokeWidth="2" />
          </>
        );
      case "sunglasses":
        return (
          <>
            <rect x="30" y="44" width="18" height="12" rx="2" fill="#333" />
            <rect x="52" y="44" width="18" height="12" rx="2" fill="#333" />
            <line x1="48" y1="50" x2="52" y2="50" stroke="#333" strokeWidth="2" />
            <line x1="30" y1="48" x2="25" y2="46" stroke="#333" strokeWidth="2" />
            <line x1="70" y1="48" x2="75" y2="46" stroke="#333" strokeWidth="2" />
          </>
        );
      case "headband":
        return (
          <rect x="25" y="38" width="50" height="6" rx="3" fill="#ff6b6b" />
        );
      case "earrings":
        return (
          <>
            <circle cx="28" cy="58" r="3" fill="#ffd700" />
            <circle cx="72" cy="58" r="3" fill="#ffd700" />
          </>
        );
      case "hat":
        return (
          <>
            <ellipse cx="50" cy="28" rx="30" ry="8" fill="#4a4a4a" />
            <rect x="35" y="15" width="30" height="15" rx="2" fill="#4a4a4a" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      style={{ borderRadius: "50%" }}
    >
      {/* Background */}
      <rect width="100" height="100" fill={bgColor} />

      {/* Hair back (for long hair) */}
      {avatarConfig.hairStyle === "long" && (
        <path
          d="M25 50 L25 80 Q30 90 50 90 Q70 90 75 80 L75 50"
          fill={hairColor}
        />
      )}

      {/* Hair (rendered before face so it appears behind) */}
      {renderHair()}

      {/* Face */}
      <ellipse cx="50" cy="55" rx="25" ry="28" fill={skinColor} />

      {/* Ears */}
      <ellipse cx="25" cy="55" rx="5" ry="7" fill={skinColor} />
      <ellipse cx="75" cy="55" rx="5" ry="7" fill={skinColor} />

      {/* Eyes */}
      {avatarConfig.accessory !== "sunglasses" && renderEyes()}

      {/* Eyebrows */}
      <path d="M34 44 Q40 42 46 44" stroke="#333" strokeWidth="1.5" fill="none" />
      <path d="M54 44 Q60 42 66 44" stroke="#333" strokeWidth="1.5" fill="none" />

      {/* Nose */}
      <path d="M50 55 L48 60 Q50 62 52 60 L50 55" fill="none" stroke={skinColor} strokeWidth="1" />

      {/* Mouth */}
      {renderMouth()}

      {/* Blush */}
      <ellipse cx="32" cy="62" rx="5" ry="3" fill="#ffb6c1" opacity="0.5" />
      <ellipse cx="68" cy="62" rx="5" ry="3" fill="#ffb6c1" opacity="0.5" />

      {/* Accessory */}
      {renderAccessory()}
    </svg>
  );
}
