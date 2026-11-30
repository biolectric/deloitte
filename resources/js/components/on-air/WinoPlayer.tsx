const WINO_EMBED_SRC =
    'https://vimeo.com/event/6374266/embed/37bd2c95d9/interaction';

export function WinoPlayer() {
    return (
        <div className="relative w-full overflow-hidden border border-white/10 bg-black/40 pt-[56.25%]">
            <iframe
                src={WINO_EMBED_SRC}
                title="T&L Tune In live stream"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
            />
        </div>
    );
}
