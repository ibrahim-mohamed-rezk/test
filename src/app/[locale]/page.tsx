"use client";
import React, { useState } from "react";
import {
  Home,
  DollarSign,
  Square,
  X,
  MapPin,
  Phone,
  Mail,
  Bed,
  Bath,
  Maximize,
  Eye,
  Calendar,
} from "lucide-react";

interface Unit {
  id: string;
  floor: number;
  floorName: string;
  number: string;
  position: number;
  status: string;
  area: number;
  rooms: number;
  bathrooms: number;
  price: number;
  view: string;
  finishing: string;
  delivery: string;
  type: string;
  direction: string;
}

interface UnitStatus {
  color: string;
  label: string;
  lightColor: string;
}

const BuildingViewer = () => {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [hoveredUnit, setHoveredUnit] = useState<Unit | null>(null);
  const [viewAngle, setViewAngle] = useState("front");
  const [selectedFloor, setSelectedFloor] = useState<number | null>(null);

  const floors = 15;
  const unitsPerFloor = 6;

  const unitStatuses: Record<string, UnitStatus> = {
    available: {
      color: "#10b981",
      label: "متاح للحجز",
      lightColor: "#34d399",
    },
    reserved: {
      color: "#f59e0b",
      label: "محجوز",
      lightColor: "#fbbf24",
    },
    sold: {
      color: "#6b7280",
      label: "مباع",
      lightColor: "#9ca3af",
    },
  };

  const generateUnits = () => {
    const units: Unit[] = [];
    const statuses = ["available", "reserved", "sold"];

    const floorLayouts = {
      ground: [
        {
          name: "Shop 1",
          direction: "corner",
          area: 46,
          position: { x: 0, y: 0 },
        },
        {
          name: "Shop 2",
          direction: "Facade on the garden",
          area: 97,
          position: { x: 1, y: 0 },
        },
        {
          name: "Shop 3",
          direction: "Facade on the garden",
          area: 43,
          position: { x: 2, y: 0 },
        },
        {
          name: "Shop 4",
          direction: "Facade on the garden",
          area: 47,
          position: { x: 3, y: 0 },
        },
        {
          name: "Shop 5",
          direction: "Facade on the garden",
          area: 93,
          position: { x: 4, y: 0 },
        },
        {
          name: "Shop 6",
          direction: "Facade on the garden",
          area: 51,
          position: { x: 5, y: 0 },
        },
      ],
      typical: [
        { name: "Unit 1-2", direction: "corner", area: 108 },
        { name: "Unit 3", direction: "Facade on the garden", area: 40 },
        { name: "Unit 4", direction: "Facade on the garden", area: 35 },
        { name: "Unit 5", direction: "Facade on the garden", area: 36 },
        { name: "Unit 6-7", direction: "corner", area: 115 },
      ],
    };

    for (let floor = 0; floor <= floors; floor++) {
      const layout = floor === 0 ? floorLayouts.ground : floorLayouts.typical;

      layout.forEach((unitData, idx) => {
        const randomStatus =
          statuses[Math.floor(Math.random() * statuses.length)];
        units.push({
          id: `${floor}-${idx + 1}`,
          floor: floor,
          floorName: floor === 0 ? "Ground" : `Floor ${floor}`,
          number:
            floor === 0
              ? unitData.name
              : `${floor.toString().padStart(2, "0")}-${(idx + 1)
                  .toString()
                  .padStart(2, "0")}`,
          position: idx + 1,
          status: randomStatus,
          area: unitData.area,
          direction: unitData.direction,
          price: unitData.area * (15000 + Math.floor(Math.random() * 5000)),
          rooms: Math.floor(unitData.area / 30),
          bathrooms: Math.floor(unitData.area / 50) + 1,
          view: unitData.direction.includes("garden")
            ? "إطلالة على الحديقة"
            : "إطلالة على الشارع",
          finishing:
            floor === 0 ? "تجاري" : Math.random() > 0.5 ? "سوبر لوكس" : "لوكس",
          delivery: "2025",
          type: floor === 0 ? "Commercial" : "Administrative",
        });
      });
    }
    return units;
  };

  const [units] = useState(generateUnits());

  const getUnit = (floor: number, position: number): Unit | undefined => {
    return units.find((u) => u.floor === floor && u.position === position);
  };

  const ModernUnit = ({
    floor,
    position,
    x,
    y,
    width,
    height,
  }: {
    floor: number;
    position: number;
    x: number;
    y: number;
    width: number;
    height: number;
  }) => {
    const unit = getUnit(floor, position);
    if (!unit) return null;

    const isSelected = selectedUnit?.id === unit.id;
    const isHovered = hoveredUnit?.id === unit.id;
    const status = unitStatuses[unit.status as keyof typeof unitStatuses];

    return (
      <g
        onClick={() => setSelectedUnit(unit)}
        onMouseEnter={() => setHoveredUnit(unit)}
        onMouseLeave={() => setHoveredUnit(null)}
        style={{ cursor: "pointer" }}
      >
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="#e0f2fe"
          opacity="0.5"
        />
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="none"
          stroke="#334155"
          strokeWidth="1.5"
        />

        <g opacity="0.9">
          {[0, 1, 2, 3].map((col) => (
            <g key={col}>
              <rect
                x={x + 4 + (col * (width - 8)) / 4}
                y={y + 4}
                width={(width - 16) / 4}
                height={height * 0.38}
                fill="#7dd3fc"
                stroke="#0369a1"
                strokeWidth="1.2"
                opacity="0.85"
              />
              <line
                x1={x + 4 + (col * (width - 8)) / 4}
                y1={y + 4 + height * 0.19}
                x2={x + 4 + ((col + 1) * (width - 8)) / 4}
                y2={y + 4 + height * 0.19}
                stroke="#0369a1"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>

        <rect
          x={x + width * 0.25}
          y={y + height * 0.45}
          width={width * 0.5}
          height={height * 0.48}
          fill="#94a3b8"
          stroke="#475569"
          strokeWidth="1.5"
          opacity="0.6"
        />
        <rect
          x={x + width * 0.3}
          y={y + height * 0.48}
          width={width * 0.4}
          height={height * 0.42}
          fill="#bae6fd"
          stroke="#0c4a6e"
          strokeWidth="1.5"
          opacity="0.8"
        />

        <rect
          x={x + 2}
          y={y + 2}
          width={width - 4}
          height={height - 4}
          fill={status.color}
          opacity={isHovered || isSelected ? "0.35" : "0.15"}
          pointerEvents="none"
        />

        {unit.status === "available" && (
          <>
            <rect
              x={x + width * 0.15}
              y={y + height * 0.15}
              width={width * 0.25}
              height={height * 0.2}
              fill="#fef3c7"
              opacity={isHovered ? "0.5" : "0.3"}
            />
            <rect
              x={x + width * 0.6}
              y={y + height * 0.15}
              width={width * 0.25}
              height={height * 0.2}
              fill="#fef3c7"
              opacity={isHovered ? "0.5" : "0.3"}
            />
          </>
        )}

        {(isHovered || isSelected) && (
          <g>
            <circle
              cx={x + width / 2}
              cy={y + height / 2}
              r="16"
              fill="rgba(0,0,0,0.85)"
            />
            <text
              x={x + width / 2}
              y={y + height / 2 + 5}
              textAnchor="middle"
              fill="white"
              fontSize="12"
              fontWeight="bold"
            >
              {unit.number}
            </text>
          </g>
        )}

        <circle cx={x + 8} cy={y + 8} r="4" fill={status.color} />

        {isSelected && (
          <rect
            x={x - 2}
            y={y - 2}
            width={width + 4}
            height={height + 4}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3"
            className="animate-pulse"
          />
        )}

        {isHovered && !isSelected && (
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill={status.lightColor}
            opacity="0.25"
            pointerEvents="none"
          />
        )}
      </g>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">
                KENTRO TOWER
              </h1>
              <div className="flex items-center gap-3 text-blue-200">
                <MapPin className="w-5 h-5" />
                <p className="text-base">التجمع الخامس، القاهرة الجديدة</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 bg-white/10 px-5 py-3 rounded-xl">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">0100-123-4567</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 px-5 py-3 rounded-xl">
                <Mail className="w-5 h-5" />
                <span className="font-semibold">sales@kentro.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
              <div className="bg-gradient-to-r from-slate-50 via-white to-slate-50 px-6 py-5 border-b-2 border-gray-200">
                <div className="flex justify-between items-center flex-wrap gap-4 mb-4">
                  <div className="flex items-center gap-6">
                    {Object.entries(unitStatuses).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200"
                      >
                        <div
                          className="w-3 h-3 rounded-full shadow-md"
                          style={{ backgroundColor: value.color }}
                        ></div>
                        <span className="text-gray-700 text-sm font-semibold">
                          {value.label}
                        </span>
                        <span className="text-gray-500 text-sm font-bold">
                          ({units.filter((u) => u.status === key).length})
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="bg-blue-600 text-white px-5 py-2 rounded-lg shadow-md">
                    <span className="font-bold text-sm">
                      {units.filter((u) => u.status === "available").length}{" "}
                      وحدة متاحة
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 justify-center flex-wrap">
                  <span className="text-sm text-gray-600 font-semibold">
                    عرض المبنى:
                  </span>
                  <div className="flex gap-2 bg-gray-100 p-1 rounded-xl flex-wrap">
                    {[
                      { key: "front", label: "الأمامية" },
                      { key: "realistic3d", label: "3D واقعي" },
                      { key: "top", label: "من فوق" },
                      { key: "floor", label: "داخل دور" },
                      { key: "section", label: "قطاع" },
                    ].map((view) => (
                      <button
                        key={view.key}
                        onClick={() => {
                          setViewAngle(view.key);
                          if (view.key === "floor" && !selectedFloor) {
                            setSelectedFloor(10);
                          }
                        }}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                          viewAngle === view.key
                            ? "bg-blue-600 text-white shadow-md"
                            : "bg-transparent text-gray-600 hover:bg-white"
                        }`}
                      >
                        {view.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 bg-gradient-to-b from-sky-50 via-white to-slate-50">
                <div className="overflow-x-auto">
                  {viewAngle === "front" && (
                    <svg
                      viewBox="0 0 1100 1100"
                      className="w-full"
                      style={{ minWidth: "800px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="1100"
                        height="1100"
                        fill="#dbeafe"
                        opacity="0.3"
                      />
                      <circle
                        cx="900"
                        cy="70"
                        r="35"
                        fill="#fcd34d"
                        opacity="0.5"
                      />

                      <rect
                        x="250"
                        y="80"
                        width="600"
                        height="840"
                        fill="#f8fafc"
                        stroke="#cbd5e1"
                        strokeWidth="2"
                      />
                      <rect
                        x="400"
                        y="90"
                        width="300"
                        height="35"
                        fill="#1e40af"
                        rx="8"
                      />
                      <text
                        x="550"
                        y="112"
                        textAnchor="middle"
                        fill="white"
                        fontSize="20"
                        fontWeight="bold"
                      >
                        KENTRO
                      </text>

                      {Array.from({ length: floors }, (_, i) => {
                        const floorNum = floors - i;
                        const y = 140 + i * 52;

                        return (
                          <g key={floorNum}>
                            <line
                              x1="250"
                              y1={y + 52}
                              x2="850"
                              y2={y + 52}
                              stroke="#cbd5e1"
                              strokeWidth="2"
                            />
                            <rect
                              x="190"
                              y={y + 16}
                              width="45"
                              height="26"
                              fill="#1e40af"
                              rx="5"
                            />
                            <text
                              x="212"
                              y={y + 32}
                              textAnchor="middle"
                              fill="white"
                              fontSize="13"
                              fontWeight="bold"
                            >
                              {floorNum}
                            </text>

                            {Array.from(
                              { length: unitsPerFloor },
                              (_, unitIdx) => (
                                <ModernUnit
                                  key={unitIdx}
                                  floor={floorNum}
                                  position={unitIdx + 1}
                                  x={255 + unitIdx * 98}
                                  y={y + 2}
                                  width={93}
                                  height={48}
                                />
                              )
                            )}
                          </g>
                        );
                      })}

                      <rect
                        x="250"
                        y="920"
                        width="600"
                        height="70"
                        fill="#f1f5f9"
                        stroke="#cbd5e1"
                        strokeWidth="2"
                      />
                      <rect
                        x="0"
                        y="990"
                        width="1100"
                        height="50"
                        fill="#e2e8f0"
                      />
                    </svg>
                  )}

                  {viewAngle === "realistic3d" && (
                    <svg
                      viewBox="0 0 1400 1600"
                      className="w-full"
                      style={{ minWidth: "1000px" }}
                    >
                      <defs>
                        <linearGradient
                          id="skyReal"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            style={{ stopColor: "#0ea5e9", stopOpacity: 0.4 }}
                          />
                          <stop
                            offset="50%"
                            style={{ stopColor: "#38bdf8", stopOpacity: 0.3 }}
                          />
                          <stop
                            offset="100%"
                            style={{ stopColor: "#e0f2fe", stopOpacity: 0.5 }}
                          />
                        </linearGradient>

                        <linearGradient
                          id="glassFront"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="100%"
                        >
                          <stop
                            offset="0%"
                            style={{ stopColor: "#f0f9ff", stopOpacity: 0.95 }}
                          />
                          <stop
                            offset="50%"
                            style={{ stopColor: "#e0f2fe", stopOpacity: 0.85 }}
                          />
                          <stop
                            offset="100%"
                            style={{ stopColor: "#bae6fd", stopOpacity: 0.9 }}
                          />
                        </linearGradient>

                        <linearGradient
                          id="glassSide"
                          x1="0%"
                          y1="0%"
                          x2="100%"
                          y2="0%"
                        >
                          <stop
                            offset="0%"
                            style={{ stopColor: "#cbd5e1", stopOpacity: 0.9 }}
                          />
                          <stop
                            offset="100%"
                            style={{ stopColor: "#94a3b8", stopOpacity: 0.85 }}
                          />
                        </linearGradient>

                        <linearGradient
                          id="roofGrad"
                          x1="0%"
                          y1="0%"
                          x2="0%"
                          y2="100%"
                        >
                          <stop offset="0%" style={{ stopColor: "#475569" }} />
                          <stop
                            offset="100%"
                            style={{ stopColor: "#334155" }}
                          />
                        </linearGradient>

                        <filter id="realisticShadow">
                          <feGaussianBlur in="SourceAlpha" stdDeviation="8" />
                          <feOffset dx="6" dy="10" result="offsetblur" />
                          <feComponentTransfer>
                            <feFuncA type="linear" slope="0.4" />
                          </feComponentTransfer>
                          <feMerge>
                            <feMergeNode />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>

                        <pattern
                          id="glassPattern"
                          x="0"
                          y="0"
                          width="20"
                          height="20"
                          patternUnits="userSpaceOnUse"
                        >
                          <rect
                            width="20"
                            height="20"
                            fill="rgba(255,255,255,0.1)"
                          />
                          <line
                            x1="0"
                            y1="0"
                            x2="20"
                            y2="20"
                            stroke="rgba(59,130,246,0.15)"
                            strokeWidth="0.5"
                          />
                          <line
                            x1="20"
                            y1="0"
                            x2="0"
                            y2="20"
                            stroke="rgba(59,130,246,0.15)"
                            strokeWidth="0.5"
                          />
                        </pattern>
                      </defs>

                      <rect
                        x="0"
                        y="0"
                        width="1400"
                        height="1300"
                        fill="url(#skyReal)"
                      />

                      <ellipse
                        cx="1200"
                        cy="150"
                        rx="80"
                        ry="80"
                        fill="#fbbf24"
                        opacity="0.3"
                      />
                      <ellipse
                        cx="1200"
                        cy="150"
                        rx="70"
                        ry="70"
                        fill="#fde047"
                        opacity="0.5"
                      />
                      <ellipse
                        cx="1200"
                        cy="150"
                        rx="60"
                        ry="60"
                        fill="#facc15"
                        opacity="0.7"
                      />

                      <ellipse
                        cx="300"
                        cy="200"
                        rx="100"
                        ry="40"
                        fill="white"
                        opacity="0.2"
                      />
                      <ellipse
                        cx="1100"
                        cy="250"
                        rx="120"
                        ry="45"
                        fill="white"
                        opacity="0.15"
                      />

                      <text
                        x="700"
                        y="100"
                        textAnchor="middle"
                        fill="#1e40af"
                        fontSize="40"
                        fontWeight="bold"
                        letterSpacing="3"
                      >
                        KENTRO TOWER
                      </text>
                      <text
                        x="700"
                        y="140"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="18"
                      >
                        منظور ثلاثي أبعاد واقعي
                      </text>

                      <g filter="url(#realisticShadow)">
                        {Array.from({ length: floors }, (_, i) => {
                          const floorNum = floors - i;
                          const baseY = 220;
                          const floorHeight = 65;
                          const y = baseY + i * floorHeight;
                          const depth = 50;
                          const width = 700;
                          const sideWidth = 280;

                          return (
                            <g key={floorNum}>
                              <path
                                d={`M 250 ${y} L ${250 + width} ${y} L ${
                                  250 + width
                                } ${y + floorHeight} L 250 ${
                                  y + floorHeight
                                } Z`}
                                fill="url(#glassFront)"
                                stroke="#1e293b"
                                strokeWidth="2.5"
                                opacity="0.95"
                              />

                              <rect
                                x="250"
                                y={y}
                                width={width}
                                height={floorHeight}
                                fill="url(#glassPattern)"
                                opacity="0.3"
                              />

                              <path
                                d={`M ${250 + width} ${y} L ${
                                  250 + width + depth
                                } ${y - depth} L ${250 + width + depth} ${
                                  y + floorHeight - depth
                                } L ${250 + width} ${y + floorHeight} Z`}
                                fill="url(#glassSide)"
                                stroke="#1e293b"
                                strokeWidth="2"
                                opacity="0.9"
                              />

                              <path
                                d={`M 250 ${y} L ${250 + depth} ${
                                  y - depth
                                } L ${250 + width + depth} ${y - depth} L ${
                                  250 + width
                                } ${y} Z`}
                                fill="url(#roofGrad)"
                                stroke="#1e293b"
                                strokeWidth="1.5"
                                opacity="0.85"
                              />

                              <rect
                                x="200"
                                y={y + floorHeight / 2 - 22}
                                width="40"
                                height="44"
                                fill="#1e40af"
                                rx="8"
                                filter="url(#realisticShadow)"
                              />
                              <text
                                x="220"
                                y={y + floorHeight / 2 + 7}
                                textAnchor="middle"
                                fill="white"
                                fontSize="20"
                                fontWeight="bold"
                              >
                                {floorNum}
                              </text>

                              {Array.from(
                                { length: unitsPerFloor },
                                (_, unitIdx) => {
                                  const unit = getUnit(floorNum, unitIdx + 1);
                                  const unitWidth = width / unitsPerFloor;
                                  const x = 250 + unitIdx * unitWidth;
                                  const isSelected =
                                    selectedUnit?.id === unit?.id;
                                  const isHovered =
                                    hoveredUnit?.id === unit?.id;

                                  return (
                                    <g
                                      key={unitIdx}
                                      onClick={() =>
                                        setSelectedUnit(unit ?? null)
                                      }
                                      onMouseEnter={() =>
                                        setHoveredUnit(unit ?? null)
                                      }
                                      onMouseLeave={() => setHoveredUnit(null)}
                                      style={{ cursor: "pointer" }}
                                    >
                                      <rect
                                        x={x + 3}
                                        y={y + 3}
                                        width={unitWidth - 6}
                                        height={floorHeight - 6}
                                        fill={
                                          unitStatuses[
                                            unit?.status as keyof typeof unitStatuses
                                          ]?.color ||
                                          unitStatuses.available.color
                                        }
                                        opacity={
                                          isHovered || isSelected
                                            ? "0.5"
                                            : "0.25"
                                        }
                                        stroke="#0369a1"
                                        strokeWidth="1.5"
                                      />

                                      <g opacity="0.85">
                                        {[0, 1].map((row) => (
                                          <g key={row}>
                                            {[0, 1, 2].map((col) => (
                                              <rect
                                                key={col}
                                                x={
                                                  x +
                                                  8 +
                                                  (col * (unitWidth - 16)) / 3
                                                }
                                                y={
                                                  y +
                                                  8 +
                                                  (row * (floorHeight - 16)) / 2
                                                }
                                                width={(unitWidth - 24) / 3}
                                                height={(floorHeight - 24) / 2}
                                                fill="#7dd3fc"
                                                stroke="#0369a1"
                                                strokeWidth="1.5"
                                                opacity="0.75"
                                              />
                                            ))}
                                          </g>
                                        ))}
                                      </g>

                                      <rect
                                        x={x + unitWidth * 0.35}
                                        y={y + floorHeight - 18}
                                        width={unitWidth * 0.3}
                                        height="15"
                                        fill="#94a3b8"
                                        stroke="#475569"
                                        strokeWidth="1"
                                        opacity="0.7"
                                      />

                                      {unit?.status === "available" && (
                                        <>
                                          <rect
                                            x={x + unitWidth * 0.2}
                                            y={y + floorHeight * 0.25}
                                            width={unitWidth * 0.25}
                                            height={floorHeight * 0.3}
                                            fill="#fef3c7"
                                            opacity={isHovered ? "0.6" : "0.4"}
                                          />
                                          <rect
                                            x={x + unitWidth * 0.55}
                                            y={y + floorHeight * 0.25}
                                            width={unitWidth * 0.25}
                                            height={floorHeight * 0.3}
                                            fill="#fef3c7"
                                            opacity={isHovered ? "0.6" : "0.4"}
                                          />
                                        </>
                                      )}

                                      {(isHovered || isSelected) && (
                                        <>
                                          <rect
                                            x={x + 2}
                                            y={y + 2}
                                            width={unitWidth - 4}
                                            height={floorHeight - 4}
                                            fill="none"
                                            stroke="#3b82f6"
                                            strokeWidth="4"
                                            className="animate-pulse"
                                          />
                                          <rect
                                            x={x + unitWidth / 2 - 28}
                                            y={y + floorHeight / 2 - 18}
                                            width="56"
                                            height="36"
                                            fill="rgba(0,0,0,0.9)"
                                            rx="8"
                                          />
                                          <text
                                            x={x + unitWidth / 2}
                                            y={y + floorHeight / 2 + 6}
                                            textAnchor="middle"
                                            fill="white"
                                            fontSize="16"
                                            fontWeight="bold"
                                          >
                                            {unit?.number}
                                          </text>
                                        </>
                                      )}
                                    </g>
                                  );
                                }
                              )}

                              {Array.from({ length: 4 }, (_, sideUnitIdx) => {
                                const unitHeight = (floorHeight - depth) / 4;
                                const sideY =
                                  y - depth + sideUnitIdx * unitHeight;

                                return (
                                  <g key={`side-${sideUnitIdx}`}>
                                    <rect
                                      x={250 + width + 3}
                                      y={sideY + 2}
                                      width={sideWidth - 6}
                                      height={unitHeight - 2}
                                      fill="#cbd5e1"
                                      opacity="0.6"
                                      stroke="#475569"
                                      strokeWidth="1"
                                    />

                                    <rect
                                      x={250 + width + 15}
                                      y={sideY + 6}
                                      width={sideWidth * 0.35}
                                      height={unitHeight * 0.6}
                                      fill="#94a3b8"
                                      opacity="0.7"
                                      stroke="#64748b"
                                      strokeWidth="1"
                                    />
                                    <rect
                                      x={250 + width + sideWidth * 0.55}
                                      y={sideY + 6}
                                      width={sideWidth * 0.35}
                                      height={unitHeight * 0.6}
                                      fill="#94a3b8"
                                      opacity="0.7"
                                      stroke="#64748b"
                                      strokeWidth="1"
                                    />
                                  </g>
                                );
                              })}
                            </g>
                          );
                        })}

                        <path
                          d={`M 250 ${220 + floors * 65} L 950 ${
                            220 + floors * 65
                          } L 1000 ${220 + floors * 65 - 50} L 300 ${
                            220 + floors * 65 - 50
                          } Z`}
                          fill="#475569"
                          stroke="#334155"
                          strokeWidth="3"
                        />
                        <path
                          d={`M 950 ${220 + floors * 65} L 1000 ${
                            220 + floors * 65 - 50
                          } L 1280 ${220 + floors * 65 - 50} L 1230 ${
                            220 + floors * 65
                          } Z`}
                          fill="#334155"
                          stroke="#1e293b"
                          strokeWidth="2"
                        />
                      </g>

                      <rect
                        x="0"
                        y={220 + floors * 65}
                        width="1400"
                        height="120"
                        fill="#cbd5e1"
                        opacity="0.8"
                      />
                      <path
                        d={`M 100 ${220 + floors * 65 + 120} L 1300 ${
                          220 + floors * 65 + 120
                        } L 1250 ${220 + floors * 65 + 70} L 150 ${
                          220 + floors * 65 + 70
                        } Z`}
                        fill="#94a3b8"
                        stroke="#64748b"
                        strokeWidth="2"
                      />

                      <ellipse
                        cx="250"
                        cy={220 + floors * 65 + 80}
                        rx="60"
                        ry="80"
                        fill="#22c55e"
                        opacity="0.8"
                      />
                      <ellipse
                        cx="250"
                        cy={220 + floors * 65 + 85}
                        rx="50"
                        ry="70"
                        fill="#16a34a"
                        opacity="0.7"
                      />
                      <rect
                        x="245"
                        y={220 + floors * 65 + 70}
                        width="10"
                        height="60"
                        fill="#78350f"
                      />

                      <ellipse
                        cx="1150"
                        cy={220 + floors * 65 + 80}
                        rx="60"
                        ry="80"
                        fill="#22c55e"
                        opacity="0.8"
                      />
                      <ellipse
                        cx="1150"
                        cy={220 + floors * 65 + 85}
                        rx="50"
                        ry="70"
                        fill="#16a34a"
                        opacity="0.7"
                      />
                      <rect
                        x="1145"
                        y={220 + floors * 65 + 70}
                        width="10"
                        height="60"
                        fill="#78350f"
                      />

                      <g>
                        <rect
                          x="550"
                          y={220 + floors * 65 + 15}
                          width="300"
                          height="100"
                          fill="rgba(15,23,42,0.8)"
                          stroke="#1e40af"
                          strokeWidth="3"
                          rx="12"
                        />
                        <rect
                          x="580"
                          y={220 + floors * 65 + 25}
                          width="110"
                          height="80"
                          fill="rgba(30,64,175,0.3)"
                          stroke="#3b82f6"
                          strokeWidth="2"
                        />
                        <rect
                          x="710"
                          y={220 + floors * 65 + 25}
                          width="110"
                          height="80"
                          fill="rgba(30,64,175,0.3)"
                          stroke="#3b82f6"
                          strokeWidth="2"
                        />

                        <text
                          x="700"
                          y={220 + floors * 65 + 75}
                          textAnchor="middle"
                          fill="white"
                          fontSize="20"
                          fontWeight="bold"
                        >
                          MAIN ENTRANCE
                        </text>
                      </g>
                    </svg>
                  )}

                  {viewAngle === "back" && (
                    <svg
                      viewBox="0 0 1100 1100"
                      className="w-full"
                      style={{ minWidth: "800px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="1100"
                        height="1100"
                        fill="#cbd5e1"
                        opacity="0.3"
                      />
                      <rect
                        x="250"
                        y="80"
                        width="600"
                        height="840"
                        fill="#cbd5e1"
                        stroke="#94a3b8"
                        strokeWidth="2"
                      />
                      <rect
                        x="400"
                        y="90"
                        width="300"
                        height="35"
                        fill="#475569"
                        rx="8"
                      />
                      <text
                        x="550"
                        y="112"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        BACK
                      </text>

                      {Array.from({ length: floors }, (_, i) => {
                        const y = 140 + i * 52;
                        return (
                          <g key={i}>
                            <line
                              x1="250"
                              y1={y + 52}
                              x2="850"
                              y2={y + 52}
                              stroke="#94a3b8"
                              strokeWidth="2"
                            />
                            {Array.from(
                              { length: unitsPerFloor },
                              (_, unitIdx) => {
                                const x = 255 + unitIdx * 98;
                                return (
                                  <g key={unitIdx}>
                                    <rect
                                      x={x}
                                      y={y + 2}
                                      width={93}
                                      height={48}
                                      fill="#e2e8f0"
                                      stroke="#94a3b8"
                                      strokeWidth="1"
                                    />
                                  </g>
                                );
                              }
                            )}
                          </g>
                        );
                      })}

                      <rect
                        x="0"
                        y="920"
                        width="1100"
                        height="100"
                        fill="#cbd5e1"
                      />
                    </svg>
                  )}

                  {viewAngle === "left" && (
                    <svg
                      viewBox="0 0 800 1100"
                      className="w-full"
                      style={{ minWidth: "600px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="800"
                        height="1100"
                        fill="#dbeafe"
                        opacity="0.3"
                      />
                      <rect
                        x="300"
                        y="80"
                        width="200"
                        height="840"
                        fill="#e2e8f0"
                        stroke="#94a3b8"
                        strokeWidth="2"
                      />
                      <text
                        x="400"
                        y="112"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        LEFT
                      </text>

                      {Array.from({ length: floors }, (_, i) => {
                        const y = 140 + i * 52;
                        return (
                          <g key={i}>
                            <line
                              x1="300"
                              y1={y + 52}
                              x2="500"
                              y2={y + 52}
                              stroke="#94a3b8"
                              strokeWidth="2"
                            />
                            <rect
                              x="320"
                              y={y + 8}
                              width="60"
                              height={36}
                              fill="#94a3b8"
                              opacity="0.7"
                            />
                            <rect
                              x="420"
                              y={y + 8}
                              width="60"
                              height={36}
                              fill="#94a3b8"
                              opacity="0.7"
                            />
                          </g>
                        );
                      })}

                      <rect
                        x="0"
                        y="920"
                        width="800"
                        height="100"
                        fill="#cbd5e1"
                      />
                    </svg>
                  )}

                  {viewAngle === "right" && (
                    <svg
                      viewBox="0 0 800 1100"
                      className="w-full"
                      style={{ minWidth: "600px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="800"
                        height="1100"
                        fill="#dbeafe"
                        opacity="0.3"
                      />
                      <rect
                        x="300"
                        y="80"
                        width="200"
                        height="840"
                        fill="#e2e8f0"
                        stroke="#94a3b8"
                        strokeWidth="2"
                      />
                      <text
                        x="400"
                        y="112"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        RIGHT
                      </text>

                      {Array.from({ length: floors }, (_, i) => {
                        const y = 140 + i * 52;
                        return (
                          <g key={i}>
                            <line
                              x1="300"
                              y1={y + 52}
                              x2="500"
                              y2={y + 52}
                              stroke="#94a3b8"
                              strokeWidth="2"
                            />
                            <rect
                              x="320"
                              y={y + 8}
                              width="60"
                              height={36}
                              fill="#94a3b8"
                              opacity="0.7"
                            />
                            <rect
                              x="420"
                              y={y + 8}
                              width="60"
                              height={36}
                              fill="#94a3b8"
                              opacity="0.7"
                            />
                          </g>
                        );
                      })}

                      <rect
                        x="0"
                        y="920"
                        width="800"
                        height="100"
                        fill="#cbd5e1"
                      />
                    </svg>
                  )}

                  {viewAngle === "iso" && (
                    <svg
                      viewBox="0 0 1200 900"
                      className="w-full"
                      style={{ minWidth: "900px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="1200"
                        height="900"
                        fill="#dbeafe"
                        opacity="0.3"
                      />
                      <text
                        x="600"
                        y="45"
                        textAnchor="middle"
                        fill="#1e40af"
                        fontSize="26"
                        fontWeight="bold"
                      >
                        منظور 3D
                      </text>

                      {Array.from({ length: floors }, (_, i) => {
                        const floorNum = floors - i;
                        const y = 100 + i * 40;
                        const depth = 22;

                        return (
                          <g key={floorNum}>
                            <path
                              d={`M 300 ${y} L 700 ${y} L 700 ${y + 40} L 300 ${
                                y + 40
                              } Z`}
                              fill="#f8fafc"
                              stroke="#334155"
                              strokeWidth="1.5"
                            />
                            <path
                              d={`M 700 ${y} L ${722} ${y - depth} L ${722} ${
                                y + 40 - depth
                              } L 700 ${y + 40} Z`}
                              fill="#cbd5e1"
                              stroke="#334155"
                              strokeWidth="1"
                            />
                            <path
                              d={`M 300 ${y} L ${322} ${y - depth} L ${722} ${
                                y - depth
                              } L 700 ${y} Z`}
                              fill="#64748b"
                              stroke="#334155"
                              strokeWidth="1"
                            />

                            <circle
                              cx="275"
                              cy={y + 20}
                              r="14"
                              fill="#1e40af"
                            />
                            <text
                              x="275"
                              y={y + 24}
                              textAnchor="middle"
                              fill="white"
                              fontSize="12"
                              fontWeight="bold"
                            >
                              {floorNum}
                            </text>

                            {Array.from(
                              { length: unitsPerFloor },
                              (_, unitIdx) => {
                                const unit = getUnit(floorNum, unitIdx + 1);
                                const unitWidth = 400 / unitsPerFloor;
                                const x = 300 + unitIdx * unitWidth;
                                const isSelected =
                                  selectedUnit?.id === unit?.id;
                                const isHovered = hoveredUnit?.id === unit?.id;

                                return (
                                  <g
                                    key={unitIdx}
                                    onClick={() =>
                                      setSelectedUnit(unit ?? null)
                                    }
                                    onMouseEnter={() =>
                                      setHoveredUnit(unit ?? null)
                                    }
                                    onMouseLeave={() => setHoveredUnit(null)}
                                    style={{ cursor: "pointer" }}
                                  >
                                    <rect
                                      x={x + 2}
                                      y={y + 2}
                                      width={unitWidth - 4}
                                      height={36}
                                      fill={
                                        unitStatuses[
                                          unit?.status as keyof typeof unitStatuses
                                        ]?.color || unitStatuses.available.color
                                      }
                                      opacity={
                                        isHovered || isSelected ? "0.7" : "0.35"
                                      }
                                    />

                                    {(isHovered || isSelected) && (
                                      <>
                                        <rect
                                          x={x + 1}
                                          y={y + 1}
                                          width={unitWidth - 2}
                                          height={38}
                                          fill="none"
                                          stroke="#3b82f6"
                                          strokeWidth="2"
                                        />
                                        <circle
                                          cx={x + unitWidth / 2}
                                          cy={y + 20}
                                          r="9"
                                          fill="rgba(0,0,0,0.85)"
                                        />
                                        <text
                                          x={x + unitWidth / 2}
                                          y={y + 23}
                                          textAnchor="middle"
                                          fill="white"
                                          fontSize="8"
                                          fontWeight="bold"
                                        >
                                          {unit?.number}
                                        </text>
                                      </>
                                    )}
                                  </g>
                                );
                              }
                            )}
                          </g>
                        );
                      })}

                      <rect
                        x="0"
                        y={100 + floors * 40}
                        width="1200"
                        height="60"
                        fill="#cbd5e1"
                      />
                    </svg>
                  )}

                  {viewAngle === "section" && (
                    <svg
                      viewBox="0 0 1400 1000"
                      className="w-full"
                      style={{ minWidth: "1000px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="1400"
                        height="1000"
                        fill="#f8fafc"
                      />
                      <text
                        x="700"
                        y="40"
                        textAnchor="middle"
                        fill="#1e40af"
                        fontSize="28"
                        fontWeight="bold"
                      >
                        القطاع العرضي
                      </text>

                      <line
                        x1="100"
                        y1="70"
                        x2="100"
                        y2={70 + floors * 44}
                        stroke="#64748b"
                        strokeWidth="3"
                        strokeDasharray="10,5"
                      />

                      {Array.from({ length: floors }, (_, i) => {
                        const floorNum = floors - i;
                        const y = 80 + i * 44;
                        const unitWidth = 1200 / unitsPerFloor;

                        return (
                          <g key={floorNum}>
                            <rect
                              x="100"
                              y={y}
                              width="1200"
                              height={44}
                              fill="#f1f5f9"
                              stroke="#64748b"
                              strokeWidth="1.5"
                            />

                            <circle cx="60" cy={y + 22} r="14" fill="#1e40af" />
                            <text
                              x="60"
                              y={y + 26}
                              textAnchor="middle"
                              fill="white"
                              fontSize="12"
                              fontWeight="bold"
                            >
                              {floorNum}
                            </text>

                            {Array.from(
                              { length: unitsPerFloor },
                              (_, unitIdx) => {
                                const unit = getUnit(floorNum, unitIdx + 1);
                                const x = 100 + unitIdx * unitWidth;
                                const isSelected =
                                  selectedUnit?.id === unit?.id;
                                const isHovered = hoveredUnit?.id === unit?.id;

                                return (
                                  <g
                                    key={unitIdx}
                                    onClick={() =>
                                      setSelectedUnit(unit ?? null)
                                    }
                                    onMouseEnter={() =>
                                      setHoveredUnit(unit ?? null)
                                    }
                                    onMouseLeave={() => setHoveredUnit(null)}
                                    style={{ cursor: "pointer" }}
                                  >
                                    <rect
                                      x={x + 1}
                                      y={y + 1}
                                      width={unitWidth - 2}
                                      height={42}
                                      fill={
                                        unitStatuses[
                                          unit?.status as keyof typeof unitStatuses
                                        ]?.color || unitStatuses.available.color
                                      }
                                      opacity={
                                        isHovered || isSelected ? "0.7" : "0.4"
                                      }
                                    />

                                    <rect
                                      x={x + unitWidth * 0.15}
                                      y={y + 4}
                                      width={unitWidth * 0.3}
                                      height={14}
                                      fill="#7dd3fc"
                                      opacity="0.7"
                                    />
                                    <rect
                                      x={x + unitWidth * 0.55}
                                      y={y + 4}
                                      width={unitWidth * 0.3}
                                      height={14}
                                      fill="#7dd3fc"
                                      opacity="0.7"
                                    />
                                    <rect
                                      x={x + unitWidth * 0.35}
                                      y={y + 22}
                                      width={unitWidth * 0.3}
                                      height={18}
                                      fill="#bae6fd"
                                      opacity="0.6"
                                    />

                                    {(isHovered || isSelected) && (
                                      <>
                                        <rect
                                          x={x + 1}
                                          y={y + 1}
                                          width={unitWidth - 2}
                                          height={42}
                                          fill="none"
                                          stroke="#3b82f6"
                                          strokeWidth="2.5"
                                        />
                                        <rect
                                          x={x + unitWidth / 2 - 18}
                                          y={y + 13}
                                          width="36"
                                          height="16"
                                          fill="rgba(0,0,0,0.9)"
                                          rx="4"
                                        />
                                        <text
                                          x={x + unitWidth / 2}
                                          y={y + 24}
                                          textAnchor="middle"
                                          fill="white"
                                          fontSize="9"
                                          fontWeight="bold"
                                        >
                                          {unit?.number}
                                        </text>
                                      </>
                                    )}
                                  </g>
                                );
                              }
                            )}
                          </g>
                        );
                      })}

                      <rect
                        x="100"
                        y={80 + floors * 44}
                        width="1200"
                        height="50"
                        fill="#cbd5e1"
                      />
                      <rect
                        x="0"
                        y={130 + floors * 44}
                        width="1400"
                        height="40"
                        fill="#94a3b8"
                      />
                    </svg>
                  )}

                  {viewAngle === "top" && (
                    <svg
                      viewBox="0 0 1200 1200"
                      className="w-full"
                      style={{ minWidth: "900px" }}
                    >
                      <defs>
                        <radialGradient id="topGradient">
                          <stop
                            offset="0%"
                            style={{ stopColor: "#dbeafe", stopOpacity: 1 }}
                          />
                          <stop
                            offset="100%"
                            style={{ stopColor: "#93c5fd", stopOpacity: 0.3 }}
                          />
                        </radialGradient>
                      </defs>

                      <rect
                        x="0"
                        y="0"
                        width="1200"
                        height="1200"
                        fill="url(#topGradient)"
                      />

                      <text
                        x="600"
                        y="50"
                        textAnchor="middle"
                        fill="#1e40af"
                        fontSize="32"
                        fontWeight="bold"
                      >
                        منظور من الأعلى
                      </text>
                      <text
                        x="600"
                        y="85"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="16"
                      >
                        اضغط على أي دور للدخول بالتفصيل
                      </text>

                      <rect
                        x="300"
                        y="150"
                        width="600"
                        height="900"
                        fill="#f8fafc"
                        stroke="#334155"
                        strokeWidth="3"
                        rx="8"
                      />

                      <rect
                        x="350"
                        y="200"
                        width="500"
                        height="800"
                        fill="#e2e8f0"
                        stroke="#94a3b8"
                        strokeWidth="2"
                      />

                      <text
                        x="600"
                        y="240"
                        textAnchor="middle"
                        fill="#1e40af"
                        fontSize="24"
                        fontWeight="bold"
                      >
                        KENTRO TOWER
                      </text>

                      <line
                        x1="350"
                        y1="260"
                        x2="850"
                        y2="260"
                        stroke="#cbd5e1"
                        strokeWidth="2"
                      />

                      {Array.from({ length: floors }, (_, i) => {
                        const floorNum = floors - i;
                        const y = 280 + i * 34;

                        return (
                          <g
                            key={floorNum}
                            onClick={() => {
                              setSelectedFloor(floorNum);
                              setViewAngle("floor");
                            }}
                            style={{ cursor: "pointer" }}
                            className="hover:opacity-80 transition-opacity"
                          >
                            <rect
                              x="360"
                              y={y}
                              width="480"
                              height="30"
                              fill={
                                selectedFloor === floorNum
                                  ? "#3b82f6"
                                  : "#cbd5e1"
                              }
                              stroke="#94a3b8"
                              strokeWidth="1"
                              rx="4"
                            />

                            <circle
                              cx="385"
                              cy={y + 15}
                              r="10"
                              fill="#1e40af"
                            />
                            <text
                              x="385"
                              y={y + 19}
                              textAnchor="middle"
                              fill="white"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              {floorNum}
                            </text>

                            <text
                              x="410"
                              y={y + 19}
                              fill={
                                selectedFloor === floorNum ? "white" : "#1e293b"
                              }
                              fontSize="14"
                              fontWeight="bold"
                            >
                              الدور {floorNum} - {unitsPerFloor} وحدات
                            </text>

                            <text
                              x="820"
                              y={y + 19}
                              textAnchor="end"
                              fill={
                                selectedFloor === floorNum ? "white" : "#64748b"
                              }
                              fontSize="12"
                            >
                              {
                                units.filter(
                                  (u) =>
                                    u.floor === floorNum &&
                                    u.status === "available"
                                ).length
                              }{" "}
                              متاحة
                            </text>
                          </g>
                        );
                      })}

                      <rect
                        x="300"
                        y="1070"
                        width="600"
                        height="100"
                        fill="#475569"
                        stroke="#334155"
                        strokeWidth="2"
                        rx="8"
                      />
                      <text
                        x="600"
                        y="1125"
                        textAnchor="middle"
                        fill="white"
                        fontSize="18"
                        fontWeight="bold"
                      >
                        المدخل الرئيسي والاستقبال
                      </text>
                    </svg>
                  )}

                  {viewAngle === "floor" && selectedFloor && (
                    <svg
                      viewBox="0 0 1400 900"
                      className="w-full"
                      style={{ minWidth: "1000px" }}
                    >
                      <rect
                        x="0"
                        y="0"
                        width="1400"
                        height="900"
                        fill="#f8fafc"
                      />

                      <g>
                        <rect
                          x="20"
                          y="20"
                          width="180"
                          height="50"
                          fill="#1e40af"
                          rx="8"
                        />
                        <text
                          x="110"
                          y="50"
                          textAnchor="middle"
                          fill="white"
                          fontSize="20"
                          fontWeight="bold"
                        >
                          الدور {selectedFloor}
                        </text>
                      </g>

                      <text
                        x="700"
                        y="80"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="18"
                      >
                        مخطط تفصيلي للدور - اضغط على أي وحدة
                      </text>

                      <g>
                        <rect
                          x="1200"
                          y="20"
                          width="180"
                          height="50"
                          fill="#64748b"
                          rx="8"
                          style={{ cursor: "pointer" }}
                          onClick={() => setViewAngle("top")}
                        />
                        <text
                          x="1290"
                          y="50"
                          textAnchor="middle"
                          fill="white"
                          fontSize="16"
                          fontWeight="bold"
                        >
                          ← رجوع للأدوار
                        </text>
                      </g>

                      <rect
                        x="100"
                        y="120"
                        width="1200"
                        height="700"
                        fill="#e2e8f0"
                        stroke="#94a3b8"
                        strokeWidth="3"
                        rx="8"
                      />

                      <rect
                        x="580"
                        y="140"
                        width="240"
                        height="80"
                        fill="#cbd5e1"
                        stroke="#64748b"
                        strokeWidth="2"
                        rx="6"
                      />
                      <text
                        x="700"
                        y="185"
                        textAnchor="middle"
                        fill="#1e293b"
                        fontSize="16"
                        fontWeight="bold"
                      >
                        المصعد والسلم
                      </text>

                      <line
                        x1="700"
                        y1="220"
                        x2="700"
                        y2="800"
                        stroke="#94a3b8"
                        strokeWidth="3"
                        strokeDasharray="10,5"
                      />

                      {Array.from({ length: 3 }, (_, i) => {
                        const unit = getUnit(selectedFloor, i + 1);
                        const x = 130 + i * 180;
                        const y = 260;
                        const isSelected = selectedUnit?.id === unit?.id;
                        const isHovered = hoveredUnit?.id === unit?.id;

                        return (
                          <g
                            key={i}
                            onClick={() => setSelectedUnit(unit ?? null)}
                            onMouseEnter={() => setHoveredUnit(unit ?? null)}
                            onMouseLeave={() => setHoveredUnit(null)}
                            style={{ cursor: "pointer" }}
                          >
                            <rect
                              x={x}
                              y={y}
                              width="160"
                              height="240"
                              fill={
                                unitStatuses[
                                  unit?.status as keyof typeof unitStatuses
                                ]?.color || unitStatuses.available.color
                              }
                              stroke={
                                isSelected || isHovered ? "#3b82f6" : "#64748b"
                              }
                              strokeWidth={isSelected || isHovered ? "4" : "2"}
                              opacity={isHovered || isSelected ? "0.8" : "0.6"}
                              rx="8"
                            />

                            <rect
                              x={x + 15}
                              y={y + 20}
                              width="60"
                              height="80"
                              fill="#7dd3fc"
                              opacity="0.7"
                              stroke="#0369a1"
                              strokeWidth="2"
                              rx="4"
                            />
                            <rect
                              x={x + 85}
                              y={y + 20}
                              width="60"
                              height="80"
                              fill="#7dd3fc"
                              opacity="0.7"
                              stroke="#0369a1"
                              strokeWidth="2"
                              rx="4"
                            />

                            <rect
                              x={x + 40}
                              y={y + 130}
                              width="80"
                              height="90"
                              fill="#bae6fd"
                              opacity="0.6"
                              stroke="#0c4a6e"
                              strokeWidth="2"
                              rx="4"
                            />
                            <text
                              x={x + 80}
                              y={y + 180}
                              textAnchor="middle"
                              fill="#0c4a6e"
                              fontSize="12"
                              fontWeight="bold"
                            >
                              بلكونة
                            </text>

                            <circle
                              cx={x + 80}
                              cy={y + 50}
                              r="25"
                              fill="rgba(0,0,0,0.85)"
                            />
                            <text
                              x={x + 80}
                              y={y + 57}
                              textAnchor="middle"
                              fill="white"
                              fontSize="16"
                              fontWeight="bold"
                            >
                              {unit?.number}
                            </text>

                            <rect
                              x={x + 10}
                              y={y + 210}
                              width="140"
                              height="20"
                              fill="rgba(0,0,0,0.7)"
                              rx="4"
                            />
                            <text
                              x={x + 80}
                              y={y + 224}
                              textAnchor="middle"
                              fill="white"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              {unit?.area}م² - {unit?.rooms ?? 0} غرف
                            </text>
                          </g>
                        );
                      })}

                      {Array.from({ length: 3 }, (_, i) => {
                        const unit = getUnit(selectedFloor, i + 4);
                        const x = 760 + i * 180;
                        const y = 260;
                        const isSelected = selectedUnit?.id === unit?.id;
                        const isHovered = hoveredUnit?.id === unit?.id;

                        return (
                          <g
                            key={i + 3}
                            onClick={() => setSelectedUnit(unit ?? null)}
                            onMouseEnter={() => setHoveredUnit(unit ?? null)}
                            onMouseLeave={() => setHoveredUnit(null)}
                            style={{ cursor: "pointer" }}
                          >
                            <rect
                              x={x}
                              y={y}
                              width="160"
                              height="240"
                              fill={
                                unitStatuses[
                                  unit?.status as keyof typeof unitStatuses
                                ]?.color || unitStatuses.available.color
                              }
                              stroke={
                                isSelected || isHovered ? "#3b82f6" : "#64748b"
                              }
                              strokeWidth={isSelected || isHovered ? "4" : "2"}
                              opacity={isHovered || isSelected ? "0.8" : "0.6"}
                              rx="8"
                            />

                            <rect
                              x={x + 15}
                              y={y + 20}
                              width="60"
                              height="80"
                              fill="#7dd3fc"
                              opacity="0.7"
                              stroke="#0369a1"
                              strokeWidth="2"
                              rx="4"
                            />
                            <rect
                              x={x + 85}
                              y={y + 20}
                              width="60"
                              height="80"
                              fill="#7dd3fc"
                              opacity="0.7"
                              stroke="#0369a1"
                              strokeWidth="2"
                              rx="4"
                            />

                            <rect
                              x={x + 40}
                              y={y + 130}
                              width="80"
                              height="90"
                              fill="#bae6fd"
                              opacity="0.6"
                              stroke="#0c4a6e"
                              strokeWidth="2"
                              rx="4"
                            />
                            <text
                              x={x + 80}
                              y={y + 180}
                              textAnchor="middle"
                              fill="#0c4a6e"
                              fontSize="12"
                              fontWeight="bold"
                            >
                              بلكونة
                            </text>

                            <circle
                              cx={x + 80}
                              cy={y + 50}
                              r="25"
                              fill="rgba(0,0,0,0.85)"
                            />
                            <text
                              x={x + 80}
                              y={y + 57}
                              textAnchor="middle"
                              fill="white"
                              fontSize="16"
                              fontWeight="bold"
                            >
                              {unit?.number}
                            </text>

                            <rect
                              x={x + 10}
                              y={y + 210}
                              width="140"
                              height="20"
                              fill="rgba(0,0,0,0.7)"
                              rx="4"
                            />
                            <text
                              x={x + 80}
                              y={y + 224}
                              textAnchor="middle"
                              fill="white"
                              fontSize="11"
                              fontWeight="bold"
                            >
                              {unit?.area}م² - {unit?.rooms} غرف
                            </text>
                          </g>
                        );
                      })}

                      <rect
                        x="150"
                        y="550"
                        width="1100"
                        height="240"
                        fill="#f1f5f9"
                        stroke="#cbd5e1"
                        strokeWidth="2"
                        rx="6"
                      />
                      <text
                        x="700"
                        y="590"
                        textAnchor="middle"
                        fill="#64748b"
                        fontSize="16"
                        fontWeight="bold"
                      >
                        الممر الرئيسي
                      </text>

                      <circle cx="200" cy="670" r="8" fill="#fbbf24" />
                      <circle cx="400" cy="670" r="8" fill="#fbbf24" />
                      <circle cx="600" cy="670" r="8" fill="#fbbf24" />
                      <circle cx="800" cy="670" r="8" fill="#fbbf24" />
                      <circle cx="1000" cy="670" r="8" fill="#fbbf24" />
                      <circle cx="1200" cy="670" r="8" fill="#fbbf24" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden sticky top-4">
              {selectedUnit ? (
                <div>
                  <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h2 className="text-3xl font-bold mb-2">
                          {selectedUnit.number}
                        </h2>
                        <div className="flex items-center gap-2">
                          <Home className="w-4 h-4" />
                          <span className="text-sm">
                            الطابق {selectedUnit.floor}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedUnit(null)}
                        className="bg-white/20 p-2 rounded-xl"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div
                      className="inline-block px-4 py-2 rounded-full text-sm font-bold"
                      style={{
                        backgroundColor:
                          unitStatuses[
                            selectedUnit.status as keyof typeof unitStatuses
                          ]?.color || unitStatuses.available.color,
                      }}
                    >
                      {unitStatuses[
                        selectedUnit.status as keyof typeof unitStatuses
                      ]?.label || unitStatuses.available.label}
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="bg-amber-50 p-5 rounded-2xl border-2 border-amber-200">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-gray-700 font-semibold">
                          السعر
                        </span>
                        <DollarSign className="w-5 h-5 text-amber-600" />
                      </div>
                      <p className="text-3xl font-bold text-gray-900">
                        {(selectedUnit.price / 1000000).toFixed(2)} م
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        {selectedUnit.price.toLocaleString("ar-EG")} جنيه
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-blue-50 p-4 rounded-xl">
                        <Square className="w-5 h-5 text-blue-600 mb-2" />
                        <p className="text-xs text-gray-600">المساحة</p>
                        <p className="text-xl font-bold">
                          {selectedUnit.area}م²
                        </p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-xl">
                        <Bed className="w-5 h-5 text-green-600 mb-2" />
                        <p className="text-xs text-gray-600">غرف</p>
                        <p className="text-xl font-bold">
                          {selectedUnit.rooms}
                        </p>
                      </div>
                      <div className="bg-purple-50 p-4 rounded-xl">
                        <Bath className="w-5 h-5 text-purple-600 mb-2" />
                        <p className="text-xs text-gray-600">حمامات</p>
                        <p className="text-xl font-bold">
                          {selectedUnit.bathrooms}
                        </p>
                      </div>
                      <div className="bg-orange-50 p-4 rounded-xl">
                        <Maximize className="w-5 h-5 text-orange-600 mb-2" />
                        <p className="text-xs text-gray-600">سعر/متر</p>
                        <p className="text-lg font-bold">
                          {Math.round(
                            selectedUnit.price / selectedUnit.area
                          ).toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="bg-cyan-50 p-3 rounded-xl flex items-center gap-2">
                        <Eye className="w-5 h-5 text-cyan-600" />
                        <div>
                          <p className="text-xs text-gray-600">الإطلالة</p>
                          <p className="font-bold text-sm">
                            {selectedUnit.view}
                          </p>
                        </div>
                      </div>
                      <div className="bg-indigo-50 p-3 rounded-xl flex items-center gap-2">
                        <Home className="w-5 h-5 text-indigo-600" />
                        <div>
                          <p className="text-xs text-gray-600">التشطيب</p>
                          <p className="font-bold text-sm">
                            {selectedUnit.finishing}
                          </p>
                        </div>
                      </div>
                      <div className="bg-teal-50 p-3 rounded-xl flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-teal-600" />
                        <div>
                          <p className="text-xs text-gray-600">التسليم</p>
                          <p className="font-bold text-sm">
                            {selectedUnit.delivery}
                          </p>
                        </div>
                      </div>
                    </div>

                    {selectedUnit.status === "available" ? (
                      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2">
                        <Phone className="w-5 h-5" />
                        احجز الآن
                      </button>
                    ) : (
                      <button
                        disabled
                        className="w-full bg-gray-300 text-gray-600 font-bold py-3 rounded-xl cursor-not-allowed"
                      >
                        {selectedUnit.status === "reserved"
                          ? "محجوزة"
                          : "مباعة"}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <div className="bg-blue-50 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Home className="w-16 h-16 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    اختر وحدتك
                  </h3>
                  <p className="text-gray-600">
                    اضغط على أي وحدة لعرض التفاصيل
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <div className="bg-white rounded-2xl p-5 text-center shadow-xl">
            <Home className="w-10 h-10 text-blue-600 mx-auto mb-2" />
            <p className="text-gray-600 text-sm mb-1">إجمالي</p>
            <p className="text-2xl font-bold">{units.length}</p>
          </div>
          <div className="bg-white rounded-2xl p-5 text-center shadow-xl">
            <div className="w-10 h-10 bg-green-500 rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm mb-1">متاحة</p>
            <p className="text-2xl font-bold text-green-600">
              {units.filter((u) => u.status === "available").length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 text-center shadow-xl">
            <div className="w-10 h-10 bg-amber-500 rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm mb-1">محجوزة</p>
            <p className="text-2xl font-bold text-amber-600">
              {units.filter((u) => u.status === "reserved").length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 text-center shadow-xl">
            <div className="w-10 h-10 bg-gray-500 rounded-full mx-auto mb-2"></div>
            <p className="text-gray-600 text-sm mb-1">مباعة</p>
            <p className="text-2xl font-bold text-gray-600">
              {units.filter((u) => u.status === "sold").length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuildingViewer;
