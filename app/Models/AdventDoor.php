<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;

/**
 * @property int $id
 * @property int $day
 * @property string $title
 * @property string $body
 * @property string|null $cover_path
 * @property string|null $media_path
 * @property string|null $media_type
 * @property Carbon $unlock_date
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Fillable(['day', 'title', 'body', 'cover_path', 'media_path', 'media_type', 'unlock_date'])]
class AdventDoor extends Model
{
    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'unlock_date' => 'date',
            'day' => 'integer',
        ];
    }

    public function isUnlocked(?Carbon $now = null): bool
    {
        // Day 1 opens with the event; later doors unlock one per day.
        if ($this->day === 1) {
            return true;
        }

        $now ??= now();

        return $this->unlock_date->copy()->startOfDay()->lte($now->copy()->startOfDay());
    }

    public function coverUrl(): ?string
    {
        if (! $this->cover_path) {
            return null;
        }

        return Storage::disk('public')->url($this->cover_path);
    }

    public function mediaUrl(): ?string
    {
        if (! $this->media_path) {
            return null;
        }

        return Storage::disk('public')->url($this->media_path);
    }

    /**
     * Prefer the stored type, but fall back to the file extension so a video
     * mis-tagged as "image" still renders in a <video> player.
     */
    public function resolvedMediaType(): ?string
    {
        if ($this->media_type === 'video' || $this->media_type === 'image') {
            if ($this->media_type === 'image' && $this->media_path) {
                $extension = strtolower(pathinfo($this->media_path, PATHINFO_EXTENSION));

                if (in_array($extension, ['mp4', 'webm', 'mov', 'm4v', 'ogg'], true)) {
                    return 'video';
                }
            }

            return $this->media_type;
        }

        if (! $this->media_path) {
            return null;
        }

        $extension = strtolower(pathinfo($this->media_path, PATHINFO_EXTENSION));

        return in_array($extension, ['mp4', 'webm', 'mov', 'm4v', 'ogg'], true)
            ? 'video'
            : 'image';
    }
}
