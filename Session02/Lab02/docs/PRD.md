# Nihongo Quick — PRD v1 (draft)

> Drafted from the existing problem statement and implementation. Product/Spec owner must review and edit this document before treating it as approved.

## 1. Goal

Help a single Japanese learner look up words, save vocabulary, and review saved words in a short quiz without creating an account.

## 2. Users and roles

| Role | Description | What they can do |
|---|---|---|
| Learner | Single user of the local app | Search the dictionary, manage vocabulary, and take a quiz |

## 3. User stories and acceptance criteria

### US-01 (Must) — Manage vocabulary

As a learner, I want to create, view, edit, and delete vocabulary entries so that I can maintain a study list.

- **Given** valid word and meaning values, **when** I save an entry, **then** it appears in the list and is stored in SQLite.
- **Given** an existing entry, **when** I edit or delete it, **then** the list and stored record reflect that change.

### US-02 (Must) — Search the dictionary

As a learner, I want to search Jisho so that I can see Japanese words and English definitions.

- **Given** a non-empty search term, **when** I submit it, **then** the app displays the returned Japanese words, readings, and definitions.
- **Given** an empty search term, **when** the API receives the request, **then** it returns HTTP 400 with a JSON error.

### US-03 (Must) — Practice with a quick quiz

As a learner, I want to answer a short vocabulary quiz so that I can review saved words.

- **Given** at least one saved vocabulary entry, **when** I start the quiz, **then** the app presents a question with answer choices.
- **Given** an active quiz question, **when** I choose an answer, **then** the app records the response and updates the score.

### US-04 (Must) — Validate vocabulary input

As a learner, I want invalid entries rejected so that my study list remains usable.

- **Given** a request with missing or invalid required vocabulary fields, **when** I save it, **then** the API returns HTTP 400 with a JSON error.
- **Given** an invalid save request, **when** the API rejects it, **then** no vocabulary record is created or changed.

## 4. Data model

| Entity | Fields |
|---|---|
| Vocabulary | `id`, `word`, optional `reading`, `meaning`, `createdAt` |

## 5. Main flow

Search a word, save it to the vocabulary list, and review saved entries in Quick Quiz.

## 6. Constraints

- React, Vite, TypeScript, Express, Prisma, and SQLite for local development.
- Dictionary lookups use Jisho through the backend API.
- No login is required.

## 7. Out of scope

- User accounts and authentication.
- Paid dictionary services.
- Cloud deployment and shared multi-user vocabulary lists.

## 8. Open questions

- Product/Spec owner: review the Must priorities and acceptance criteria, then record any changes before this PRD is considered final.
