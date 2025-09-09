<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use App\Models\User;

class UserSettingsController extends Controller
{
    /**
     * Update user profile information
     */
    public function updateProfile(Request $request)
    {
        $user = Auth::user();
        
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email,' . $user->id,
            'telephone' => 'nullable|string|max:20',
            'poste' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user->update([
                'name' => $request->name,
                'email' => $request->email,
                'telephone' => $request->telephone,
                'poste' => $request->poste,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Profile updated successfully',
                'user' => $user->fresh()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update profile',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update company information
     */
    public function updateCompany(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nom' => 'required|string|max:255',
            'siret' => 'nullable|string|max:14',
            'adresse' => 'nullable|string|max:500',
            'ville' => 'nullable|string|max:255',
            'codePostal' => 'nullable|string|max:10',
            'pays' => 'nullable|string|max:255',
            'telephone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'siteWeb' => 'nullable|url|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            // Store company settings in user's settings column or create a separate table
            // For now, we'll store it in the user's settings
            $user = Auth::user();
            $settings = $user->settings ?? [];
            $settings['company'] = $request->all();
            
            $user->update(['settings' => $settings]);

            return response()->json([
                'success' => true,
                'message' => 'Company information updated successfully',
                'company' => $request->all()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update company information',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update notification settings
     */
    public function updateNotifications(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'boolean',
            'push' => 'boolean',
            'sms' => 'boolean',
            'marketing' => 'boolean',
            'security' => 'boolean',
            'updates' => 'boolean',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = Auth::user();
            $settings = $user->settings ?? [];
            $settings['notifications'] = $request->all();
            
            $user->update(['settings' => $settings]);

            return response()->json([
                'success' => true,
                'message' => 'Notification settings updated successfully',
                'notifications' => $request->all()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update notification settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update security settings
     */
    public function updateSecurity(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'twoFactor' => 'boolean',
            'sessionTimeout' => 'required|string|in:15,30,60,120',
            'passwordExpiry' => 'required|string|in:30,60,90,never',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = Auth::user();
            $settings = $user->settings ?? [];
            $settings['security'] = $request->all();
            
            $user->update(['settings' => $settings]);

            return response()->json([
                'success' => true,
                'message' => 'Security settings updated successfully',
                'security' => $request->all()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update security settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update system settings
     */
    public function updateSystem(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'langue' => 'required|string|in:fr,en,es,de',
            'timezone' => 'required|string|max:255',
            'dateFormat' => 'required|string|in:DD/MM/YYYY,MM/DD/YYYY,YYYY-MM-DD',
            'timeFormat' => 'required|string|in:24h,12h',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = Auth::user();
            $settings = $user->settings ?? [];
            $settings['system'] = $request->all();
            
            $user->update(['settings' => $settings]);

            return response()->json([
                'success' => true,
                'message' => 'System settings updated successfully',
                'system' => $request->all()
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update system settings',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get user settings
     */
    public function getSettings()
    {
        $user = Auth::user();
        $settings = $user->settings ?? [];
        
        Log::info('User settings requested', [
            'user_id' => $user->id,
            'settings' => $settings
        ]);
        
        return response()->json([
            'success' => true,
            'settings' => $settings
        ]);
    }

    /**
     * Change password
     */
    public function changePassword(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'current_password' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed',
            'new_password_confirmation' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        $user = Auth::user();

        // Check current password
        if (!Hash::check($request->current_password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Current password is incorrect'
            ], 400);
        }

        try {
            $user->update([
                'password' => Hash::make($request->new_password)
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Password changed successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to change password',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
