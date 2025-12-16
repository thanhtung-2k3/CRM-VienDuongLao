import { enqueueSnackbar } from "notistack";

export const toastMessage = ({message, type}: {message: string, type: 'success' | 'error'}) => enqueueSnackbar(message, { variant: type })