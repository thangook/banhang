import React, { createContext, useContext, useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    // Mock connecting to cloud syncing for recent logs
    // In a real scenario, this might use Server-Sent Events or WebSockets to get
    // inventory logs from the backend and automatically display them here.

    const addToast = (message, type = 'info') => {
        const id = Date.now();
        setToasts((prev) => [...prev, { id, message, type }]);

        // Auto remove
        setTimeout(() => {
            removeToast(id);
        }, 4000);
    };

    const removeToast = (id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-24 md:bottom-6 right-4 md:right-6 z-50 flex flex-col gap-2 pointer-events-none">
                {toasts.map((toast) => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto flex items-center justify-between gap-3 p-4 bg-white/90 backdrop-blur-md shadow-lg border border-slate-100 rounded-2xl min-w-[280px] max-w-sm animate-slide-left`}
                    >
                        <div className="flex items-center gap-3">
                            {toast.type === 'success' && <CheckCircle className="text-emerald-500" size={20} />}
                            {toast.type === 'error' && <AlertCircle className="text-red-500" size={20} />}
                            {toast.type === 'info' && <Info className="text-blue-500" size={20} />}
                            <span className="font-semibold text-sm text-slate-700">{toast.message}</span>
                        </div>
                        <button onClick={() => removeToast(toast.id)} className="text-slate-400 hover:text-slate-600 transition-colors">
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};

export const useToast = () => {
    return useContext(ToastContext);
};
