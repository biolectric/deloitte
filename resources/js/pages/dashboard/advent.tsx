import { FormEvent, useEffect, useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';

type AdventDoor = {
    id: number;
    day: number;
    title: string;
    body: string;
    cover_url: string | null;
    media_type: 'image' | 'video' | null;
    media_url: string | null;
    unlock_date: string;
};

type Props = {
    adventDoors: AdventDoor[];
};

export default function DashboardAdvent({ adventDoors }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string | null } };

    return (
        <>
            <Head title="Countdown calendar" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {flash?.success ? (
                    <p className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-700 dark:text-green-300">
                        {flash.success}
                    </p>
                ) : null}

                <div>
                    <h1 className="font-medium">Countdown calendar</h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        For each day: upload a door cover image, plus an optional surprise
                        (image or video) shown when the door is opened.
                    </p>
                </div>

                <div className="space-y-4">
                    {adventDoors.map((door) => (
                        <AdventEditor key={door.id} door={door} />
                    ))}
                </div>
            </div>
        </>
    );
}

function formatUnlockDate(value: string): string {
    const date = new Date(value.includes('T') ? value : `${value}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
        return value;
    }

    return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}

function AdventEditor({ door }: { door: AdventDoor }) {
    const { errors } = usePage().props as {
        errors?: Partial<Record<'title' | 'body' | 'cover' | 'media', string>>;
    };
    const [title, setTitle] = useState(door.title);
    const [body, setBody] = useState(door.body);
    const [cover, setCover] = useState<File | null>(null);
    const [media, setMedia] = useState<File | null>(null);
    const [removeCover, setRemoveCover] = useState(false);
    const [removeMedia, setRemoveMedia] = useState(false);
    const [coverKey, setCoverKey] = useState(0);
    const [mediaKey, setMediaKey] = useState(0);
    const [saving, setSaving] = useState(false);
    const [activeErrors, setActiveErrors] = useState<Partial<
        Record<'title' | 'body' | 'cover' | 'media', string>
    >>({});

    useEffect(() => {
        setTitle(door.title);
        setBody(door.body);
        setCover(null);
        setMedia(null);
        setRemoveCover(false);
        setRemoveMedia(false);
        setCoverKey((key) => key + 1);
        setMediaKey((key) => key + 1);
        setActiveErrors({});
    }, [door.title, door.body, door.cover_url, door.media_url, door.media_type]);

    function save(event: FormEvent) {
        event.preventDefault();
        setSaving(true);
        setActiveErrors({});

        const payload: Record<string, unknown> = {
            title,
            body,
            remove_cover: removeCover,
            remove_media: removeMedia,
            _method: 'put',
        };

        if (cover) {
            payload.cover = cover;
        }

        if (media) {
            payload.media = media;
        }

        router.post(`/dashboard/advent/${door.id}`, payload, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setCover(null);
                setMedia(null);
                setRemoveCover(false);
                setRemoveMedia(false);
                setCoverKey((key) => key + 1);
                setMediaKey((key) => key + 1);
                setActiveErrors({});
            },
            onError: (formErrors) => {
                setActiveErrors(formErrors);
            },
            onFinish: () => {
                setSaving(false);
            },
        });
    }

    const fieldErrors = { ...errors, ...activeErrors };

    const showCurrentCover = door.cover_url && !removeCover;
    const showCurrentMedia = door.media_url && !removeMedia;

    return (
        <form
            onSubmit={save}
            className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border"
        >
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Day {door.day} · opens {formatUnlockDate(door.unlock_date)}
            </p>
            <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="mt-3 h-11 w-full rounded-md border border-input bg-transparent px-3"
            />
            {fieldErrors.title ? (
                <p className="mt-1 text-sm text-red-600 dark:text-red-300">{fieldErrors.title}</p>
            ) : null}
            <textarea
                value={body}
                onChange={(event) => setBody(event.target.value)}
                rows={3}
                className="mt-3 w-full rounded-md border border-input bg-transparent px-3 py-2"
            />
            {fieldErrors.body ? (
                <p className="mt-1 text-sm text-red-600 dark:text-red-300">{fieldErrors.body}</p>
            ) : null}

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
                <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Door cover (image)
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Front of the door on the calendar grid.
                    </p>

                    {showCurrentCover ? (
                        <div className="overflow-hidden rounded-md border border-input bg-muted/30">
                            <img
                                src={door.cover_url!}
                                alt={`Day ${door.day} cover`}
                                className="max-h-48 w-full object-contain"
                            />
                            <button
                                type="button"
                                onClick={() => setRemoveCover(true)}
                                className="w-full border-t border-input px-3 py-2 text-left text-sm text-red-600 hover:bg-muted dark:text-red-300"
                            >
                                Remove cover
                            </button>
                        </div>
                    ) : null}

                    {removeCover && door.cover_url ? (
                        <p className="text-sm text-muted-foreground">Cover will be removed on save.</p>
                    ) : null}

                    <input
                        key={coverKey}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={(event) => {
                            setCover(event.target.files?.[0] ?? null);
                            setRemoveCover(false);
                        }}
                        className="w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-primary-foreground"
                    />
                    {fieldErrors.cover ? (
                        <p className="text-sm text-red-600 dark:text-red-300">{fieldErrors.cover}</p>
                    ) : null}
                </div>

                <div className="space-y-3">
                    <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Surprise inside (image or video)
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Shown when someone opens the door. Max 500 MB.
                    </p>

                    {showCurrentMedia ? (
                        <div className="overflow-hidden rounded-md border border-input bg-muted/30">
                            {door.media_type === 'video' ? (
                                <video
                                    className="aspect-video max-h-48 w-full object-contain"
                                    controls
                                    playsInline
                                    src={door.media_url!}
                                />
                            ) : (
                                <img
                                    src={door.media_url!}
                                    alt={`Day ${door.day} surprise`}
                                    className="max-h-48 w-full object-contain"
                                />
                            )}
                            <button
                                type="button"
                                onClick={() => setRemoveMedia(true)}
                                className="w-full border-t border-input px-3 py-2 text-left text-sm text-red-600 hover:bg-muted dark:text-red-300"
                            >
                                Remove surprise
                            </button>
                        </div>
                    ) : null}

                    {removeMedia && door.media_url ? (
                        <p className="text-sm text-muted-foreground">
                            Surprise will be removed on save.
                        </p>
                    ) : null}

                    <input
                        key={mediaKey}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
                        onChange={(event) => {
                            setMedia(event.target.files?.[0] ?? null);
                            setRemoveMedia(false);
                        }}
                        className="w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-primary-foreground"
                    />
                    {media ? (
                        <p className="text-sm text-muted-foreground">
                            Selected: {media.name} ({(media.size / (1024 * 1024)).toFixed(1)} MB)
                        </p>
                    ) : null}
                    {fieldErrors.media ? (
                        <p className="text-sm text-red-600 dark:text-red-300">{fieldErrors.media}</p>
                    ) : null}
                </div>
            </div>

            <button
                type="submit"
                disabled={saving}
                className="mt-4 inline-flex h-10 items-center rounded-md border border-input px-4 text-sm hover:bg-muted disabled:opacity-60"
            >
                {saving ? 'Saving…' : 'Save'}
            </button>
        </form>
    );
}

DashboardAdvent.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Countdown calendar', href: '/dashboard/advent' },
    ],
};
