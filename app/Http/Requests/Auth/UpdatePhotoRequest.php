<?php

namespace App\Http\Requests\Auth;

use App\Rules\UploadRules;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePhotoRequest extends FormRequest
{
    /**
     * @return array<string, array<int, mixed>>
     */
    public function rules(): array
    {
        // `mimes` reads the content, so a renamed file is not shown as a picture
        return ['photo' => ['required', 'mimes:jpg,jpeg,png,webp', ...UploadRules::for('avatar')]];
    }
}
