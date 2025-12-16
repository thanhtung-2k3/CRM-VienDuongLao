export const convert_FormData = (object: { [key: string]: any }) => {
    const formDataObj = new FormData();
    console.log(object)
    for (const key in object) {
        formDataObj.append(key, object[key]);
    }
    return formDataObj;
}

export const toTitleCase = (str:string) => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map(word => {
      if (word.length === 0) return ''; 
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
};