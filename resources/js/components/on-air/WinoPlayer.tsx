const VIMEO_EMBED_SRC = 'https://player.vimeo.com/video/1251303724?h=aac3eb6114';

export function WinoPlayer() {
    return (
        <div className="relative w-full overflow-hidden border border-white/10 bg-black/40 pt-[56.25%]">
            <iframe
                src={VIMEO_EMBED_SRC}
                title="T&L Tune In — the complete show"
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
            />
        </div>
    );
}
