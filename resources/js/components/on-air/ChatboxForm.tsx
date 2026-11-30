import { FormEvent } from 'react';
import { useForm, usePage } from '@inertiajs/react';

export function ChatboxForm() {
    const { flash } = usePage().props as {
        flash?: { chat_success?: string | null };
    };
    const form = useForm({
        name: '',
        email: '',
        phone: '',
        body: '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        form.post('/chat', {
            preserveScroll: true,
            onSuccess: () => form.reset(),
        });
    }

    return (
        <div className="space-y-4">
            {flash?.chat_success ? (
                <p className="border border-[var(--onair-green)]/40 bg-[var(--onair-green)]/10 px-4 py-3 text-[var(--onair-green)]">
                    {flash.chat_success}
                </p>
            ) : null}

            <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/55">
                        Name *
                    </span>
                    <input
                        value={form.data.name}
                        required
                        onChange={(event) => form.setData('name', event.target.value)}
                        placeholder="Your full name"
                        className="h-12 w-full border border-white/15 bg-black/30 px-4 text-white outline-none placeholder:text-white/35 focus:border-[var(--onair-green)]"
                    />
                    {form.errors.name ? (
                        <span className="mt-1 block text-sm text-red-300">{form.errors.name}</span>
                    ) : null}
                </label>

                <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/55">
                        Mobile number *
                    </span>
                    <input
                        type="tel"
                        value={form.data.phone}
                        required
                        onChange={(event) => form.setData('phone', event.target.value)}
                        placeholder="Your mobile number"
                        className="h-12 w-full border border-white/15 bg-black/30 px-4 text-white outline-none placeholder:text-white/35 focus:border-[var(--onair-green)]"
                    />
                    {form.errors.phone ? (
                        <span className="mt-1 block text-sm text-red-300">{form.errors.phone}</span>
                    ) : null}
                </label>

                <label className="block sm:col-span-2">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/55">
                        Email *
                    </span>
                    <input
                        type="email"
                        value={form.data.email}
                        required
                        onChange={(event) => form.setData('email', event.target.value)}
                        placeholder="your.name@deloitte.com"
                        className="h-12 w-full border border-white/15 bg-black/30 px-4 text-white outline-none placeholder:text-white/35 focus:border-[var(--onair-green)]"
                    />
                    {form.errors.email ? (
                        <span className="mt-1 block text-sm text-red-300">{form.errors.email}</span>
                    ) : null}
                </label>

                <label className="block sm:col-span-2">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-white/55">
                        Message *
                    </span>
                    <textarea
                        value={form.data.body}
                        required
                        onChange={(event) => form.setData('body', event.target.value)}
                        rows={5}
                        placeholder="Request a song, send a message or guess what the Sound of T&L could be."
                        className="w-full border border-white/15 bg-black/30 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[var(--onair-green)]"
                    />
                    {form.errors.body ? (
                        <span className="mt-1 block text-sm text-red-300">{form.errors.body}</span>
                    ) : null}
                </label>

                <div className="sm:col-span-2">
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="inline-flex h-12 items-center justify-center border border-[var(--onair-green)] px-8 text-base font-medium text-[var(--onair-green)] transition hover:bg-[var(--onair-green)] hover:text-[var(--onair-ink)] disabled:opacity-60"
                    >
                        {form.processing ? 'Sending…' : 'Send message'}
                    </button>
                </div>
            </form>
        </div>
    );
}
