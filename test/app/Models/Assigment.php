<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Assigment extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = "assignment_id";

    protected $fillable = [
        'department_id',
        'dependent_id',
        'project_id',
        'assignment_date',
    ];
}
