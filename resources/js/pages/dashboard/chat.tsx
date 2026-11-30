import { Head, router, usePage } from '@inertiajs/react';
import { dashboard } from '@/routes';

type ChatMessage = {
    id: number;
    name: string;
    email: string;
    phone: string;
    body: string;
    created_at: string | null;
};

type Props = {
    chatMessages: ChatMessage[];
};

export default function DashboardChat({ chatMessages }: Props) {
    const { flash } = usePage().props as { flash?: { success?: string | null } };

    return (
        <>
            <Head title="Chatbox" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {flash?.success ? (
                    <p className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-700 dark:text-green-300">
                        {flash.success}
                    </p>
                ) : null}

                <div className="rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3">
                        <div>
                            <h1 className="font-medium">Chatbox ({chatMessages.length})</h1>
                            <p className="text-sm text-muted-foreground">
                                Messages from the T&L Tune In Chatbox on the public site.
                            </p>
                        </div>
                        <a
                            href="/dashboard/chat/export"
                            className="shrink-0 rounded-md border border-border px-3 py-2 text-sm font-medium transition hover:bg-muted/50"
                        >
                            Download CSV
                        </a>
                    </div>
                    <ul className="divide-y divide-border px-4">
                        {chatMessages.map((message) => (
                            <li
                                key={message.id}
                                className="flex items-start justify-between gap-4 py-4"
                            >
                                <div className="min-w-0">
                                    <p className="font-medium">{message.name}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {[message.email, message.phone]
                                            .filter(Boolean)
                                            .join(' · ')}
                                        {message.created_at
                                            ? ` · ${new Date(message.created_at).toLocaleString('en-GB')}`
                                            : ''}
                                    </p>
                                    <p className="mt-2 whitespace-pre-wrap text-sm">{message.body}</p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() =>
                                        router.delete(`/dashboard/chat/${message.id}`, {
                                            preserveScroll: true,
                                        })
                                    }
                                    className="shrink-0 text-sm text-red-600 hover:underline dark:text-red-300"
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                        {chatMessages.length === 0 ? (
                            <li className="py-8 text-sm text-muted-foreground">
                                No chat messages yet.
                            </li>
                        ) : null}
                    </ul>
                </div>
            </div>
        </>
    );
}

DashboardChat.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Chatbox', href: '/dashboard/chat' },
    ],
};
