<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use App\Models\Employee;

class employeeController extends Controller
{
    public function index(){
        
        $departmentId = Auth::user()->department_id;
        $employees = Employee::where('department_id', $departmentId)->get();

        return Inertia::render('employee/employee', [
            'department_id' => $departmentId,
            'employees' => $employees,
        ]);
    }

    public function store(Request $request){
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'last_name' => 'required|string|max:50',
            'project' => 'required|string|max:50',
        ]);

        $validated['department_id'] = Auth::user()->department_id;
        Employee::create($validated);

        return Redirect::route('employees.index');
    }

    public function update(Request $request, $id){
        $validated = $request->validate([
            'first_name' => 'required|string|max:50',
            'last_name' => 'required|string|max:50',
            'project' => 'required|string|max:50',
        ]);

        $employee = Employee::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $employee->update($validated);

        return Redirect::route('employees.index');
    }

    public function destroy($id){
        $employee = Employee::where('department_id', Auth::user()->department_id)->findOrFail($id);
        $employee->delete();

        return Redirect::route('employees.index');

    }
}
