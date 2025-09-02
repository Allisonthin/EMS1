<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class dependent extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = "dependent_id";

    protected $fillable = [
        'department_id',
        'first_name',
        'last_name',
        'assignment',
    ];
}
