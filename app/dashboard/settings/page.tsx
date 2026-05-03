import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400">Manage your profile and preferences</p>
      </div>
      <div className="text-center py-20 text-gray-400">
        <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p className="text-lg font-medium mb-2">Settings coming soon</p>
        <p className="text-sm">Profile editing and email configuration will be available here.</p>
      </div>
    </div>
  );
}
