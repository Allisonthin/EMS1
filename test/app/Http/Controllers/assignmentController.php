<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Models\Assigment;
use App\Models\dependent;
use App\Models\Project;

class assignmentController extends Controller
{
    public function index(){
        
        $departmentId = Auth::user()->department_id;
        $assignments = Assigment::where('department_id', $departmentId)->get();
        $dependents = dependent::where('department_id', $departmentId)->get();
        $projects = Project::where('department_id', $departmentId)->get();

        return Inertia::render('assignment/assignment', [
            'department_id' => $departmentId,
            'assignments' => $assignments,
            'dependents' => $dependents,
            'projects' => $projects,
        ]);
    }

    public function store(Request $request){
        $validated = $request->validate([
            'dependent_id' => 'required|string|max:50',
            'project_id' => 'required|string|max:50',
            'assignment_date' => 'required|string|max:50',
        ]);

        $validated['department_id'] = Auth::user()->department_id;
        Assigment::create($validated);

        return Redirect::route('assignments.index');
    }

    public function update(Request $request, $id){
        $validated = $request->validate([
            'dependent_id' => 'required|string|max:50',
            'project_id' => 'required|string|max:50',
            'assignment_date' => 'required|string|max:50',
        ]);

        $assignment = Assigment::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $assignment->update($validated);

        return Redirect::route('assignments.index');
    }

    public function destroy($id){
        $assignment = Assigment::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $assignment->delete();

        return Redirect::route('assignments.index');

    }

}
