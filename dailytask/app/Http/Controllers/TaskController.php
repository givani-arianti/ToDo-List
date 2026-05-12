<?php

namespace App\Http\Controllers;

use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller
{
    public function index()
    {
        return response()->json(
            Task::where('user_id', auth('api')->id())->get()
        );
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'due_date' => 'nullable|date_format:Y-m-d',
            'items' => 'nullable|array',
            'items.*.text' => 'required_with:items|string|max:255',
            'items.*.done' => 'nullable|boolean',
        ]);

        $task = Task::create([
            'user_id' => auth('api')->id(),
            'title' => $request->title,
            'due_date' => $request->due_date,
            'status' => false,
            'items' => $request->items,
        ]);

        return response()->json($task);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'title' => 'sometimes|required|string|max:255',
            'status' => 'sometimes|boolean',
            'due_date' => 'sometimes|nullable|date_format:Y-m-d',
            'items' => 'sometimes|nullable|array',
            'items.*.text' => 'required_with:items|string|max:255',
            'items.*.done' => 'nullable|boolean',
        ]);

        $task = Task::where('user_id', auth('api')->id())
            ->where('id', $id)
            ->firstOrFail();

        if (!$request->hasAny(['title', 'status', 'due_date', 'items'])) {
            return response()->json([
                'message' => 'Minimal kirim salah satu field: title, status, due_date, atau items',
            ], 422);
        }

        $data = [];
        if ($request->has('title')) {
            $data['title'] = $request->title;
        }
        if ($request->has('status')) {
            $data['status'] = $request->boolean('status');
        }
        if ($request->has('due_date')) {
            $data['due_date'] = $request->due_date;
        }
        if ($request->has('items')) {
            $data['items'] = $request->items;
        }

        $task->update($data);

        return response()->json($task);
    }

    public function destroy($id)
    {
        $task = Task::where('user_id', auth('api')->id())
            ->where('id', $id)
            ->firstOrFail();

        $task->delete();

        return response()->json([
            'message' => 'Task dihapus'
        ]);
    }
}