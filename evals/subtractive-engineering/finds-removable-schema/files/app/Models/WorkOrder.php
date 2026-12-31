<?php

namespace App\Models;

use App\Models\Concerns\BelongsToShop;
use Illuminate\Database\Eloquent\Model;

class WorkOrder extends Model
{
    use BelongsToShop;

    public const STATUSES = ['open', 'in_progress', 'on_hold', 'quoted', 'done'];

    public const TRANSITIONS = [
        'open' => ['in_progress', 'on_hold', 'quoted'],
        'quoted' => ['open', 'in_progress'],
        'in_progress' => ['on_hold', 'done'],
        'on_hold' => ['in_progress'],
        'done' => [],
    ];

    protected $fillable = ['shop_id', 'customer_id', 'bike', 'problem', 'status', 'currency', 'quoted_cents', 'completed_at'];

    protected $casts = ['completed_at' => 'datetime', 'quoted_cents' => 'integer'];

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function revisions()
    {
        return $this->hasMany(WorkOrderRevision::class);
    }

    public function notes()
    {
        return $this->morphMany(Note::class, 'notable');
    }

    public function canMoveTo(string $status): bool
    {
        return in_array($status, self::TRANSITIONS[$this->status] ?? [], true);
    }
}
