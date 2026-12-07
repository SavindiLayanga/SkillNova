import { createContext, useContext, useState, useCallback, useRef } from "react";

const AlertContext = createContext(null);

let alertIdCounter = 0;

export function AlertProvider({ children }) {
  const [alerts, setAlerts] = useState([]);
  const timersRef = useRef({});

  const removeAlert = useCallback((id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id));
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
  }, []);

  const addAlert = useCallback(
    (message, type = "info", duration = 10000) => {
      const id = ++alertIdCounter;
      const alert = { id, message, type, createdAt: Date.now() };
      setAlerts((prev) => [...prev, alert]);

      // Auto-dismiss after duration (default 10 seconds)
      timersRef.current[id] = setTimeout(() => {
        removeAlert(id);
      }, duration);

      return id;
    },
    [removeAlert]
  );

  const showSuccess = useCallback(
    (message, duration = 10000) => addAlert(message, "success", duration),
    [addAlert]
  );

  const showError = useCallback(
    (message, duration = 10000) => addAlert(message, "error", duration),
    [addAlert]
  );

  const showWarning = useCallback(
    (message, duration = 10000) => addAlert(message, "warning", duration),
    [addAlert]
  );

  const showInfo = useCallback(
    (message, duration = 10000) => addAlert(message, "info", duration),
    [addAlert]
  );

  return (
    <AlertContext.Provider
      value={{ alerts, addAlert, removeAlert, showSuccess, showError, showWarning, showInfo }}
    >
      {children}
    </AlertContext.Provider>
  );
}

export function useAlert() {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error("useAlert must be used within an AlertProvider");
  }
  return context;
}

export default AlertContext;
