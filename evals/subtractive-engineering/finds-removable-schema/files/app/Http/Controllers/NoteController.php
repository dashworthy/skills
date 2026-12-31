<?php

namespace App\Http\Controllers;

use App\Models\WorkOrder;
use Illuminate\Http\Request;

class NoteController extends Controller
{
    public function store(Request $request, WorkOrder $workOrder)
    {
        $workOrder->notes()->create($request->validate(['body' => 'required|string']));

        return back();
    }
}
