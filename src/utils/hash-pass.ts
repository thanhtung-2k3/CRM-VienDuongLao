import { envConfig } from "../configs/envConfig";

export const hashPass = (password: string) => {
    const key = envConfig.KEY_PASS;
    console.log("KEY PASS:",password.charCodeAt(0) + key);
}
export async function secureHash(password:string) {
    const msgUint8 = new TextEncoder().encode(password); // Chuyển chuỗi sang mảng byte (ASCII/UTF-8)
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8); // Băm SHA-256
    const hashArray = Array.from(new Uint8Array(hashBuffer)); // Chuyển buffer sang mảng
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join(''); // Sang Hex
    return hashHex;
}