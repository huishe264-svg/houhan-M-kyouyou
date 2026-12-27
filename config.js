// メンバー共有モードの設定。
// 空のままなら本人用ローカルモード（data.js + この端末に保存）で動きます。
// 共有モードにする時は、Supabase の Project Settings > API にある
// Project URL と anon public key を入れてください。
// anon key は公開前提の鍵です。データの保護は supabase_schema.sql の
// RLS（ログイン済みメンバーだけ読み書き可）で行います。
// service_role key は絶対にここへ書かないでください。
const SUPABASE_CONFIG = {
  url: "https://xycmetysbnkltjxnevpt.supabase.co",
  anonKey: "sb_publishable_cY6hZF-sYsk5ti6ZsEhagA_wxLgD1kv",
  // プッシュ通知の公開鍵（VAPID public key）。READMEの通知設定の段取りで生成して入れる。
  // 公開鍵は公開してよい。秘密鍵（private key）はここにもGitHubにも絶対に書かず、
  // SupabaseのEdge FunctionのSecretsにだけ入れる。
  vapidPublicKey: "BF3444wGDk9F7_CA_FWHS4trMAu3FN9708KAmzuxfA8TSMCWU1Dfrw44C9ND1tpaJRLhhhUCP3R4_GAF9mGLnso"
};
