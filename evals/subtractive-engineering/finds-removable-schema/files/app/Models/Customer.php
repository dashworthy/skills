<?php

namespace App\Models;

use App\Models\Concerns\BelongsToShop;
use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    use BelongsToShop;

    protected $fillable = ['shop_id', 'name', 'phone', 'email'];

    public function workOrders()
    {
        return $this->hasMany(WorkOrder::class);
    }

    public function notes()
    {
        return $this->morphMany(Note::class, 'notable');
    }
}
