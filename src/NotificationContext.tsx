import React, { createContext, useContext, useEffect, useRef, useState } from "react";

type NotificationType = "success" | "error" | "info";

export type Notification = {
    id: number;
    type: NotificationType;
    message: string;
}

type NotificationContextType = {
    notifications: Notification[];
    showNotification: (message: string, type: NotificationType) => void;
    closeNotification: (id:  number) => void;
}

export const NotificationsContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationsProvider = ({children}: {children: React.ReactNode}) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const counter = useRef(0);
    
    const showNotification = (message: string, type: NotificationType) => {
        const id = counter.current++;
        setNotifications(notifications=> [...notifications, {id, type, message}])
    }

    const closeNotification = (id: number) => {
        setNotifications(notifications => notifications.filter(notification => notification.id !== id));
    };

    useEffect(() => {
        notifications.forEach((notification) => {
            setTimeout(() => {
                closeNotification(notification.id);
            }, 3000);
        })
    }, [notifications, closeNotification]);

    return(
        <NotificationsContext.Provider value={{notifications, showNotification, closeNotification}}>
            {children}
        </NotificationsContext.Provider>
    );
}

export const useNotifications =()=>{
    const context = useContext(NotificationsContext);
    if(!context) throw new Error('Context is undefined');
    return context;
}