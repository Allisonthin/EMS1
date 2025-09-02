<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Models\Employee;
use App\Models\Department;
use App\Models\dependent;
use App\Models\project;
use App\Models\Assigment;
use App\Models\User;

class dashboardController extends Controller
{
   public function index(){
        
        $departmentId = Auth::user()->department_id;
        $departmentName = Department::where('department_id', $departmentId)->value('department_name');
        $totalDependents = dependent::where('department_id', $departmentId)->count();
        $totalProjects = project::where('department_id', $departmentId)->count();
        $totalEmployee = Employee::where('department_id', $departmentId)->count();
        $totalDistinctProject = Employee::where('department_id', $departmentId)->distinct('project')->count('project');
        $totalAssignments = Assigment::where('department_id', $departmentId)->count();
        

        return Inertia::render('dashboard', [
            'department_name' => $departmentName,
            'totalDependents' => $totalDependents,
            'totalProjects' => $totalProjects,
            'totalEmployees' => $totalEmployee,
            'totalDistinctProjects' => $totalDistinctProject,
            'totalAssignments' => $totalAssignments,
        ]);
    }
}
