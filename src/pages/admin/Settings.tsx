import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

import { requestNotificationPermission, showWebNotification } from "@/lib/notifications";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const Settings = () => {
  const [browserNotificationsEnabled, setBrowserNotificationsEnabled] = useState(false);

  useEffect(() => {
    if ("Notification" in window) {
      setBrowserNotificationsEnabled(Notification.permission === "granted");
    }
  }, []);

  const handleToggleBrowserNotifications = async (checked: boolean) => {
    if (checked) {
      const granted = await requestNotificationPermission();
      setBrowserNotificationsEnabled(granted);
      if (granted) {
        toast.success("Browser notifications enabled!");
        showWebNotification("Notifications Enabled", {
          body: "You will now receive alerts for new leads even when the tab is not in focus."
        });
      } else {
        toast.error("Permission denied for browser notifications.");
      }
    } else {
      // Browsers don't allow revoking permission programmatically, 
      // but we can just update our UI state.
      setBrowserNotificationsEnabled(false);
      toast.info("Browser notifications disabled in UI. You can revoke permission in browser settings.");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Platform Settings</h2>
        <Button>Save Changes</Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>General Information</CardTitle>
            <CardDescription>Update your company details and platform basics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Platform Name</Label>
                <Input defaultValue="24eFiling" />
              </div>
              <div className="space-y-2">
                <Label>Support Email</Label>
                <Input defaultValue="support@24efiling.com" />
              </div>
            </div>
            <div className="space-y-2">
               <Label>Contact Phone</Label>
               <Input defaultValue="+91 81870 44222" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
            <CardDescription>Configure how you receive alerts.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Browser Notifications</Label>
                <p className="text-sm text-gray-500">Get popups for new leads even when the tab is minimized.</p>
              </div>
              <Switch 
                checked={browserNotificationsEnabled} 
                onCheckedChange={handleToggleBrowserNotifications}
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">Email Alerts</Label>
                <p className="text-sm text-gray-500">Receive emails for new leads.</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label className="text-base">SMS Notifications</Label>
                <p className="text-sm text-gray-500">Receive SMS for urgent applications.</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
