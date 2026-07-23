import { StarlightResult } from '../types';

export async function sendStarlightLetter(
  userText: string,
  emotionTag?: string,
  nickname?: string
): Promise<StarlightResult> {
  const response = await fetch('/api/starlight-letter', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userText,
      emotionTag,
      nickname,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.error || '별빛 우체통 응답을 가져오는 데 실패했습니다.');
  }

  return data.data;
}
