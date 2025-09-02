<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
// use Illuminate\Notifications\Notifiable;

class project extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = "project_id";

    protected $fillable = [
        'department_id',
        'project_name',
        'employee_id',
    ];

}
