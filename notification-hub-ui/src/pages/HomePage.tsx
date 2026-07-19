import { useEffect, useState } from 'react';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import type { NotificationPayload, NotificationUrgency } from '../types/notification';

 function HomePage(){
    const [connection, setConnection] = useState<HubConnection | null>(null);
    const [notifications, setNotifications] = useState<NotificationPayload[]>([]);

    useEffect(() => {
        const token = localStorage.getItem('token') ?? "";
        
        const newConnection = new HubConnectionBuilder()
        .withUrl("https://localhost:7235/notificationHub", {
            accessTokenFactory: () => token
        })
        .withAutomaticReconnect()
        .configureLogging(LogLevel.Information)
        .build();

        setConnection(newConnection);
    }, []);

    useEffect(() => {
        if (!connection) return;

        connection.on("receivenotification", (notification: NotificationPayload) => {
            console.log("Got notification!", notification);
            setNotifications((prev) => [notification, ...prev]);
        });

        connection.start()
            .then(() => {
                console.log('Connected to SignalR Hub successfully!');
            })
            .catch(error => console.error('SignalR Connection Error: ', error));

        return () => {
            connection.off('receivenotification');
    };
}, [connection]);
 

    return (
    
    <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#f9f9f9' }}>
        <nav style={{ 
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
            padding: '1rem 2rem', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' 
        }}>
            <h2>Smart Hub</h2>
            <div style={{ position: 'relative', fontSize: '1.5rem', cursor: 'pointer' }}>
            🔔
            {notifications.length > 0 && (
                <span style={{
                position: 'absolute', top: '-5px', right: '-5px', backgroundColor: 'red',
                color: 'white', borderRadius: '50%', padding: '2px 6px', fontSize: '0.75rem', fontWeight: 'bold'
                }}>
                {notifications.length}
                </span>
            )}
            </div>
        </nav>

        <main style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
            <h3>Live Notifications Panel</h3>
            
            {notifications.length === 0 ? (
            <p style={{ color: '#666' }}>Waiting for live background events...</p>
            ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem' }}>
                {notifications.map((notif) => (
                <div key={notif.id} style={{
                    padding: '1rem',
                    backgroundColor: '#fff',
                    borderRadius: '6px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                    borderLeft: `5px solid ${notif.urgency === 2 ? 'red' : notif.urgency === 1 ? 'orange' : 'green'}`
                }}>
                    <p style={{ margin: '0 0 0.5rem 0', fontWeight: '500' }}>{notif.message}</p>
                    <small style={{ color: '#999' }}>{new Date(notif.createdAt).toLocaleTimeString()}</small>
                </div>
                ))}
            </div>
            )}
        </main>
        </div>
    )
 }
 export default HomePage;