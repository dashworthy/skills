<?php

namespace App\Models\Concerns;

use App\Models\Shop;
use Illuminate\Database\Eloquent\Builder;

trait BelongsToShop
{
    public static function bootBelongsToShop(): void
    {
        static::addGlobalScope('shop', function (Builder $query) {
            $query->where($query->getModel()->getTable().'.shop_id', app('currentShop')->id);
        });

        static::creating(function ($model) {
            $model->shop_id ??= app('currentShop')->id;
        });
    }

    public function shop()
    {
        return $this->belongsTo(Shop::class);
    }
}
