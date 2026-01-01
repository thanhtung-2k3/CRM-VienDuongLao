import { toast } from "react-toastify";

export const toastMessage = ({message, type}: {message: string, type: 'success' | 'error'}) => toast(message, {type})