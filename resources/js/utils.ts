import DOMPurify from 'dompurify'
import { useToast } from "vue-toast-notification";
import 'vue-toast-notification/dist/theme-bootstrap.css';

const toast = useToast();

export const toastSuccessMessage = (message: any) => {
    toast.success(message);
}

export const toastSuccessMessages = (messages: any) => {
    const msgs = Object.entries(messages);
    msgs.forEach((v) => {
        toast.success(`${v[1]}`);
    });
}

export const toastInfoMessage = (message: any) => {
    toast.info(message);
}

export const toastInfoMessages = (messages: any) => {
    const msgs = Object.entries(messages);
    msgs.forEach((v) => {
        toast.success(`${v[1]}`);
    });
}

export const toastPrimaryMessage = (message: any) => {
    toast.default(message);
}

export const toastErrorMessage = (message: any) => {
    toast.error(message);
}

export const toastErrors = (errors: any) => {
    const errs = Object.entries(errors);
    errs.forEach((v) => {
        toast.error(`${v[1]}`);
    });
}

export const TINYMCE_API_KEY = import.meta.env.VITE_TINYMCE_API_KEY ?? ""

// 讓 HTML 內的連結一律另開分頁，並避免被開啟的頁面存取 window.opener
DOMPurify.addHook('afterSanitizeAttributes', (node) => {
    const href = node.tagName === 'A' ? node.getAttribute('href') : null
    if (href && !href.startsWith('#')) {
        node.setAttribute('target', '_blank')
        node.setAttribute('rel', 'noopener noreferrer')
    }
})

export const sanitizeHtml = (html: string): string => {
    return DOMPurify.sanitize(html)
}
