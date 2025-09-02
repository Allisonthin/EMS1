<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Department extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = "department_id";

    protected $fillable = [
        'department_name',
        'address',
    ];
}
