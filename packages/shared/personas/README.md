# Ghost User 기본 페르소나 4종

같은 목표를 서로 다른 탐색 방식으로 수행한다. 이름을 누르면 해당 JSON을 볼 수 있다.

| 항목 | [순자](./sunja.json) | [민수](./minsu.json) | [Priya](./priya.json) | [Alex](./alex.json) |
|---|---|---|---|---|
| 사용자 | 스마트폰 초보 | 바쁜 직장인 | 유학생 | 개발자 |
| `id` | sunja | minsu | priya | alex |
| 나이 | 72세 | 34세 | 22세 | 27세 |
| `tech_skill` (1–5) | 1 | 4 | 3 | 5 |
| `device` | mobile | mobile | mobile | desktop |
| `language` | ko | ko | en | en |
| `patience_steps` | 12 | 6 | 18 | 25 |
| `max_scrolls_per_page` | 2 | 1 | 4 | 6 |
| `reads_fine_print` | false | false | true | true |
| 행동 특성 | 눈에 잘 띄고 설명이 분명한 버튼을 선호 | 핵심 버튼을 찾고 선택 절차는 건너뜀 | 영어 안내와 익숙한 아이콘을 활용 | 오류를 읽고 다른 경로로 재시도 |
| 말투 | 쉽고 정중한 한국어 | 짧고 직접적인 한국어 | 혼란의 이유를 설명하는 정중한 영어 | 구체적이고 간결한 기술 영어 |
| UX 확인 항목 | 아이콘 의미와 버튼 가시성 | 불필요한 입력과 반복 단계 | 언어 전환과 번역 누락 | 오류 안내와 복구 경로 |

**실험 기준**
행동 한도는 [#9](https://github.com/JaeshinJung/ghost-user/issues/9)에서 조정할 초기값이다. `patience_steps`는 진척 없이 연속으로 허용할 행동 수로 제안하며, 계산 방식은 엔진 담당자와 합의가 필요하다. 기기와 언어도 다르므로 결과를 비교할 때 함께 고려한다.
