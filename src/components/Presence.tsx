import { useEffect, useId, useLayoutEffect, useRef, useState, type FC, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PiQuotesFill } from 'react-icons/pi';
import styles from 'components/Presence.module.scss';
import type { ApiRespond } from 'utils/types';
import { Spotify } from 'components/activity/Spotify';
import { SpotifyLyrics } from 'components/activity/SpotifyLyrics';
import lyricsStyles from 'components/activity/SpotifyLyrics.module.scss';
import { lyricsQuery, type LyricParticleSource } from 'utils/lyrics';
import { GameActivity } from 'components/activity/Game';
import { WatchActivity } from './activity/Watch';
import StatusIndicator, { statusLabels } from 'components/StatusIndicator';

const lyricsPreferenceKey = 'lechixy:presence:lyrics';
const layoutTransition = { type: 'spring', stiffness: 310, damping: 35 } as const;

export const Presence: FC<{
    info: ApiRespond; enableLyrics?: boolean; onParticleTiming?: (source: LyricParticleSource | null) => void;
}> = ({
    info, enableLyrics = false, onParticleTiming,
}) => {
    const [lyricsOpen, setLyricsOpen] = useState<boolean | null>(null);
    const lyricsId = useId();
    const openLyricsToggle = useRef<HTMLButtonElement>(null);
    const closedLyricsToggle = useRef<HTMLButtonElement>(null);
    const restoreLyricsFocus = useRef(false);
    const reduceMotion = useReducedMotion();

    useEffect(() => {
        if (!enableLyrics) return;
        try {
            setLyricsOpen(window.localStorage.getItem(lyricsPreferenceKey) !== 'hidden');
        } catch {
            setLyricsOpen(true);
        }
    }, [enableLyrics]);

    useLayoutEffect(() => {
        if (!restoreLyricsFocus.current) return;
        restoreLyricsFocus.current = false;
        (lyricsOpen ? openLyricsToggle : closedLyricsToggle).current?.focus({ preventScroll: true });
    }, [lyricsOpen]);

    const isListening = info.listening_to_spotify && Boolean(info.spotify)
    const playingActivities = info.activities.filter(x => x.type === 0)
    const isWatching = info.activities.find(x => x.type === 3)
    const status = info.discord_status
    const isOffline = status === 'offline'
    const hasActivity = isListening || playingActivities.length > 0 || Boolean(isWatching)
    const layoutClass = `${styles.presence}${enableLyrics ? ` ${styles.homePresence}` : ''}`;

    if (!hasActivity) {
        const label = statusLabels.get(status);
        return (
            <div className={`${layoutClass} ${styles.noActivity}`}>
                <div className={styles.emptyState} role="status">
                    <div className={styles.emptyIcon} aria-hidden="true">
                        <StatusIndicator status={label ? status : 'offline'} />
                    </div>
                    <div>
                        <span className={styles.emptyLabel}>{label ?? 'Presence'}</span>
                        <p className={styles.emptyTitle}>{isOffline ? 'Currently offline' : 'Quiet for now'}</p>
                        <p className={styles.emptyDescription}>
                            {isOffline ? 'Live activity will appear here when I’m back.' : 'Music, games, and streams will appear here when shared.'}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    const atLeastTwoActivities = info.activities.filter(activity => activity.type !== 4).length >= 2
    const hasSpotifyAndGame = isListening && playingActivities.length > 0
    const games = playingActivities.map(activity => <GameActivity key={activity.id} activity={activity} />);
    const watch = isWatching && <WatchActivity info={info} />;
    const otherActivities = <>
        {(hasSpotifyAndGame || atLeastTwoActivities) && <div className={styles.blank} style={{ height: hasSpotifyAndGame ? 4 : 10 }} />}
        {games}
        {atLeastTwoActivities && <div className={styles.blank} style={{ height: "10px" }} />}
        {watch}
        {atLeastTwoActivities && <div className={styles.blank} style={{ height: "30px" }} />}
    </>;

    if (enableLyrics && isListening) {
        const { spotify } = info;
        const showLyrics = lyricsOpen === true;
        const hasOtherActivities = playingActivities.length > 0 || Boolean(isWatching);
        const query = lyricsQuery(spotify);
        const trackKey = JSON.stringify([spotify.track_id, query]);
        const toggle = (event: MouseEvent<HTMLButtonElement>) => {
            const open = !showLyrics;
            restoreLyricsFocus.current = event.detail === 0;
            setLyricsOpen(open);
            try {
                window.localStorage.setItem(lyricsPreferenceKey, open ? 'shown' : 'hidden');
            } catch {
                // The toggle still works for the current page if storage is unavailable.
            }
        };

        return (
            <motion.div layout={!reduceMotion} transition={{ layout: layoutTransition }}
                className={`${layoutClass}${showLyrics ? ` ${styles.withLyrics}` : ''}`}>
                <motion.div layout={!reduceMotion} transition={{ layout: layoutTransition }} className={styles.musicActivity}>
                    {lyricsOpen === false && (
                        <button type="button" ref={closedLyricsToggle}
                            className={`${lyricsStyles.action} ${lyricsStyles.iconAction} ${styles.reopenLyrics}`}
                            aria-label="Show lyrics" title="Show lyrics" aria-expanded={false} onClick={toggle}>
                            <PiQuotesFill aria-hidden="true" />
                        </button>
                    )}
                    <Spotify info={info} />
                </motion.div>
                <AnimatePresence mode="popLayout">
                    {showLyrics && (
                        <motion.div key="lyrics" className={styles.lyricsActivity}
                            data-match-activities={hasOtherActivities}
                            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.975 }}
                            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 0.76, 0.3, 1] }}>
                            <SpotifyLyrics id={lyricsId} trackKey={trackKey} query={query} playback={spotify.timestamps}
                                albumArt={spotify.album_art_url}
                                toggleRef={openLyricsToggle} onToggle={toggle} onParticleTiming={onParticleTiming} />
                        </motion.div>
                    )}
                </AnimatePresence>
                {hasOtherActivities && <motion.div layout={!reduceMotion} transition={{ layout: layoutTransition }}
                    className={styles.otherActivities}>{games}{watch}</motion.div>}
            </motion.div>
        );
    }

    return (
        <div className={layoutClass}>
            {isListening && <Spotify info={info} />}
            {otherActivities}
        </div>
    )
}

export default Presence;
