# 막힘 판정 (#7)

엔진은 행동 후의 화면 해시를 기록하고 단계마다 `detectStuckPoints({ steps }, persona)`를 호출할 수 있다.
실행이 끝나면 `run.stuck_points = detectStuckPoints(run, persona)`로 전체 기록을 다시 계산한다.
반환값은 누적 결과이므로 기존 배열에 덧붙이지 않는다.

| 신호 | 초기 기준 (#9에서 조정) |
| --- | --- |
| no_visual_change | 연속 3회 같은 URL에서 화면 해시가 유지되거나 엔진이 변화 없음으로 표시 |
| no_progress | 같은 URL에서 연속 3회 화면 해시가 유지되고 매번 진척도가 오르지 않음. 같은 단계의 no_visual_change를 대체 |
| repeated_action | 같은 URL에서 같은 대상과 입력값으로 3회 연속 행동. 스크롤과 대기는 제외 |
| patience_exhausted | 전체 행동 수가 페르소나 한도에 도달. 완료된 Run은 gave_up인 경우에만 적용 |
| self_gave_up | give_up 행동 |
| blocked | blocked 상태 또는 off_domain 플래그 |
| timeout / engine_error | 엔진이 기록한 timeout / error 상태 |

반복 신호의 첫 발생 단계와 근거를 기록한다. 한 단계에 서로 다른 신호가 나타날 수 있다.
종료 단계에서는 차단·시간 초과·오류를 우선하고, 명시적 포기를 인내심 소진보다 우선한다.
기록된 단계가 없으면 빈 배열을 반환한다. 이 경우 종료 원인은 Run.status로 확인한다.
시간과 단계 상한 집행은 엔진(#2)이 담당한다.

저장소 루트에서 Node.js 24로 `node --test apps/server/src/analysis/stuck.test.mjs`를 실행한다.
