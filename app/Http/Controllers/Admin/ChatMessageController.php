<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ChatMessage;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ChatMessageController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('dashboard/chat', [
            'chatMessages' => ChatMessage::query()
                ->latest()
                ->get(['id', 'name', 'email', 'phone', 'body', 'created_at'])
                ->map(fn (ChatMessage $message) => [
                    'id' => $message->id,
                    'name' => $message->name,
                    'email' => $message->email,
                    'phone' => $message->phone,
                    'body' => $message->body,
                    'created_at' => $message->created_at?->toIso8601String(),
                ]),
        ]);
    }

    public function export(): StreamedResponse
    {
        $filename = 'chat-messages-'.now()->format('Y-m-d-His').'.csv';

        return response()->streamDownload(function (): void {
            $handle = fopen('php://output', 'w');

            fwrite($handle, "\xEF\xBB\xBF");

            fputcsv($handle, [
                'Name',
                'Email',
                'Phone',
                'Message',
                'Submitted at',
            ]);

            foreach (ChatMessage::query()->latest()->cursor() as $message) {
                fputcsv($handle, [
                    $message->name,
                    $message->email,
                    $message->phone,
                    $message->body,
                    optional($message->created_at)?->timezone(config('app.timezone'))->format('Y-m-d H:i:s'),
                ]);
            }

            fclose($handle);
        }, $filename, [
            'Content-Type' => 'text/csv; charset=UTF-8',
        ]);
    }

    public function destroy(ChatMessage $chatMessage): RedirectResponse
    {
        $chatMessage->delete();

        return back()->with('success', 'Chat message deleted.');
    }
}
