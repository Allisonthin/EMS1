<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Models\dependent;

class dependentController extends Controller
{
    public function index(){
        
        $departmentId = Auth::user()->department_id;
        $dependents = dependent::where('department_id', $departmentId)->get();

        return Inertia::render('dependent/dependent', [
            'department_id' => $departmentId,
            'dependents' => $dependents,
        ]);
    }

    public function store(Request $request){
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'last_name' => 'required|string|max:50',
            'assignment' => 'required|string|max:50',
        ]);

        $validated['department_id'] = Auth::user()->department_id;
        dependent::create($validated);

        return Redirect::route('dependents.index');
    }

    public function update(Request $request, $id){
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'last_name' => 'required|string|max:50',
            'assignment' => 'required|string|max:50',
        ]);

        $employee = dependent::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $employee->update($validated);

        return Redirect::route('dependents.index');
    }

    public function destroy($id){
        $employee = dependent::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $employee->delete();

        return Redirect::route('dependents.index');

    }
}
