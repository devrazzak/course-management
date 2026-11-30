<?php

return [

    'admin' => [
        'email' => env('ADMIN_EMAIL'),
        'password' => env('ADMIN_PASSWORD'),
    ],

    'pagination' => [
        'per_page' => 15,
    ],

    'dashboard' => [
        'list_size' => 5,
        'recent_submissions' => 6,
    ],

    // Sizes are in kilobytes, the unit of Laravel's `max` file rule
    'uploads' => [
        'lecture' => [
            'extensions' => ['pdf', 'ppt', 'pptx', 'doc', 'docx'],
            'max_kb' => 20 * 1024,
        ],
        'assignment' => [
            'extensions' => ['pdf', 'doc', 'docx'],
            'max_kb' => 10 * 1024,
        ],
        'submission' => [
            'extensions' => ['pdf', 'doc', 'docx', 'zip'],
            'max_kb' => 10 * 1024,
        ],
        'avatar' => [
            'extensions' => ['jpg', 'jpeg', 'png', 'webp'],
            'max_kb' => 2 * 1024,
        ],
        'student_csv' => [
            'extensions' => ['csv', 'txt'],
            'max_kb' => 2 * 1024,
        ],
    ],

];
