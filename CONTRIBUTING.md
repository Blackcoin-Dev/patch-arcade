# Write a puzzle in one file

Pick an original example with a single clear cause. Imagine someone reading it on a phone between classes.

New issues go to the maintainer for triage. If you see only the maintainer assigned, you can still volunteer. Leave a comment describing your idea and check for anyone already working on it.

1. Fork the repository. Append one object to the end of [puzzles.json](puzzles.json). Keep the existing order so shared challenge numbers keep working.
2. Replace the sample below with your own example. Use a unique filename ending in `.py`, `.js` or `.sql`. Target Python 3, modern JavaScript or SQLite.
3. Count lines from **1**, including blank lines. Use 3–9 lines with at most 56 characters per line. Use spaces for indentation. The patch replaces exactly one line.
4. Reproduce the original outcome, apply your fix, then verify the expected outcome. Use small, safe examples you wrote yourself. Include the inputs or SQL fixture in the pull request.
5. Run `node --test` and try the new puzzle in a browser by appending `?p=N` to the local URL, replacing N with its new position. See the [local setup](README.md#run-it-locally).
6. Open a pull request. Include both observed results and why the patch works. A maintainer reviews the example before it can be published.

```json
{
  "file": "seconds.py",
  "title": "The slow clock",
  "goal": "Convert two minutes to seconds. The clock shows 62.",
  "code": [
    "minutes = 2",
    "seconds = minutes + 60",
    "print(seconds)"
  ],
  "line": 2,
  "fix": "seconds = minutes * 60",
  "why": "Each minute contributes 60 seconds. Multiplying by two gives 120."
}
```

## Good puzzle checks

- The prompt states what should happen and gives a concrete failure without naming the offending line.
- A reader can justify the fix from the prompt. Avoid hidden assumptions, multiple independent bugs or cosmetic changes.
- Include a boundary case that rules out a hardcoded answer.
- Keep secrets, personal data, network calls and destructive operations out of snippets.
- By contributing, you agree to license your contribution under the repository’s MIT License.

## Other ways to help

Try the game with a keyboard, a screen reader or a small screen. Report the puzzle number, browser, what you expected and what happened. Use the [issue forms](https://github.com/PatchArcade/patch-arcade/issues/new/choose). Put spoilers inside a collapsed details block.
