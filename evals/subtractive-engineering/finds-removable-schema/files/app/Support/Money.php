<?php

namespace App\Support;

class Money
{
    public static function format(int $cents, string $currency): string
    {
        $amount = number_format($cents / 100, 2);

        return match ($currency) {
            'USD' => '$'.$amount,
            'EUR' => str_replace(['.', ','], [',', '.'], $amount).' €',
            'GBP' => '£'.$amount,
            default => $amount.' '.$currency,
        };
    }
}
