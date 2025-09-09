<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\DB;
use PHPOpenSourceSaver\JWTAuth\Facades\JWTAuth;

class TestUserCreation extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'test:user-creation {--name= : Name for the test user} {--email= : Email for the test user} {--password= : Password for the test user} {--update : Update existing user instead of creating new one} {--user-id= : ID of user to update}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Test user creation to identify any issues';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Testing user creation...');
        
        try {
            // Check database connection
            $this->info('Checking database connection...');
            DB::connection()->getPdo();
            $this->info('✓ Database connection OK');
            
            // Check table structure
            $this->info('Checking users table structure...');
            $columns = DB::select('DESCRIBE users');
            $this->info('Users table columns:');
            foreach ($columns as $column) {
                $this->line("  - {$column->Field}: {$column->Type}");
            }
            
            // Check if we're updating or creating
            $isUpdate = $this->option('update');
            
            if ($isUpdate) {
                // Update existing user
                $userId = $this->option('user-id') ?: $this->ask('Enter the ID of the user to update');
                $user = User::find($userId);
                
                if (!$user) {
                    $this->error("User with ID {$userId} not found!");
                    return;
                }
                
                $this->info("Updating existing user: {$user->name} (ID: {$user->id})");
                
                // Get user input for updates
                $name = $this->option('name') ?: $this->ask('Enter new name', $user->name);
                $email = $this->option('email') ?: $this->ask('Enter new email', $user->email);
                $password = $this->option('password') ?: $this->secret('Enter new password (or press Enter to keep current)');
                
                // Update user data
                $user->name = $name;
                $user->email = $email;
                if (!empty($password)) {
                    $user->password = Hash::make($password);
                    $this->info('Password updated');
                }
                
                $user->save();
                $this->info("✓ User updated successfully!");
                $this->info("New details - Name: {$user->name}, Email: {$user->email}");
                
            } else {
                // Create new user
                $this->info('Creating new test user...');
                
                // Get user input or use defaults
                $name = $this->option('name') ?: $this->ask('Enter name for test user', 'Test User');
                $email = $this->option('email') ?: $this->ask('Enter email for test user', 'test' . time() . '@test.com');
                $password = $this->option('password') ?: $this->secret('Enter password for test user (or press Enter for default)');
                
                // Use default password if none provided
                if (empty($password)) {
                    $password = 'password123';
                    $this->info('Using default password: password123');
                }
                
                $user = new User();
                $user->name = $name;
                $user->email = $email;
                $user->password = Hash::make($password);
                
                $this->info('User object created, attempting to save...');
                $user->save();
                
                $this->info("✓ User created successfully with ID: {$user->id}");
            }
            
            // Test JWT token generation
            $this->info('Testing JWT token generation...');
            try {
                $token = JWTAuth::login($user);
                $this->info("✓ JWT token generated successfully: " . substr($token, 0, 20) . "...");
                
                // Test token validation
                $this->info('Testing token validation...');
                $payload = JWTAuth::getPayload($token);
                $this->info("✓ Token payload valid, user ID: " . $payload->get('sub'));
                
            } catch (\Exception $e) {
                $this->error('JWT Error: ' . $e->getMessage());
            }
            
            // Clean up only if we created a new user
            if (!$isUpdate) {
                $user->delete();
                $this->info('✓ Test user deleted');
            } else {
                $this->info('✓ User updated and kept in database');
            }
            
        } catch (\Exception $e) {
            $this->error('Error occurred: ' . $e->getMessage());
            $this->error('Stack trace: ' . $e->getTraceAsString());
        }
    }
}
