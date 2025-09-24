import './App.css'
import { useNotifications } from './NotificationContext'

function App() {
  
  const {notifications, showNotification, closeNotification} = useNotifications();

  return (
    <>
    <header className="navbar">
        <span>Navbar</span>
        <button onClick={() => showNotification("Hello from navbar!", 'info')}>
          notify (nav)
        </button>
    </header>
    <div className='notifications-stack'>
      {
        notifications.map(notification => (
          <div key={notification.id} className={`notifications ${notification.type} notifications--visible`}>
            <p>{notification.message}</p>
            <button
              className="notifications__close"
              onClick={() => closeNotification(notification.id)}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        ))
      }
    </div>
    <main className='main'>
      <button onClick={() => {showNotification("Sad", 'error')}}>
        notify me!!
      </button>
    </main>
    
    </>
  )
}

export default App
