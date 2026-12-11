import { GoogleGenAI } from "@google/genai";

export const suggestedMovies = async(inputRef) => {
    const apiKey = process.env.REACT_APP_GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error('Gemini is not configured. Add REACT_APP_GEMINI_API_KEY to moveTimes_app/.env.local and restart the app.');
    }

    const ai = new GoogleGenAI({ apiKey });
    const querySearch = `Act as a Movie Recommendation System and suggest some movies for the query ${inputRef}. Only give me names of 5 movies, comma seperated Like the example result given ahead. Example Result: Gadar, sholay, Don, Goalmaal, Koi Mil Gaya`
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: querySearch,
    })
    return response.text;
}
