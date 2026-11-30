"use client";

import { useMemo, useState } from "react";

const initialValue = "<script>alert('xss')</script>";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}

export default function SecurityPlayground() {
  const [value, setValue] = useState(initialValue);
  const escaped = useMemo(() => escapeHtml(value), [value]);
  const suspicious = useMemo(
    () => /<\s*\/?\s*(script|iframe|img|svg)\b|\bon\w+\s*=|javascript\s*:/i.test(value),
    [value]
  );

  return (
    <div className="security-lab">
      <div className="security-lab-intro">
        <div><small>SAFE OUTPUT DEMO</small><h3>입력값을 HTML로 실행하지 않고<br /><em>문자 그대로 표시하기</em></h3></div>
        <p>입력값을 HTML 특수문자로 변환한 결과를 확인합니다. 이 예시는 출력 인코딩의 원리를 보여주는 학습용 데모입니다.</p>
      </div>
      <div className="security-lab-grid">
        <div className="security-input-panel">
          <label htmlFor="security-input">테스트 문자열</label>
          <textarea id="security-input" value={value} onChange={(event) => setValue(event.target.value)} rows={6} maxLength={500} placeholder="표시할 문자열을 입력하세요." />
          <div className="security-input-footer"><span>{value.length} / 500자</span><button type="button" onClick={() => setValue("")}>지우기</button><button type="button" onClick={() => setValue(initialValue)}>예시 복원</button></div>
        </div>
        <div className="security-output-panel">
          <div className="security-output-head"><label>인코딩 결과</label><span className={suspicious ? "risk-label" : "safe-label"}>{suspicious ? "주의 패턴 포함" : "특정 패턴 없음"}</span></div>
          <pre>{escaped || "입력한 내용이 여기에 표시됩니다."}</pre>
          <p className="security-output-note">화면에는 React의 텍스트 렌더링으로 문자열을 표시하며, 입력 내용을 HTML로 실행하지 않습니다.</p>
        </div>
      </div>
      <div className="security-lab-footnote">※ 간단한 패턴 표시일 뿐 공격 여부를 완벽하게 판별하는 보안 검사기는 아닙니다. 실제 서비스에서는 문맥에 맞는 출력 인코딩과 입력 검증, 프레임워크의 안전한 렌더링 방식을 함께 사용해야 합니다.</div>
    </div>
  );
}
