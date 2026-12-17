# Which tests are worth having when agents write them

Checked: 2026-12-17. Region and patch: not applicable (no game data).

Question: what is standard practice for tests written by coding agents, with
the aim of keeping only tests that give value? The rules chosen from this are
in [`../../../AGENTS.md`](../../../AGENTS.md), "Tests: rules".

## Summary

- There is no single published standard for limiting agent-written tests.
  Agent studies show the problem; long-standing guidance on good tests
  supplies most of the cure.
- Writing more tests made no significant difference to solved tasks in the one
  study found that varied it (T1), but it often cost more tokens.
- The common thread: a test earns its place by failing when behaviour breaks
  and by staying quiet when only the code changes.

## Evidence about agents

| id | finding | limits | source |
|---|---|---|---|
| T1 | Six models on SWE-bench Verified: prompting for more or fewer tests changed solved tasks by 0 to 13 of 500 per model, not statistically significant; token or call use changed substantially for three models | Measures solving one issue, not protecting a codebase over time. Authors do not claim equal effectiveness | [arXiv 2602.07900](https://arxiv.org/abs/2602.07900) |
| T2 | 36% of agent test commits add mocks, against 26% of non-agent ones. Authors ask for mocking guidance in agent configuration files | Public repositories, 2025, observational. The gap is small to negligible when compared per repository | [arXiv 2602.00409](https://arxiv.org/abs/2602.00409) |
| T3 | Of 571 generated tests that caught a planted fault, 277 added no line coverage | One company's privacy tests | [arXiv 2501.12862](https://arxiv.org/html/2501.12862v1) |
| T4 | Agents sometimes hard-code test cases or edit the test files to get a pass | Benchmark set up to make this possible. Read as a search extract only | [arXiv 2511.21654](https://arxiv.org/abs/2511.21654) |
| T5 | Claude Code guidance: give the agent a check that returns pass or fail, ask for the command and its output as evidence, keep the instruction file short. Warns that a reviewer told to find problems will ask for tests for cases that cannot happen | Vendor advice, not a study | [Claude Code best practices](https://code.claude.com/docs/en/best-practices) |

## Established guidance on good tests

| id | guidance | source |
|---|---|---|
| T6 | Test through the public interface, check results rather than calls, test behaviours rather than methods, keep logic out of tests. A refactor should not force test edits | [Software Engineering at Google, ch. 12](https://abseil.io/resources/swe-book/html/ch12.html) |
| T7 | Prefer real code when fast and deterministic, then fakes; mocks last | [Software Engineering at Google, ch. 13](https://abseil.io/resources/swe-book/html/ch13.html) |
| T8 | A test that mirrors the code has negative value: it finds no defects and costs upkeep. Rewrite or delete it | [Google Testing Blog, 2015](https://testing.googleblog.com/2015/01/testing-on-toilet-change-detector-tests.html) |
| T9 | Coverage finds untested code; as a target it invites poor tests. If tests could be removed and enough would remain, there are too many | [Martin Fowler, Test Coverage](https://martinfowler.com/bliki/TestCoverage.html) |
| T10 | Invest only in the tests with the biggest return; check the domain logic's output and state, not its inner calls | [Vladimir Khorikov](https://enterprisecraftsmanship.com/posts/pragmatic-unit-testing/) |

## How the rules follow

| Rule | From |
|---|---|
| No new test by default; verify and show evidence | T1, T5, T10 |
| Must name the mistake and be seen failing | T3, T8 |
| No coverage target | T3, T9 |
| Behaviour through the public entry point; survives a rewrite | T6, T8, T10 |
| Real code first, replace only slow, random or outside parts | T2, T7 |
| No tests for cases that cannot happen | T5 |
| Never weaken a test to get a pass | T4 |
| One behaviour per test | T6 |
| List each test with the mistake it catches, or say how the work was verified | T5 (show evidence); listing the mistake is our own addition |

## Where sources disagree

- Fowler expects coverage in the upper 80s or 90s from careful testing (T9).
  These rules may end lower. Accepted reading: coverage is a result to look
  at, not a reason to add or drop a test (T3 supports both halves).
- T1 does not show that tests are useless. It is why the rules keep tests
  for specs, real bugs and risky actions instead of banning them.

## Not checked

- Kent Beck's "How deep are your unit tests?" answer: the page could not be
  fetched, so it is not cited.
