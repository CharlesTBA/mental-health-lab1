export interface ApiResponse {
    success: boolean;
    message?: string;
    data?: any;
}

export interface SupportiveMessage {
    id: string;
    content: string;
    author: string;
}

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    preferences: UserPreferences;
}

export interface UserPreferences {
    language: string;
    notificationsEnabled: boolean;
}

export interface BreathingExercise {
    id: string;
    title: string;
    description: string;
    duration: number; // in seconds
}