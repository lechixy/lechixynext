import type { GetStaticProps, NextPage } from "next";
import styles from "styles/main/New.module.scss";
import { FaCode, FaGithub, FaRegEnvelope } from "react-icons/fa";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { ApiRespond, Project } from "utils/types";
import type { LyricParticleSource } from "utils/lyrics";
import { Util } from "utils/Util";
import { motion } from "motion/react";
import StatusIndicator, { statusLabels } from "components/StatusIndicator";
import DiscordCustomStatus from "components/DiscordCustomStatus";
import PresenceOverview from "components/PresenceOverview";
import Presence from "components/Presence";
import { extractColors } from "extract-colors";
import { getAlbumPalette } from "utils/albumPalette";
import SplitText from "components/reactbits/SplitText";
import Spinner from "components/Spinner";
import GradientText from "components/reactbits/GradientText";
import { DynamicColorContext } from "utils/dynamicColor";
import { PresenceTooltip, presenceTooltipAnchor } from "components/Tooltip";
import Projects from "components/Projects";
import Skills from "components/Skills";
import Starfield from "components/Starfield";
import { getPinnedProjects, PROJECTS_REVALIDATE_SECONDS } from "utils/githubProjects";
import ClickSpark from "@/src/components/reactbits/ClickSpark";
import Head from "next/head";
import { useSpotifyFallback, withSpotifyFallback } from "utils/spotifyFallback";

type HomeProps = { projects: Project[] | null };

const sectionLinks = [
    { id: "presence", label: "Presence" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
];

const lastCommitDate = process.env.SITE_LAST_COMMIT_DATE;
const lastUpdated = lastCommitDate && new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeZone: "Europe/Istanbul",
}).format(new Date(lastCommitDate));

type Palette = { primary: string; secondary: string; tertiary: string };

const rand = (min: number, max: number) => min + Math.random() * (max - min);

function hslToHex(h: number, s: number, l: number): string {
    h = ((h % 360) + 360) % 360;
    s /= 100;
    l /= 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) =>
        l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const toHex = (x: number) =>
        Math.round(x * 255).toString(16).padStart(2, "0");
    return `#${toHex(f(0))}${toHex(f(8))}${toHex(f(4))}`.toUpperCase();
}

function generatePalette(baseHue: number = rand(0, 360)): Palette {
    const direction = Math.random() < 0.5 ? 1 : -1;
    const step = rand(25, 45);

    const sat = () => rand(70, 95);
    const light = () => rand(80, 88);

    return {
        primary: hslToHex(baseHue, sat(), light()),
        secondary: hslToHex(baseHue + direction * step, sat(), light()),
        tertiary: hslToHex(baseHue + direction * step * 2, sat(), light()),
    };
}

function generatePalettes(count: number): Palette[] {
    const offset = rand(0, 360);
    return Array.from({ length: count }, (_, i) =>
        generatePalette(offset + (i * 360) / count + rand(-10, 10))
    );
}

const homePalettes: Palette[] = [
    // { primary: "#F7B8DC", secondary: "#D2C2FF", tertiary: "#AECFFF" },
    // { primary: "#B6D4FF", secondary: "#B9EBF5", tertiary: "#B8F1D8" },
    // { primary: "#FFCAA9", secondary: "#F8BCD3", tertiary: "#E1C4FC" },
    // { primary: "#C7EFA6", secondary: "#B1E9CC", tertiary: "#ABE1EF" },
    // { primary: "#FFD98F", secondary: "#FFC5A7", tertiary: "#F5BCD5" },
    ...generatePalettes(15),
];

const developerColors = ["var(--home-primary)", "var(--home-secondary)", "var(--home-tertiary)"];

// In dark mode i use amoled black, in light mode i use white. I will add a toggle for dark mode later.
// Only add dark mode when i type "dark" in the className of the div. I will add a toggle for dark mode later.

const New: NextPage<HomeProps> = ({ projects }) => {
    const pageRef = useRef<HTMLDivElement>(null);
    const presenceRef = useRef<HTMLElement>(null);
    const lyricParticleSource = useRef<LyricParticleSource | null>(null);
    const setLyricParticleSource = useCallback((source: LyricParticleSource | null) => {
        lyricParticleSource.current = source;
    }, []);
    const [loadingText, setLoadingText] = useState("Loading presence data...");
    const [palette, setPalette] = useState(homePalettes[0]);

    useEffect(() => {
        setLoadingText(Util.getRandomLoadingText());
        let index = Math.floor(Math.random() * homePalettes.length);
        try {
            const key = "lechixy:home-palette";
            if (sessionStorage.getItem(key) === String(index)) {
                index = (index + 1 + Math.floor(Math.random() * (homePalettes.length - 1))) % homePalettes.length;
            }
            sessionStorage.setItem(key, String(index));
        } catch {
            // The random palette still works when session storage is unavailable.
        }
        setPalette(homePalettes[index]);
    }, []);

    useEffect(() => {
        const page = pageRef.current;
        if (!page) return;

        let trackedHash = "";
        let reachedSection = false;
        const updateSectionHash = () => {
            const { hash, pathname, search } = window.location;
            if (hash !== trackedHash) {
                trackedHash = hash;
                reachedSection = false;
            }
            if (!hash) return;

            const section = document.getElementById(hash.slice(1));
            if (section?.parentElement !== page || section.tagName !== "SECTION") return;

            const center = page.getBoundingClientRect().top + page.clientHeight / 2;
            const { top, bottom } = section.getBoundingClientRect();
            if (top <= center && center < bottom) {
                reachedSection = true;
            } else if (reachedSection) {
                window.history.replaceState(window.history.state, "", pathname + search);
                trackedHash = "";
                reachedSection = false;
            }
        };

        updateSectionHash();
        page.addEventListener("scroll", updateSectionHash, { passive: true });
        window.addEventListener("hashchange", updateSectionHash);
        return () => {
            page.removeEventListener("scroll", updateSectionHash);
            window.removeEventListener("hashchange", updateSectionHash);
        };
    }, []);

    const [lanyardData, setData] = useState<ApiRespond | null>(null);
    // When Discord has no Spotify activity (for example Discord is closed), read it from the Spotify Web API instead.
    const fallbackSpotify = useSpotifyFallback(lanyardData != null && !lanyardData.listening_to_spotify);
    const data = useMemo(() => withSpotifyFallback(lanyardData, fallbackSpotify), [lanyardData, fallbackSpotify]);
    const rawDiscordStatus = data?.discord_status ?? "offline";
    // Discord offline but music still playing (from the Spotify fallback): show a listening badge instead.
    const discordStatus = rawDiscordStatus === "offline" && data?.listening_to_spotify ? "listening" : rawDiscordStatus;
    const discordStatusLabel = statusLabels.get(discordStatus);
    const albumArtUrl = data?.listening_to_spotify ? data.spotify?.album_art_url : undefined;
    const [albumPalette, setAlbumPalette] = useState<{ url: string; palette: ReturnType<typeof getAlbumPalette> } | null>(null);
    const activeAlbum = albumPalette && albumPalette.url === albumArtUrl ? albumPalette.palette : null;
    const albumColors = activeAlbum?.accents ?? null;
    const dynamicColor = albumColors?.join(", ") ?? `var(--${Util.getSeasonName()})`;
    const backdrop = activeAlbum?.backdrop ?? `color-mix(in srgb, ${palette.primary} 13%, #090b13)`;
    const [primary, secondary, tertiary] = albumColors ?? [palette.primary, palette.secondary, palette.tertiary];

    useEffect(() => {
        if (!albumArtUrl) {
            setAlbumPalette(null);
            return;
        }

        let current = true;
        extractColors(albumArtUrl, {
            crossOrigin: "anonymous",
            pixels: 40000,
            colorValidator: (_r, _g, _b, a = 255) => a > 200,
            distance: 0.055,
        }).then(colors => {
            if (!current) return;
            setAlbumPalette({ url: albumArtUrl, palette: getAlbumPalette(colors) });
        }).catch(error => {
            if (current) {
                setAlbumPalette(null);
                console.error(error);
            }
        });

        return () => { current = false; };
    }, [albumArtUrl]);

    useEffect(() => {
        // * WebSocket Connection *
        let interval: NodeJS.Timeout;
        let intervalTime: number;
        let ws: WebSocket;
        // Set on unmount, so the close it causes does not open a new socket nobody closes.
        let disposed = false;

        const connectToWebSocket = () => {
            Util.websocketlog("Trying to connect websocket...");
            ws = new WebSocket("wss://api.lanyard.rest/socket");
            let number = 1;

            ws.addEventListener("open", () => {
                Util.websocketlog("Connected to websocket!");
            });
            ws.addEventListener("message", (message) => {
                let jsConvert = JSON.parse(message.data);
                switch (jsConvert.op) {
                    // Opcode 1: Hello
                    case 1:
                        // Opcode 2: Initialize
                        let op2 = {
                            op: 2,
                            d: {
                                subscribe_to_id: "391511241786654721",
                            },
                        };

                        intervalTime = jsConvert.d.heartbeat_interval;
                        ws.send(JSON.stringify(op2));

                        clearInterval(interval);
                        interval = setInterval(sendHeartbeat, intervalTime);
                        break;


                    case 0:
                        Util.websocketlog(`${number++}. data received from discord, updating... `);
                        let discordData: ApiRespond = jsConvert.d;
                        //discordData.github = github;
                        setData(discordData);
                        break;
                }
            });
            ws.addEventListener("close", (close) => {
                if (disposed) return;
                if (close.code === 1000) {
                    clearInterval(interval);
                    ws = connectToWebSocket();
                    return;
                }

                Util.websocketlog(`Closed websocket connection: [${close?.code}] ${close?.reason}`);
            });
            ws.addEventListener("error", (error) => {
                clearInterval(interval);
                ws.close(1000);
                Util.websocketlog(`An error occurred while websocket connection:`);
                console.log(error);
            });

            return ws;
        };
        const sendHeartbeat = () => {
            Util.websocketlog("Sending heartbeat interval...");

            if (ws.readyState === ws.CONNECTING) {
                Util.websocketlog("Still trying to connect to websocket, passing heartbeat interval");
                setData(null);
                return;
            }
            else if (ws.readyState === ws.CLOSED) {
                setData(null);
                Util.websocketlog("No websocket connection, trying to reconnect...");
                clearInterval(interval)
                ws = connectToWebSocket();
                return;
            }

            let op3 = {
                op: 3,
            };
            ws.send(JSON.stringify(op3));
        };

        ws = connectToWebSocket();
        // window.addEventListener('load', () => {
        //   const preloader = document.querySelector(`.${styles.preloader}`)
        //   preloader?.classList.add('disappear')
        //   setTimeout(() => {
        //     preloader?.remove()
        //   }, 1000)
        // })

        return () => {
            disposed = true;
            ws.close(1000);
            clearInterval(interval);
        };
    }, []);

    return (
        <>
            <Head>
                <title>lechixy's website | flawless</title>
                <meta name="theme-color" content="#00fff8"></meta>
            </Head>
            <ClickSpark
                sparkColor="#ffffff"
                sparkSize={10}
                sparkRadius={15}
                sparkCount={8}
                duration={400}
                scrollContainerRef={pageRef}
            >
                <div ref={pageRef} className={styles.page} style={{
                    "--home-primary": primary,
                    "--home-secondary": secondary,
                    "--home-tertiary": tertiary,
                    "--home-backdrop": backdrop,
                } as CSSProperties}>
                    <Starfield palette={palette} albumColors={albumColors} lyricParticleSource={lyricParticleSource}
                        presenceRef={presenceRef} />
                    {/* Overview */}
                    <section className={`${styles.section} ${styles.overviewSection}`} id="overview">
                        <motion.div
                            layout="position"
                            initial={{ scale: 0 }} animate={{ scale: 1 }}

                            className={styles.overviewContent}>
                            <motion.div className={styles.overviewProfile} layout="position">
                                <div className={styles.overviewImage}>
                                    <img src="https://avatars.githubusercontent.com/u/51778131?v=4" className="rounded-full aspect-square" draggable={false} />
                                    <div className={styles.statusIndicator} role="img"
                                        aria-label={discordStatus === "listening" ? "Listening on Spotify" : `Discord status: ${discordStatusLabel ?? "Offline"}`}
                                        tabIndex={0} {...presenceTooltipAnchor(discordStatusLabel ?? "Offline")}>
                                        <StatusIndicator status={discordStatusLabel ? discordStatus : "offline"} />
                                    </div>
                                </div>
                                <div className={styles.overviewAbout}>
                                    <h2 className="text-4xl text-gray-500">Hi, I'm</h2>
                                    <SplitText
                                        text="Melih"
                                        className="text-6xl font-semibold text-center"
                                        delay={100}
                                        duration={1.25}
                                        ease="power3.out"
                                        splitType="chars"
                                        from={{ opacity: 0, y: 40 }}
                                        to={{ opacity: 1, y: 0 }}
                                        threshold={0.1}
                                        textAlign="left"
                                    />
                                    <div className={styles.developerLabel}>
                                        <FaCode aria-hidden="true" />
                                        <GradientText colors={developerColors} animationSpeed={4}>
                                            <p className="text-3xl font-semibold">Developer</p>
                                        </GradientText>
                                    </div>
                                    <DiscordCustomStatus data={data} />
                                </div>
                            </motion.div>
                            <PresenceOverview data={data} />
                        </motion.div>

                        <nav aria-label="Page sections" className={styles.sectionNav}>
                            {sectionLinks.map(({ id, label }, index) => (
                                <span key={id}>
                                    {index > 0 && <span aria-hidden="true">·</span>}
                                    <a href={`#${id}`}>{label}</a>
                                </span>
                            ))}
                        </nav>
                    </section>
                    {/* Presence */}
                    <section className={`${styles.section} ${styles.presenceSection}`} id="presence" ref={presenceRef}>
                        <DynamicColorContext.Provider value={dynamicColor}>
                            <h1 className="text-4xl font-bold text-white">Presence</h1>
                            <div className={styles.presenceContent}>
                                {data != null ? (
                                    <Presence info={data} enableLyrics onParticleTiming={setLyricParticleSource} />
                                ) : <>
                                    <Spinner text={loadingText} />
                                </>}
                            </div>
                        </DynamicColorContext.Provider>
                    </section>
                    <Projects projects={projects} />
                    <Skills />
                    {/* Contact */}
                    <section className={`${styles.section} ${styles.contactSection}`} id="contact">
                        <div className={styles.contactContent}>
                            <h1 className="text-4xl font-bold text-white">Contact</h1>
                            <a className={`${styles.contactLink} ${styles.scrollReveal}`} href="mailto:lechixy@gmail.com">
                                <FaRegEnvelope aria-hidden="true" />
                                <span>lechixy@gmail.com</span>
                            </a>
                            <a className={`${styles.contactLink} ${styles.scrollReveal}`} href="https://github.com/lechixy" target="_blank" rel="noopener noreferrer">
                                <FaGithub aria-hidden="true" />
                                <span>@lechixy</span>
                            </a>
                        </div>
                        <footer className={styles.siteInfo}>
                            {lastUpdated && (
                                <>
                                    <span>Last updated <time dateTime={lastCommitDate}>{lastUpdated}</time></span>
                                    <span aria-hidden="true">·</span>
                                </>
                            )}
                            <a href="https://github.com/lechixy/lechixynext/commits/main/" target="_blank" rel="noreferrer">
                                GitHub
                            </a>
                        </footer>
                    </section>
                    <PresenceTooltip />
                </div>
            </ClickSpark>
        </>
    )
}

export const getStaticProps: GetStaticProps<HomeProps> = async ({ revalidateReason }) => {
    let projects: Project[] | null = null;
    try {
        projects = await getPinnedProjects();
    } catch (error) {
        // A failed regeneration should leave the last good page in the ISR cache.
        if (revalidateReason !== "build" && process.env.NODE_ENV !== "development") throw error;
        console.warn("Could not load pinned projects:", error);
    }

    return { props: { projects }, revalidate: PROJECTS_REVALIDATE_SECONDS };
};

export default New;
