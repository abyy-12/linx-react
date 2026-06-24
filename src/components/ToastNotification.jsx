import { useState, useEffect, useCallback } from 'react';

let toastTimeout = null;

export default function ToastNotification({ toast, onClose }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (toast) {
            setVisible(true);
            clearTimeout(toastTimeout);
            toastTimeout = setTimeout(() => {
                setVisible(false);
                setTimeout(onClose, 400);
            }, 4000);
        }
        return () => clearTimeout(toastTimeout);
    }, [toast, onClose]);

    if (!toast) return null;

    const isSuccess = toast.type === 'success';

    return (
        <div className={`toast-notification ${visible ? 'show' : ''} ${toast.type}`}>
            <div className="toast-icon">
                <i className={`fas ${isSuccess ? 'fa-check-circle' : 'fa-exclamation-circle'}`}></i>
            </div>
            <div className="toast-body">
                <strong className="toast-title">{isSuccess ? 'Success!' : 'Error'}</strong>
                <p className="toast-message">{toast.message}</p>
            </div>
            <button className="toast-close" onClick={() => { setVisible(false); setTimeout(onClose, 400); }}>&times;</button>
        </div>
    );
}
