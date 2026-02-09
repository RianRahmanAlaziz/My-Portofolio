"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hr from "@/components/ui/Hr";
import { createPortal } from "react-dom";
import Select from "react-select";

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
    const [isFetching, setIsFetching] = useState(false);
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
                // ✅ loading hanya untuk first load
                if (!calendar) setLoading(true);

                setIsFetching(true);
                setError(null);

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
                setIsFetching(false);
            }
        };

        run();
        return () => {
            alive = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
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

    const selectOptions = [
        { value: "default", label: "Last 12 months" },
        ...yearOptions.map((y) => ({
            value: y,
            label: String(y),
        })),
    ];

    const glassSelectStyles = {
        control: (base, state) => ({
            ...base,
            minHeight: 40,
            borderRadius: 12,
            backgroundColor: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(0,0,0,0.1)",
            boxShadow: state.isFocused
                ? "0 0 0 2px rgba(0,0,0,0.08)"
                : "0 2px 6px rgba(0,0,0,0.06)",
            cursor: "pointer",
        }),

        valueContainer: (base) => ({
            ...base,
            padding: "0 12px",
        }),

        singleValue: (base) => ({
            ...base,
            color: "#2a2a31",
            fontWeight: 600,
            fontSize: 14,
        }),

        placeholder: (base) => ({
            ...base,
            color: "rgba(42,42,49,0.6)",
        }),

        indicatorSeparator: () => ({
            display: "none",
        }),

        dropdownIndicator: (base) => ({
            ...base,
            color: "rgba(42,42,49,0.6)",
            ":hover": { color: "#2a2a31" },
        }),

        menu: (base) => ({
            ...base,
            marginTop: 8,
            borderRadius: 14,
            backgroundColor: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
            overflow: "hidden",
        }),

        option: (base, state) => ({
            ...base,
            backgroundColor: state.isSelected
                ? "rgba(0,0,0,0.06)"
                : state.isFocused
                    ? "rgba(0,0,0,0.04)"
                    : "transparent",
            color: "#2a2a31",
            fontSize: 14,
            cursor: "pointer",
        }),
    };



    return (
        <section className="w-full">
            <div className="mt-16 flex flex-col justify-start items-center w-full pl-10 md:pl-16">
                <div className="flex justify-center items-center flex-col my-5 self-start">
                    <Hr variant="long" />
                    <motion.h1
                        initial={{
                            opacity: 0,
                            x: -200,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            delay: 0.7,
                            type: "spring",
                        }}
                        className="text-3xl text-[#2a2a31] font-bold mt-3">
                        GitHub Contribution
                    </motion.h1>

                </div>
            </div>

            <div className="mx-auto container px-4 sm:px-6 lg:px-10 pt-2 pb-10">
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 40,
                        scale: 0.9,
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 120,
                        damping: 18,
                    }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="relative rounded-2xl bg-white/1.5 backdrop-blur-sm border border-black/5 shadow-[0_8px_24px_rgba(0,0,0,0.08),0_2px_6px_rgba(0,0,0,0.06)]"
                >
                    {/* glass highlight / sheen */}
                    <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-white/20" />

                    <div className="relative p-6 md:p-7">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="mt-2 text-sm text-[#2a2a31]">
                                    {selectedYear === "default"
                                        ? "Aktivitas kontribusi 12 bulan terakhir."
                                        : `Aktivitas kontribusi selama ${selectedYear}.`}
                                </p>

                                {loading ? (
                                    <div className="mt-1 h-7 w-28 rounded-lg bg-white/20 animate-pulse" />
                                ) : (
                                    <p className="text-2xl font-semibold text-[#2a2a31]">
                                        {total.toLocaleString()}
                                    </p>
                                )}

                                {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
                            </div>

                            {/* Dropdown glass (lebih transparan) */}
                            <div className="w-full sm:w-[180px]">
                                <Select
                                    options={selectOptions}
                                    value={selectOptions.find((o) => o.value === selectedYear) || selectOptions[0]}
                                    onChange={(option) => {
                                        if (!option) return;
                                        setSelectedYear(option.value === "default" ? "default" : Number(option.value));
                                    }}
                                    styles={glassSelectStyles}
                                    isSearchable={false}
                                    isDisabled={isFetching}
                                    isLoading={isFetching}
                                    className="w-full"
                                />
                            </div>
                        </div>

                        {/* heatmap */}
                        <div className="relative mt-5 sm:mt-6 overflow-x-auto sm:overflow-x-visible overflow-y-visible pt-2">
                            <AnimatePresence>
                                {isFetching && (
                                    <div className="absolute inset-0 z-10 rounded-xl bg-white/30 backdrop-blur-[2px] flex items-center justify-center">
                                        <div className="flex items-center gap-3 rounded-full border border-black/10 bg-white/50 px-4 py-2 shadow-sm">
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/40 border-t-transparent" />
                                            <span className="text-sm font-semibold text-[#2a2a31]">Loading…</span>
                                        </div>
                                    </div>
                                )}
                            </AnimatePresence>

                            <div className="min-w-max sm:min-w-0">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={String(selectedYear)}
                                        initial={{ opacity: 0, y: 6 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.25, ease: "easeOut" }}
                                        className="w-full">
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
                                                                className=" relative rounded-[3px] border border-white/20 transition-transform hover:scale-110"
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
                                            <div className="rounded-md bg-[#2a2a31] px-2 py-2 text-[11px] leading-none text-white shadow-lg whitespace-nowrap">
                                                {tip.text}
                                            </div>
                                        </TooltipPortal>

                                        <div className="mt-4 text-sm text-[#2a2a31]">
                                            <span className="font-semibold text-green-600">Tip:</span>{" "}
                                            hover kotak untuk lihat tanggal & jumlah kontribusi.
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="mt-5 flex items-center justify-end gap-2 text-xs text-[#2a2a31]">
                            <span>Less</span>
                            <div className="flex items-center gap-1">
                                <span className="h-3 w-3 rounded bg-[#ebedf0] border border-white/20" />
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
