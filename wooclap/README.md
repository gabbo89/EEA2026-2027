# Live questions with Wooclap

This folder is for the lecturer and is not published on the website (it is listed under `exclude` in `_config.yml`).

## What is on the website

Each tutorial page contains boxes like this one, placed at the moment of the lesson when the question should be asked:

```liquid
{% capture q %}Predict: which base will be almost missing in read 1?{% endcapture %}
{% include wooclap.html id="L1-Q1" question=q %}
```

The box shows the question number, the question text and the link `app.wooclap.com/<event code>`. The answer options are shown only in Wooclap, so students vote before they see the discussion.

Settings in `_config.yml`:

```yaml
wooclap:
  enabled: true          # false hides every box (e.g. after the course)
  event_code: "EEA2027"  # the code of your Wooclap event
```

A single box can point to another event with `code="OTHERCODE"` in the include.

## Setting up the event

1. Create one Wooclap event for the course and set its code (pencil icon next to the code) to the value in `_config.yml`. Codes contain only letters and numbers and must be unique on Wooclap.
2. In the event choose *Import questions > Import from an Excel file* and download Wooclap's template.
3. Copy the questions from `question_bank.xlsx` into the template: question text, the four choices and the correct choice. Use the `ID` (e.g. `L1-Q1`) as the start of the question title, so that the numbers on the website and in Wooclap match.
4. Keep the questions in the order of the bank: during the lesson you advance to the next question when you reach the box on the page.

`question_bank.xlsx` / `.csv` columns: ID, lesson, when to ask it, type (MCQ or POLL), question, choices 1-4, correct choice, correct answer text, explanation to use in the discussion, and the page where the box is placed.

## Suggested use in class (peer instruction)

1. Show the question, let students vote individually (1-2 minutes), without showing the results.
2. If the votes are split (roughly 30-70% correct), ask students to discuss with their neighbour for 2 minutes and vote again.
3. Show the results and discuss with the explanation column.

"Predict" questions are asked before running the command or drawing the plot; the students then check their prediction on the real output.

## Adding a question

Add a row to `question_bank.xlsx` with the next ID of the lesson, insert the two-line include shown above in the page, and add the same question to the Wooclap event.
