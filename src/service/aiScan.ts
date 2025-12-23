import { GoogleGenAI, Type } from "@google/genai";
import type { createCuDan, responseCuDan } from "../models/cudan.model";

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey:"AIzaSyBumcvnSsHYKLJJ5LNZrmqnsNbhrcFCkak" });

export const analyzeResidentHealth = async (resident: responseCuDan): Promise<string> => {
  try {
    const logsText = resident.bao_cao_hinh_anh.map(log => 
      `- Date: ${log.ngay_chup_bao_cao}, Note: ${log.noi_dung}, BP: ${log.loai_bao_cao}, HR: ${log.ma_cu_dan}, Temp: ${log.tinh_trang_gui}`
    ).join('\n');

    const prompt = `
      Analyze the health status of the following elderly resident in a nursing home.
      Name: ${resident.ho_va_ten}
      Age: ${resident.tuoi}
      Conditions: ${resident.tinh_trang_suc_khoe}
      
      Recent Logs:
      ${logsText}

      Please provide a concise health summary (max 100 words), identify any potential risks based on the vitals, and suggest care focus areas. Use a professional but caring tone.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "No analysis available.";
  } catch (error) {
    console.error("Error generating health analysis:", error);
    return "Unable to generate health analysis at this time. Please check API configuration.";
  }
};

export const extractIdentityFromImage = async (base64Image: string): Promise<Partial<createCuDan> | null> => {
  try {
    const prompt = "Analyze this image of a Vietnamese Citizen ID card (CCCD). Extract the following information: Full Name, ID Number, Date of Birth (format YYYY-MM-DD), Gender (Male/Female), and Address (Place of residence).";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            ho_va_ten: { type: Type.STRING },
            cccd: { type: Type.STRING },
            ngay_sinh: { type: Type.STRING },
            gioi_tinh: { type: Type.STRING, enum: ["nam", "nu"] },
            dia_chi: { type: Type.STRING }
          }
        }
      }
    });

    if (response.text) {
        return JSON.parse(response.text);
    }
    return null;
  } catch (error) {
    console.error("Error extracting ID card info:", error);
    return null;
  }
};