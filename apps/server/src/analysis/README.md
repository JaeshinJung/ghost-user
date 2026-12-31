# Stuck detection (#7)

The engine records a screen hash after each action. It can call
`detectStuckPoints({ steps }, persona)` after each step to check the run so far.

When the run ends, replace the previous findings with the full result.
Appending the result would duplicate earlier findings.

```ts
run.stuck_points = detectStuckPoints(run, persona);
```

## Detection rules

These initial thresholds will be calibrated in #9.

| Signal | Trigger |
| --- | --- |
| `no_visual_change` | For three consecutive actions, either the screen hash matches the previous step at the same URL or the engine flags the action as `no_visual_change`. |
| `no_progress` | Five consecutive steps at one URL share a nonempty screen hash. No progress estimate in that window exceeds the first by more than 0.05. |
| `repeated_action` | Three identical actions (AAA) or two alternating actions (ABAB). Compare URL, action type, target, text and selected value. Scroll and wait break the sequence. |
| `patience_exhausted` | The total step count reaches the persona's `patience_steps` limit. If the run has a status, this rule applies only to `gave_up`. |
| `self_gave_up` | The persona chooses the `give_up` action. |
| `blocked` | The run has status `blocked` or the second `off_domain` flag occurs in the run. Both exits supply evidence. |
| `timeout` | The engine reports a `timeout` status. |
| `engine_error` | The engine reports an `error` status. |

The design plan (pp. 4–6) assigns navigation and submission handling to the engine.
On the first domain exit the engine goes back. Analysis counts exits across the run.
A `would_submit` step records an action the guard prevented. Both guard flags
reset consecutive comparisons. Analysis still reads any later steps.

For progress, count the baseline as the first of five observations. A gain
of exactly 0.05 stays within tolerance. A gain above 0.05 counts even if the
estimate later drops. A frozen screen can trigger `no_visual_change` at step 4
and `no_progress` at step 5 if the recorded run continues that far.

The detector records each recurring signal once per streak, along with the steps
that support it. Multiple signals can occur on the same step. On the final step,
`blocked`, `timeout`, and `error` take priority. An explicit `give_up` action
takes priority over the persona's step limit.

If the run has no steps, the detector returns an empty array. Check `run.status`
to see how the run ended. The engine (#2) enforces the time and step limits.

## Tests

Each script contains one Node.js test. [Shared helpers](tests/helpers.mjs) build
synthetic runs and check findings. The tests require no browser, API key or image files.

### Verification summary

All 54 scripts passed on Node.js 22.24.0 and 24.24.0. Coverage for [stuck.ts](stuck.ts)
was 100% for lines, branches and functions. These results cover the synthetic
cases below. Ghost Shop calibration is tracked in #9.

Run the entire suite from the repository root.

```sh
node --test
```

From `apps/server/src/analysis`, run `node --test tests/` to run just this suite.

From the repository root, run one case or measure detector coverage.

```sh
node --test apps/server/src/analysis/tests/screens/test1.test.mjs
node --test --experimental-test-coverage --test-coverage-include="**/stuck.ts" "apps/server/src/analysis/tests/*/*.test.mjs"
```

### Test catalog

Node.js discovers files ending in `.test.mjs` automatically. Each test ID links to its script
and matches the name printed by Node.js. The last column summarizes the verified
output. `@4` means the finding fired at step 4. **None** means an empty findings
array, even if the run status indicates an error.

#### Screen changes and progress (16/16 passed)

| Test ID | Purpose | Verified result |
| --- | --- | --- |
| [test1](tests/screens/test1.test.mjs) | Report each signal once across seven frozen screens. | `no_visual_change` @4, `no_progress` @5 |
| [test2](tests/screens/test2.test.mjs) | Try flat progress with changing hashes, then with all hashes missing. | None in either run |
| [test3](tests/screens/test3.test.mjs) | Increase progress at step 4 on an unchanged screen. | `no_visual_change` only |
| [test4](tests/screens/test4.test.mjs) | Compare two unchanged transitions with three. | None, then `no_visual_change` |
| [test5](tests/screens/test5.test.mjs) | Start with three engine flags and no baseline hash. | `no_visual_change` |
| [test6](tests/screens/test6.test.mjs) | Increase progress after every action on the same screen. | `no_visual_change` @4 |
| [test7](tests/screens/test7.test.mjs) | Decrease progress while the screen stays frozen. | `no_visual_change` @4, `no_progress` @5 |
| [test8](tests/screens/test8.test.mjs) | Keep progress flat across five distinct screens. | None |
| [test9](tests/screens/test9.test.mjs) | Change the screen after two unchanged transitions. | None |
| [test10](tests/screens/test10.test.mjs) | Interrupt a streak with an empty hash. | None |
| [test11](tests/screens/test11.test.mjs) | Freeze on A for five steps, then B for five. | `no_visual_change` @4 and @9, `no_progress` @5 and @10 |
| [test12](tests/screens/test12.test.mjs) | Stop gaining progress after step 3 on a frozen screen. | `no_visual_change` @4, `no_progress` @7 |
| [test13](tests/screens/test13.test.mjs) | Navigate to a new URL with the same screen hash. | None |
| [test14](tests/screens/test14.test.mjs) | Check evidence indices for three explicit flags without hashes. | `no_visual_change` @3 (evidence 1–3) |
| [test49](tests/screens/test49.test.mjs) | Allow small fluctuations and a gain of exactly 0.05. | `no_visual_change` @4, `no_progress` @5 |
| [test50](tests/screens/test50.test.mjs) | Exceed 0.05 at the end or partway through the window. | `no_visual_change` @4 only |

#### Repeated actions (16/16 passed)

| Test ID | Purpose | Verified result |
| --- | --- | --- |
| [test15](tests/actions/test15.test.mjs) | Click the same target four times, change URL and click three more times. | Evidence 1–3 and 5–7 |
| [test16](tests/actions/test16.test.mjs) | Type three different values, then scroll three times. | None |
| [test17](tests/actions/test17.test.mjs) | Stop one click below the threshold. | None |
| [test18](tests/actions/test18.test.mjs) | Click the same target six times. | `repeated_action` @3 only |
| [test19](tests/actions/test19.test.mjs) | Match labels with different padding when IDs are absent. | `repeated_action` @3 |
| [test20](tests/actions/test20.test.mjs) | Click three times with only a whitespace label. | None |
| [test21](tests/actions/test21.test.mjs) | Click three times without an ID or label. | None |
| [test22](tests/actions/test22.test.mjs) | Go back three times without a target. | `repeated_action` @3 |
| [test23](tests/actions/test23.test.mjs) | Wait three times. | None |
| [test24](tests/actions/test24.test.mjs) | Insert a scroll between the second and third clicks. | None |
| [test25](tests/actions/test25.test.mjs) | Type the same text into one field three times. | `repeated_action` @3 |
| [test26](tests/actions/test26.test.mjs) | Select the same option three times. | `repeated_action` @3 |
| [test27](tests/actions/test27.test.mjs) | Alternate between red and blue in one selector. | None |
| [test28](tests/actions/test28.test.mjs) | Switch from clicking to typing on the same target. | None |
| [test51](tests/actions/test51.test.mjs) | Compare ABA, ABAB and ABABAB. | None for ABA, one `repeated_action` @4 for each longer sequence |
| [test52](tests/actions/test52.test.mjs) | Try ABAC or alternate clicks with waits. | None |

#### Persona limits and completion (5/5 passed)

| Test ID | Purpose | Verified result |
| --- | --- | --- |
| [test29](tests/patience/test29.test.mjs) | Compare 11 and 12 improving steps, then vary the final status and action. | None at 11, `patience_exhausted` at 12 live or `gave_up`, none on success, `self_gave_up` on explicit surrender |
| [test30](tests/patience/test30.test.mjs) | Replay five live steps with limits of 5 and 12. | `patience_exhausted` @5 only for the first persona |
| [test31](tests/patience/test31.test.mjs) | Finish with `gave_up` at the 12-step limit. | `patience_exhausted` @12 |
| [test32](tests/patience/test32.test.mjs) | Choose `give_up` before the limit. | `self_gave_up` @2 |
| [test33](tests/patience/test33.test.mjs) | Reach full progress and choose done on the last allowed step. | None |

#### Terminal states and evidence (10/10 passed)

| Test ID | Purpose | Verified result |
| --- | --- | --- |
| [test34](tests/terminal/test34.test.mjs) | Report an engine error at the patience limit. | `engine_error` only |
| [test35](tests/terminal/test35.test.mjs) | Report a block at the patience limit. | `blocked` only |
| [test36](tests/terminal/test36.test.mjs) | Time out at the patience limit. | `timeout` only |
| [test37](tests/terminal/test37.test.mjs) | Check the type list for an error before any step. | None |
| [test38](tests/terminal/test38.test.mjs) | End a frozen click streak with an error. | `repeated_action` @3, `engine_error` @4 |
| [test39](tests/terminal/test39.test.mjs) | Verify the full result and input integrity for an empty error run. | None |
| [test40](tests/terminal/test40.test.mjs) | End a frozen click streak with a timeout. | `repeated_action` @3, `timeout` @4 |
| [test41](tests/terminal/test41.test.mjs) | Time out before any recorded step. | None |
| [test42](tests/terminal/test42.test.mjs) | End a frozen click streak with a block. | `repeated_action` @3, `blocked` @4 |
| [test43](tests/terminal/test43.test.mjs) | Block access before any recorded step. | None |

#### Guard decisions (6/6 passed)

| Test ID | Purpose | Verified result |
| --- | --- | --- |
| [test44](tests/guards/test44.test.mjs) | Compare `off_domain` and `would_submit` on the same step. | None in either run |
| [test45](tests/guards/test45.test.mjs) | Leave the allowed domain twice in live and completed runs. | `blocked` @4 (evidence 1 and 4) |
| [test46](tests/guards/test46.test.mjs) | Simulate submission on the last allowed step. | None |
| [test47](tests/guards/test47.test.mjs) | Dismiss a dialog and prevent a download in a successful run. | None |
| [test53](tests/guards/test53.test.mjs) | Interrupt a click streak with either guard flag and then click three times. | `repeated_action` @6 only |
| [test54](tests/guards/test54.test.mjs) | Time out after a simulated submission. | `timeout` @2 |

#### Combined findings and replay (1/1 passed)

| Test ID | Purpose | Verified result |
| --- | --- | --- |
| [test48](tests/combined/test48.test.mjs) | Start at index 10, trigger two rules together and analyze the run again. | `repeated_action` and `no_visual_change` @13, unchanged on replay |
