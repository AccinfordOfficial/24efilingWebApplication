import { format } from "date-fns";
import { 
  Check, 
  Trash2, 
  Bell, 
  CheckCheck, 
  Info, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNotifications, Notification } from "@/hooks/useNotifications";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

const Notifications = () => {
  const { data: notifications, isLoading, markAsRead, markAllAsRead, deleteNotification } = useNotifications();

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success': return <CheckCircle2 className="text-emerald-500" size={20} />;
      case 'warning': return <AlertTriangle className="text-amber-500" size={20} />;
      case 'error': return <XCircle className="text-red-500" size={20} />;
      default: return <Info className="text-blue-500" size={20} />;
    }
  };

  const getTypeStyles = (type: Notification['type'], read: boolean) => {
    const base = read ? "bg-white" : "bg-blue-50/40";
    switch (type) {
      case 'success': return `${base} border-l-4 border-l-emerald-500`;
      case 'warning': return `${base} border-l-4 border-l-amber-500`;
      case 'error': return `${base} border-l-4 border-l-red-500`;
      default: return `${base} border-l-4 border-l-blue-500`;
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 p-6">
        <Skeleton className="h-12 w-[300px] mb-8" />
        <div className="space-y-3">
           {[1, 2, 3, 4].map(i => (
             <Skeleton key={i} className="h-24 w-full rounded-xl" />
           ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in font-sans max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 flex items-center gap-3">
            <Bell className="fill-blue-600 text-blue-600" /> Notifications
          </h2>
          <p className="text-gray-500 mt-1">Stay updated with the latest system activities and alerts.</p>
        </div>
        <div className="flex gap-2">
           {notifications && notifications.some(n => !n.read) && (
             <Button 
               variant="outline" 
               size="sm"
               onClick={() => markAllAsRead.mutate()}
               disabled={markAllAsRead.isPending}
               className="flex items-center gap-2 shadow-sm border-gray-300 text-gray-600 hover:text-blue-600"
             >
               <CheckCheck size={16} /> Mark all read
             </Button>
           )}
        </div>
      </div>

      <div className="grid gap-4">
        {notifications?.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="text-gray-300" size={32} />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No notifications</h3>
            <p className="text-gray-500 max-w-sm mx-auto mt-1">You're all caught up! New notifications will appear here automatically.</p>
          </div>
        ) : (
          notifications?.map((notification) => (
            <Card 
              key={notification.id} 
              className={`p-5 transition-all hover:shadow-md border border-gray-100 ${getTypeStyles(notification.type, notification.read)}`}
            >
              <div className="flex gap-4">
                <div className="mt-1 flex-shrink-0">
                  {getIcon(notification.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <h4 className={`text-base font-semibold ${notification.read ? 'text-gray-700' : 'text-gray-900'}`}>
                      {notification.title}
                      {!notification.read && (
                        <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-700 text-[10px] px-1.5 py-0 h-5">NEW</Badge>
                      )}
                    </h4>
                    <span className="text-xs text-gray-400 flex items-center gap-1 flex-shrink-0">
                      <Clock size={12} />
                      {format(new Date(notification.created_at), "MMM d, yyyy 'at' h:mm a")}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mt-1 text-sm leading-relaxed">
                    {notification.message}
                  </p>

                  <div className="flex items-center gap-3 mt-3 pt-2 border-t border-gray-100/50">
                    {notification.link && (
                      <Link 
                        to={notification.link}
                        className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline flex items-center gap-1"
                      >
                         View Details
                      </Link>
                    )}
                    
                    <div className="flex-1"></div>

                    {!notification.read && (
                      <Button
                        variant="ghost" 
                        size="sm"
                        onClick={() => markAsRead.mutate(notification.id)}
                        className="h-7 px-2 text-gray-500 hover:text-blue-600"
                        title="Mark as read"
                      >
                        <Check size={14} className="mr-1" /> Mark read
                      </Button>
                    )}
                    
                    <Button
                      variant="ghost" 
                      size="sm"
                      onClick={() => deleteNotification.mutate(notification.id)}
                      className="h-7 px-2 text-gray-400 hover:text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
