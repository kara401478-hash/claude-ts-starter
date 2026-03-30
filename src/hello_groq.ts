/**
 * hello.ts — Groq API × TypeScript 最初の一歩！
 *
 * Javaで言うと:
 *   HttpClient client = HttpClient.newHttpClient();
 * みたいなのをSDKがやってくれるイメージ
 */

import Groq from "groq-sdk";
import * as dotenv from "dotenv";

// .envファイルを読み込む
dotenv.config();

// クライアント初期化（GROQ_API_KEY環境変数を自動で読む）
const client = new Groq();

async function main(): Promise<void> {
  console.log("AIに話しかけています...\n");

  const response = await client.chat.completions.create({
    model: "llama-3.3-70b-versatile", // Groqで使えるモデル
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: "TypeScriptを学び始めた人に一言アドバイスをください！",
      },
    ],
  });

  // レスポンスからテキストを取り出す
  const message = response.choices[0].message.content;
  console.log("AI:", message);

  // トークン使用量も確認できる
  console.log("\n--- 使用トークン ---");
  console.log("入力:", response.usage?.prompt_tokens);
  console.log("出力:", response.usage?.completion_tokens);
}

main();