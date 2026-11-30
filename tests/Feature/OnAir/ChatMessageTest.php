<?php

use App\Models\ChatMessage;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('guests can send a chatbox message after unlocking', function () {
    unlockOnAir()
        ->post(route('chat.store'), [
            'name' => 'Sam Sender',
            'email' => 'sam@deloitte.com',
            'phone' => '+32 470 00 00 00',
            'body' => 'Please play Bohemian Rhapsody',
        ])
        ->assertRedirect()
        ->assertSessionHas('chat_success');

    $this->assertDatabaseHas('chat_messages', [
        'name' => 'Sam Sender',
        'email' => 'sam@deloitte.com',
        'phone' => '+32 470 00 00 00',
        'body' => 'Please play Bohemian Rhapsody',
    ]);
});

test('chatbox requires name email phone and message', function () {
    unlockOnAir()
        ->from('/')
        ->post(route('chat.store'), [])
        ->assertRedirect('/')
        ->assertSessionHasErrors(['name', 'email', 'phone', 'body']);
});

test('admins can view chatbox messages', function () {
    $this->withoutVite();

    $admin = User::factory()->admin()->create();
    ChatMessage::factory()->create([
        'name' => 'Alex',
        'body' => 'Hello from the chatbox',
    ]);

    $this->actingAs($admin)
        ->get(route('dashboard.chat'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('dashboard/chat')
            ->has('chatMessages', 1)
        );
});
