import { useState } from "react";

const themes = [
  {
    id: "light",
    label: "Light",
    preview: (
      <div
        style={{
          background: "#ffffff",
          width: "100%",
          height: "100%",
          borderRadius: 8,
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "#3b82f6",
            }}
          />
          <div
            style={{
              height: 4,
              width: "40%",
              background: "#d1d5db",
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            height: 18,
            background: "#e5e7eb",
            borderRadius: 4,
            width: "75%",
          }}
        />
        <div
          style={{
            height: 10,
            background: "#f3f4f6",
            borderRadius: 3,
            width: "55%",
          }}
        />
      </div>
    ),
  },
  {
    id: "dark",
    label: "Dark",
    preview: (
      <div
        style={{
          background: "#1a1a1a",
          width: "100%",
          height: "100%",
          borderRadius: 8,
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 11, lineHeight: 1 }}>🌙</span>
          <div
            style={{
              height: 4,
              width: "40%",
              background: "#4b5563",
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            height: 18,
            background: "#374151",
            borderRadius: 4,
            width: "75%",
          }}
        />
        <div
          style={{
            height: 10,
            background: "#2d3748",
            borderRadius: 3,
            width: "55%",
          }}
        />
      </div>
    ),
  },
  {
    id: "system",
    label: "System",
    subtitle: "Use system setting",
    preview: (
      <div
        style={{
          background: "linear-gradient(135deg, #f9fafb 50%, #1a1a1a 50%)",
          width: "100%",
          height: "100%",
          borderRadius: 8,
          padding: 12,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          justifyContent: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 11, lineHeight: 1 }}>🖥</span>
          <div
            style={{
              height: 4,
              width: "40%",
              background: "#9ca3af",
              borderRadius: 2,
            }}
          />
        </div>
        <div
          style={{
            height: 18,
            background: "#d1d5db",
            borderRadius: 4,
            width: "75%",
            opacity: 0.7,
          }}
        />
        <div
          style={{
            height: 10,
            background: "#e5e7eb",
            borderRadius: 3,
            width: "55%",
            opacity: 0.5,
          }}
        />
      </div>
    ),
  },
];

export default function ThemeSelector({ value, onChange }) {
  const [selected, setSelected] = useState(value || "light");

  const handleSelect = (id) => {
    setSelected(id);
    onChange?.(id);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
        }}
      >
        {themes.map((theme) => {
          const isSelected = selected === theme.id;
          return (
            <button
              key={theme.id}
              onClick={() => handleSelect(theme.id)}
              style={{
                all: "unset",
                cursor: "pointer",
                display: "block",
              }}
            >
              <div
                style={{
                  borderRadius: 12,
                  border: `2px solid ${isSelected ? "#3b82f6" : "#e5e7eb"}`,
                  aspectRatio: "3 / 2",
                  overflow: "hidden",
                  transition: "border-color 0.15s ease",
                }}
              >
                {theme.preview}
              </div>
            </button>
          );
        })}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 12,
        }}
      >
        {themes.map((theme) => {
          const isSelected = selected === theme.id;
          return (
            <button
              key={theme.id}
              onClick={() => handleSelect(theme.id)}
              style={{
                all: "unset",
                cursor: "pointer",
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
              }}
            >
              <div
                className="flex-center"
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  border: `2px solid ${isSelected ? "#3b82f6" : "#d1d5db"}`,
                  background: isSelected ? "#3b82f6" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "all 0.15s ease",
                }}
              >
                {isSelected && (
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "white",
                    }}
                  />
                )}
              </div>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    fontWeight: isSelected ? 600 : 400,
                    color: isSelected ? "#111827" : "#6b7280",
                    lineHeight: 1.4,
                  }}
                >
                  {theme.label}
                </p>
                {theme.subtitle && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: 12,
                      color: "#9ca3af",
                      lineHeight: 1.4,
                    }}
                  >
                    {theme.subtitle}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
