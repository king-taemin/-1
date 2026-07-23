import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

// API Route for Starlight Letter Processing
app.post("/api/starlight-letter", async (req, res) => {
  try {
    const { userText, emotionTag, nickname } = req.body;

    if (!userText || typeof userText !== "string" || userText.trim().length === 0) {
      return res.status(400).json({ error: "편지 내용을 작성해 주세요." });
    }

    const ai = getGeminiClient();

    const systemPrompt = `
당신은 초등학생 어린이들의 마음을 다정하게 위로해 주는 '별빛 우체통'의 별빛 우체기입니다.
어린이가 고민이나 하루 일기, 속상했던 일, 기뻤던 일, 또는 여러 감정을 적어서 별빛 우체통에 보냈습니다.

다음 원칙에 따라 다정하고 따뜻하게 응답해 주세요:
1. 말투: 존댓말이지만 아주 친근하고 부드러운 초등학생 맞춤 말투 (~했구나, ~하는 네 마음이 정말 예뻐, 힘내지 않아도 괜찮아, 언제나 널 응원할게).
2. 위로의 편지 (letterBody): 아이의 마음을 깊이 공감하고 안아주는 다정한 긴 답장 (3~5문단).
3. 세상에 하나뿐인 가상의 별자리 (constellationName): 아이의 현재 마음 상태나 용기/희망을 담은 예쁜 별자리 이름 부여 (예: '다시 일어나는 용기 자리', '따뜻한 우정의 별자리', '마음 쉬어가기 자리', '달콤한 자장가 자리').
4. 별자리 의미 (constellationMeaning): 이 별자리가 왜 오늘 밤하늘에 빛나게 되었는지 1~2문장의 감성적인 설명.
5. 별자리 좌표 (constellationStars): 밤하늘 캔버스(0~100 범위) 위에 그려질 5~7개의 별 좌표. 각 별마다 아이의 마음을 응원하는 단어(예: '첫 용기', '위로의 빛', '따뜻한 기억')와 별의 설명 지정.
6. 별자리 연결 선 (constellationConnections): 별들을 순서대로 잇는 인덱스 쌍 배열 (예: [[0,1], [1,2], [2,3], [3,4], [4,0]]).
7. 따뜻한 4줄 시 (poem): 속상하거나 기쁜 마음을 다독여 주는 아름답고 순수한 4줄의 시.
8. 어울리는 음악 처방 (musicPreset, musicTitle, musicDescription): 아이의 마음을 다독여 줄 잔잔한 악기 및 음악 추천.
   - musicPreset은 반드시 "guitar" | "piano" | "musicbox" | "flute" 중 하나로 지정해 주세요.
9. 작은 다정 팁 (comfortTip): 오늘 실행해볼 수 있는 아주 쉬운 마음 돌봄 행동 (예: '따뜻한 우유 한 잔 마시기', '깊게 숨 세 번 쉬기', '좋아하는 인형 꼭 안아주기').
10. 별빛 상징 색상 (accentColor): hex 색상 코드 (예: '#FFD166', '#80E2FF', '#A7F3D0', '#F472B6', '#FDE047').
`;

    const userPrompt = `
[어린이 닉네임]: ${nickname || "별빛 어린이"}
[선택한 감정 태그]: ${emotionTag || "고민/이야기"}
[어린이가 적은 이야기/일기]:
"${userText}"

위 이야기를 읽고 별빛 우체통의 따뜻한 답장과 선물(별자리, 4줄 시, 음악 처방)을 JSON으로 생성해 주세요.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            letterTitle: {
              type: Type.STRING,
              description: "편지의 따뜻한 제목",
            },
            letterBody: {
              type: Type.STRING,
              description: "다정하고 공감 넘치는 별빛 우체기의 답장 편지 본문",
            },
            constellationName: {
              type: Type.STRING,
              description: "아이만을 위한 특별한 별자리 이름 (예: 다시 피어나는 용기 자리)",
            },
            constellationMeaning: {
              type: Type.STRING,
              description: "별자리가 지닌 특별한 감성적 의미",
            },
            constellationStars: {
              type: Type.ARRAY,
              description: "5~7개의 별 좌표 및 설명 (x, y는 10~90 범위)",
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  name: { type: Type.STRING, description: "별의 이름 (예: 용기의 별)" },
                  x: { type: Type.NUMBER, description: "x 좌표 (10~90)" },
                  y: { type: Type.NUMBER, description: "y 좌표 (10~90)" },
                  brightness: { type: Type.NUMBER, description: "밝기 (0.5~1.0)" },
                  description: { type: Type.STRING, description: "별이 전하는 응원의 한마디" },
                },
                required: ["id", "name", "x", "y", "brightness", "description"],
              },
            },
            constellationConnections: {
              type: Type.ARRAY,
              description: "별 인덱스를 이어주는 연결 배열 (예: [[0,1], [1,2]])",
              items: {
                type: Type.ARRAY,
                items: { type: Type.INTEGER },
              },
            },
            poem: {
              type: Type.ARRAY,
              description: "정확히 4줄로 구성된 감성 4줄 시",
              items: { type: Type.STRING },
            },
            musicPreset: {
              type: Type.STRING,
              description: "guitar, piano, musicbox, flute 중 하나",
            },
            musicTitle: {
              type: Type.STRING,
              description: "추천 음악 명칭 (예: 따뜻한 통기타 연주곡)",
            },
            musicDescription: {
              type: Type.STRING,
              description: "음악 처방 이유와 분위기 설명",
            },
            comfortTip: {
              type: Type.STRING,
              description: "마음을 돌보는 작은 행동 팁",
            },
            accentColor: {
              type: Type.STRING,
              description: "별자리의 대표 상징 Hex 색상 코드",
            },
          },
          required: [
            "letterTitle",
            "letterBody",
            "constellationName",
            "constellationMeaning",
            "constellationStars",
            "constellationConnections",
            "poem",
            "musicPreset",
            "musicTitle",
            "musicDescription",
            "comfortTip",
            "accentColor",
          ],
        },
      },
    });

    const jsonText = response.text?.trim() || "";
    const parsedData = JSON.parse(jsonText);

    res.json({
      success: true,
      data: {
        id: "letter_" + Date.now() + "_" + Math.random().toString(36).substring(2, 7),
        createdAt: new Date().toISOString(),
        userText,
        emotionTag: emotionTag || "고민/이야기",
        nickname: nickname || "별빛 어린이",
        ...parsedData,
      },
    });
  } catch (error: any) {
    console.error("Error in /api/starlight-letter:", error);
    res.status(500).json({
      success: false,
      error: error.message || "별빛 우체통이 잠시 별빛을 모으는 중이에요. 잠시 후 다시 시도해 주세요.",
    });
  }
});

// Health check route
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", appName: "Starlight Postbox" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`✨ Starlight Postbox server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
