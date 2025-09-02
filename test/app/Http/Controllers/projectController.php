<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Models\Project;
use App\Models\Employee;


class projectController extends Controller
{
    public function index(){
        
        $departmentId = Auth::user()->department_id;
        $projects = Project::where('department_id', $departmentId)->get();
        $employees = Employee::where('department_id', $departmentId)->get();

        return Inertia::render('project/project', [
            'department_id' => $departmentId,
            'projects' => $projects,
            'employees' => $employees,
        ]);
    }

    public function store(Request $request){
        $validated = $request->validate([
            'project_name' => 'required|string|max:50',
            'employee_id' => 'required|string|max:50',
        ]);

        $validated['department_id'] = Auth::user()->department_id;
        Project::create($validated);

        return Redirect::route('projects.index');
    }


    public function update(Request $request, $id){
        $validated = $request->validate([
            'project_name' => 'required|string|max:50',
            'employee_id' => 'required|string|max:50',
        ]);

        $project = Project::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $project->update($validated);

        return Redirect::route('projects.index');
    }


    public function destroy($id){
        $project = Project::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $project->delete();

        return Redirect::route('projects.index');

    }
}
