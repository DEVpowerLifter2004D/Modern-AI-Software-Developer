# Nihongo Quick – Product Requirements Document (v1 draft)

> Draft based on the supplied problem statement and current app. The team must perform the Lab02 human pass before treating this as approved. No human approval is claimed.

## 1. Goal

Give one Japanese learner a small web app to look up Japanese–English vocabulary, maintain a personal word list, and practice that list with a short quiz.

## 2. Users and roles

| Role | Description | What they can do |
|---|---|---|
| Learner | The single user of this local app | Search the dictionary, save and manage words, search the saved list, and take a quiz |

## 3. User stories and acceptance criteria

### US-01 (Must) – Manage vocabulary with full CRUD

**As a** learner, **I want** to create, view, update, and delete vocabulary entries, **so that** I can maintain my study list.

- **Given** valid word and meaning values, **when** I submit a new entry, **then** the API returns 201 and the entry appears in the list and persists in SQLite.
- **Given** an existing entry ID, **when** I request that ID, **then** the API returns that entry or a JSON 404 error if it does not exist.
- **Given** an existing entry, **when** I edit it or confirm deletion, **then** the list and database reflect the update or deletion.

### US-02 (Must) – Search Japanese–English vocabulary

**As a** learner, **I want** to search Japanese words and see English definitions, **so that** I can understand vocabulary I encounter.

- **Given** a non-empty keyword, **when** I submit a dictionary search, **then** the app shows matching Japanese forms, readings when provided, and English definitions returned by Jisho.
- **Given** an empty or non-string `q`, **when** the backend receives the search request, **then** it returns HTTP 400 with a JSON `{ "error": "..." }` response.

### US-03 (Must) – Save words from dictionary results

**As a** learner, **I want** to save a dictionary result to my vocabulary list, **so that** I can review it later.

- **Given** a result with a Japanese word and an English definition, **when** I choose to save it and confirm the entry, **then** it is stored in SQLite and appears in the saved list.
- **Given** a dictionary result with no English definition, **when** I choose to save it, **then** the app does not submit an invalid entry and explains which required value is missing.

### US-04 (Must) – Search saved vocabulary

**As a** learner, **I want** to search my saved vocabulary, **so that** I can find an entry without scanning the whole list.

- **Given** saved entries, **when** I enter text matching a word, reading, or meaning, **then** the list shows the matching entries.
- **Given** a search term that matches no saved entry, **when** I search, **then** the list shows no entries and a clear empty-result message.

### US-05 (Must) – Practice with multiple-choice quizzes

**As a** learner, **I want** to answer multiple-choice questions from my saved vocabulary, **so that** I can practice recalling meanings.

- **Given** at least two saved entries, **when** I open Quick Quiz, **then** the app presents a saved word and at least two selectable meaning choices.
- **Given** an active question, **when** I select an answer, **then** the app records the answer and prevents a second selection for that question.

### US-06 (Must) – View quiz score and correct answers

**As a** learner, **I want** to see my score and the right answer after a mistake, **so that** I can learn from the quiz.

- **Given** an incorrect answer, **when** the answer is evaluated, **then** the app displays the correct meaning.
- **Given** all quiz questions are answered, **when** the quiz ends, **then** the app displays the number correct and the total number of questions.

## 4. Data model

| Entity | Key fields | Relations |
|---|---|---|
| Vocabulary | `id`, `word`, optional `reading`, `meaning`, `createdAt` | None; one local user's list |

## 5. Main screens and user flow

1. **Dictionary:** enter a Japanese or English keyword and inspect Jisho results.
2. **Vocabulary:** save a result, search the saved list, create or edit an entry, and delete an entry.
3. **Quick Quiz:** answer questions based on saved entries, see corrections, and view the final score.

## 6. Measurable non-functional requirements

- On localhost, `GET /api/vocab` returns valid JSON within 1 second for a database containing up to 50 entries.
- At a 375 px viewport width, the learner can reach the search, vocabulary form, list actions, and quiz choices without horizontal page scrolling.
- For a non-empty dictionary query, the backend returns JSON with HTTP 200 when Jisho returns JSON; it returns a JSON error with HTTP 502 for an upstream error or non-JSON response.

## 7. Out of scope

- Authentication, registration, accounts, or multiple user roles.
- Lessons, spaced-repetition scheduling, social features, and payments.
- Paid dictionary services or cloud synchronization.

## 8. Constraints

- Single-user course project; no authentication or user-specific server authorization.
- React, Vite, and TypeScript client; Node.js, Express, and TypeScript server; Prisma with SQLite locally; zod request validation.
- Dictionary search uses Jisho through the backend and must not use mock data.
- Three-day course project scope; no unrelated feature work.

## 9. Open questions

- Product/Spec Owner and team: confirm the problem hypothesis, the save-from-result interaction, the six Must priorities, and the measurable non-functional targets.
- Each member: confirm the proposed starting role and provide their own student ID; none is inferred here.
- The team must edit this draft in the Lab02 human pass before calling it PRD v1.
