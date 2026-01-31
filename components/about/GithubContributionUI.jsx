"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Hr from "@/components/ui/Hr";
import { createPortal } from "react-dom";

const EMPTY_COLOR = "#ebedf0";

// ===== Tooltip Portal (anti-clip) =====
function TooltipPortal({ open, x, y, children }) {
    const [mounted, setMounted] = useState(false);
    useEffect(() => setMounted(true), []);
    if (!mounted || !open) return null;

    return createPortal(
        <div
            className="fixed z-[9999] pointer-events-none"
            style={{
                left: x,
                top: y,
                transform: "translate(-50%, -100%)",
                marginTop: -10,
            }}
        >
            {children}
        </div>,
        document.body
    );
}

function formatTooltipText(dateStr, count) {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const formatted = dt.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
    });
    const word = count === 1 ? "contribution" : "contributions";
    return `${count} ${word} • ${formatted}`;
}

// ===== Month labels dari weeks =====
function monthShort(yyyyMmDd) {
    const [y, m, d] = yyyyMmDd.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, { month: "short" });
}

function buildMonthLabelsFromWeeks(weeks) {
    // GitHub-like: label bulan muncul pada kolom week yang mengandung tanggal 1
    const items = [];
    const seen = new Set(); // cegah duplicate month label

    for (let i = 0; i < weeks.length; i++) {
        const days = weeks[i]?.contributionDays || [];
        if (!days.length) continue;

        // cari apakah ada tanggal 1 di kolom ini
        const hit = days.find((d) => {
            if (!d?.date) return false;
            const dd = Number(d.date.slice(8, 10)); // ambil "DD" dari YYYY-MM-DD
            return dd === 1;
        });

        if (!hit) continue;

        const label = monthShort(hit.date);
        // pastikan tidak dobel (kadang edge case timezone/range)
        const key = `${hit.date.slice(0, 7)}`; // YYYY-MM
        if (seen.has(key)) continue;
        seen.add(key);

        items.push({ label, weekIndex: i });
    }

    return items;
}


export default function GithubContributionUI() {
    const nowYear = new Date().getFullYear();

    const yearOptions = useMemo(() => {
        const arr = [];
        for (let y = nowYear; y >= nowYear - 5; y--) arr.push(y);
        return arr;
    }, [nowYear]);

    // ✅ default dulu (last 12 months)
    const [selectedYear, setSelectedYear] = useState("default"); // "default" | number

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [calendar, setCalendar] = useState(null);
    const [username, setUsername] = useState("");

    const [tip, setTip] = useState({ open: false, x: 0, y: 0, text: "" });

    useEffect(() => {
        let alive = true;

        const run = async () => {
            try {
                setLoading(true);
                setError(null);
                setCalendar(null);

                const url =
                    selectedYear === "default"
                        ? "/api/github/contributions"
                        : `/api/github/contributions?year=${selectedYear}`;

                const resp = await fetch(url, { cache: "no-store" });
                const json = await resp.json();

                if (!resp.ok) throw new Error(json?.error || "Failed to fetch contributions");
                if (!alive) return;

                setUsername(json.username || "");
                setCalendar(json.calendar || null);
            } catch (e) {
                if (!alive) return;
                setError(e?.message || "Unknown error");
            } finally {
                if (!alive) return;
                setLoading(false);
            }
        };

        run();
        return () => {
            alive = false;
        };
    }, [selectedYear]);

    const weeks = calendar?.weeks || [];

    const monthLabels = useMemo(() => {
        const m = new Map();
        const items = buildMonthLabelsFromWeeks(weeks);
        for (const it of items) m.set(it.weekIndex, it.label);
        return m;
    }, [weeks]);

    const columns = useMemo(() => {
        return weeks.map((w) =>
            (w.contributionDays || []).map((d) => ({
                date: d.date,
                count: d.contributionCount ?? 0,
                color: d.color || EMPTY_COLOR,
            }))
        );
    }, [weeks]);

    const total = useMemo(() => {
        if (typeof calendar?.totalContributions === "number") return calendar.totalContributions;
        let sum = 0;
        for (const col of columns) for (const c of col) sum += c.count || 0;
        return sum;
    }, [calendar, columns]);

    const cellSize = 16;
    const gap = 3;

    return (
        <section className="w-full">
            <div className="mt-16 flex flex-col justify-start items-center w-full pl-10 md:pl-16">
                <div className="flex justify-center items-center flex-col my-5 self-start">
                    <Hr variant="long" />
                    <motion.h1 className="text-3xl text-[#2a2a31] font-bold mt-3">GitHub Contribution</motion.h1>

                </div>
            </div>

            <div className="mx-auto container p-10 pt-2">
                <motion.div className="rounded-2xl border border-[#2a2a31] bg-[#fdfcfb] shadow-sm">
                    <div className="p-6 md:p-7">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="mt-2 text-sm text-[#2a2a31}">
                                    {selectedYear === "default"
                                        ? "Aktivitas kontribusi 12 bulan terakhir."
                                        : `Aktivitas kontribusi selama ${selectedYear}.`}
                                </p>
                                {loading ? (
                                    <div className="mt-1 h-7 w-28 rounded-lg bg-gray-100 animate-pulse" />
                                ) : (
                                    <p className="text-2xl font-semibold text-[#2a2a31]">{total.toLocaleString()}</p>
                                )}
                                {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
                                {/* {!error && !loading && username ? (
                                    <p className="mt-1 text-xs text-[#2a2a31]">@{username}</p>
                                ) : null} */}
                            </div>

                            {/* ✅ Dropdown: default + tahun */}
                            <select
                                value={selectedYear}
                                onChange={(e) => {
                                    const v = e.target.value;
                                    setSelectedYear(v === "default" ? "default" : Number(v));
                                }}
                                className="h-10 rounded-xl border border-[#2a2a31] bg-[#fdfcfb] px-4 text-sm font-semibold text-[#2a2a31] shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                            >
                                <option value="default">Last 12 months</option>
                                {yearOptions.map((y) => (
                                    <option key={y} value={y}>
                                        {y}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* heatmap */}
                        <div className="mt-6 overflow-x-auto overflow-y-visible pt-2">
                            <div className="w-full">
                                {/* Month labels row */}
                                <div className="flex items-end gap-3">
                                    <div className="w-10" />

                                    <div
                                        className="grid w-full"
                                        style={{
                                            gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
                                            columnGap: `${gap}px`,
                                            alignItems: "end",
                                        }}
                                    >
                                        {Array.from({ length: columns.length }).map((_, weekIdx) => (
                                            <div key={weekIdx} className="flex justify-center items-end h-6">
                                                {monthLabels.get(weekIdx) ? (
                                                    <span className="text-xs text-[#2a2a31] whitespace-nowrap">
                                                        {monthLabels.get(weekIdx)}
                                                    </span>
                                                ) : null}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-2 flex gap-3">
                                    {/* Day labels */}
                                    <div className="grid grid-rows-7 py-1 text-xs text-[#2a2a31] pr-2 w-10">
                                        <span className="opacity-0">Sun</span>
                                        <span>Mon</span>
                                        <span className="opacity-0">Tue</span>
                                        <span>Wed</span>
                                        <span className="opacity-0">Thu</span>
                                        <span>Fri</span>
                                        <span className="opacity-0">Sat</span>
                                    </div>

                                    {/* Cells */}
                                    <div
                                        className="grid grid-rows-7 grid-flow-col w-full"
                                        style={{
                                            gridTemplateColumns: `repeat(${columns.length}, minmax(0, 1fr))`,
                                            gap: `${gap}px`,
                                        }}
                                    >
                                        {columns.map((col, weekIdx) =>
                                            col.map((c, dayIdx) => (
                                                <div key={`${weekIdx}-${dayIdx}`} className="flex justify-center">
                                                    <div
                                                        style={{
                                                            width: cellSize,
                                                            height: cellSize,
                                                            backgroundColor: c.color,
                                                        }}
                                                        className="relative rounded-[3px] border border-gray-300/40 transition-transform hover:scale-110"
                                                        onMouseEnter={(e) => {
                                                            if (!c.date) return;
                                                            const rect = e.currentTarget.getBoundingClientRect();
                                                            setTip({
                                                                open: true,
                                                                x: rect.left + rect.width / 2,
                                                                y: rect.top,
                                                                text: formatTooltipText(c.date, c.count || 0),
                                                            });
                                                        }}
                                                        onMouseMove={(e) => {
                                                            if (!c.date) return;
                                                            const rect = e.currentTarget.getBoundingClientRect();
                                                            setTip((prev) => ({
                                                                ...prev,
                                                                x: rect.left + rect.width / 2,
                                                                y: rect.top,
                                                            }));
                                                        }}
                                                        onMouseLeave={() => setTip({ open: false, x: 0, y: 0, text: "" })}
                                                    />
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>

                                {/* Tooltip */}
                                <TooltipPortal open={tip.open} x={tip.x} y={tip.y}>
                                    <div className="rounded-md bg-[#2a2a31] px-2 py-2 text-[11px] leading-none text-[#fdfcfb] shadow-lg whitespace-nowrap">
                                        {tip.text}
                                    </div>
                                </TooltipPortal>

                                <div className="mt-4 text-sm text-[#2a2a31]">
                                    <span className="font-semibold text-green-600">Tip:</span>{" "}
                                    hover kotak untuk lihat tanggal & jumlah kontribusi.
                                </div>
                            </div>
                        </div>


                        {/* Legend */}
                        <div className="mt-5 flex items-center justify-end gap-2 text-xs text-[#2a2a31]">
                            <span>Less</span>
                            <div className="flex items-center gap-1">
                                <span className="h-3 w-3 rounded bg-[#ebedf0] border border-gray-300/40" />
                                <span className="h-3 w-3 rounded bg-[#9be9a8]" />
                                <span className="h-3 w-3 rounded bg-[#40c463]" />
                                <span className="h-3 w-3 rounded bg-[#30a14e]" />
                                <span className="h-3 w-3 rounded bg-[#216e39]" />
                            </div>
                            <span>More</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
