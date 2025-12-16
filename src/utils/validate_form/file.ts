import { fileTypes, type ValidationErrors } from "./typeError";


const checkArrayString = (arr: string[], value:string): boolean => {
  let isValid = false;
  arr.forEach(item => {
    if (value.includes(item)) {
      isValid = true;
      return;
    }
  });
  return isValid;
}


export const FileValidation = (file: string |File , type: 'image' | 'video' | 'url' | 'file'): ValidationErrors<{ state: false; [key: string]: any }> => {
  const errors: ValidationErrors<{ state: false; [key: string]: any }> = { state: false };
  if (!file) {
    errors.file = 'File is required.';
    errors.state = true;
  }  
  
  if (typeof file === 'string') {
    const validExtensions = type === 'image' || type === 'url' ? fileTypes.image : fileTypes.video;
    const dotIndex = file.lastIndexOf('.');
    const fileExtension = dotIndex >= 0 ? file.slice(dotIndex) : '';
    if (!checkArrayString(validExtensions, fileExtension)) {
      errors.file = `Invalid ${type} file type.`;
      errors.state = true;
    }
  }

  if (file instanceof File) {
    const validTypes = type === 'image' || type === 'url' ? fileTypes.image : fileTypes.video;
    if (!validTypes.includes(file.type)) { 
      errors.file = `Invalid ${type} file type.`; 
      errors.state = true;
    }
  }

  return errors;
}
