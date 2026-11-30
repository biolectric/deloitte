<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreChatMessageRequest;
use App\Models\ChatMessage;
use Illuminate\Http\RedirectResponse;

class ChatMessageController extends Controller
{
    public function store(StoreChatMessageRequest $request): RedirectResponse
    {
        ChatMessage::query()->create($request->validated());

        return back()->with('chat_success', 'Your message has been sent.');
    }
}
