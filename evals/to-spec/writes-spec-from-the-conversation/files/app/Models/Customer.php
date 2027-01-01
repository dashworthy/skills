<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Customer extends Model
{
    protected $fillable = ['name', 'phone', 'email'];

    public function workOrders()
    {
        return $this->hasMany(WorkOrder::class);
    }
}
