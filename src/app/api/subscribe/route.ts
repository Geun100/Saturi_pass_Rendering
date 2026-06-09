import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email, goal, character, topic } = await req.json();

  if (!email || !goal || !character) {
    return NextResponse.json(
      { error: "필수 항목을 입력해주세요." },
      { status: 400 }
    );
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "서버 설정 오류" }, { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { error } = await supabase
    .from("beta_signups")
    .insert([{ email, goal, character, topic: topic ?? null }]);

  if (error) {
    // 중복 이메일은 성공으로 처리
    if (error.code === "23505") {
      return NextResponse.json({ success: true });
    }
    console.error("Supabase error:", error);
    return NextResponse.json(
      { error: "저장 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
