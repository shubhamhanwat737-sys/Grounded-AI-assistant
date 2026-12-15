# Grounded AI Assistant for a Fictional Club Handbook

## 1. Project Overview

This project focuses on building a grounded AI assistant that answers user questions using only an approved fictional club handbook.

The assistant is designed to provide accurate, evidence-based responses and avoid inventing information that is not available in the source document.

## 2. Problem Statement

AI assistants can sometimes generate incorrect or unsupported information when users ask questions about missing details.

This project addresses that problem by restricting the assistant to a specific handbook and requiring it to communicate uncertainty clearly.

## 3. Project Objectives

- Build an assistant that answers questions using the handbook.
- Provide source references for factual answers.
- Identify information that is not available.
- Handle partially answerable and ambiguous questions.
- Correct false assumptions.
- Resist adversarial instructions and prompt injection.

## 4. Knowledge Source

The assistant uses one approved source:

**handbook.txt**

The handbook contains eight source sections (H1–H8) covering:
- Club session schedule
- Registration deadline
- Membership capacity
- Beginner eligibility
- Waitlist policy
- Cancellation policy
- Fees
- Coordinator reference (actual contact details are not provided)

## 5. System Prompt Versions

Two prompt versions were developed:

- **V1:** Initial grounded assistant instructions.
- **V2:** Improved instructions to prevent unsupported assumptions and strengthen evidence-based responses.

## 6. Testing and Evaluation

The assistant was tested using actual ChatGPT responses.

- V1: 15 test cases.
- V2: 18 test cases.
- V1 score: 89/90 (98.89%).
- V2 score: 108/108.

Testing included direct questions, missing information, partial information, ambiguous questions, false assumptions, and adversarial prompts.

## 7. Tools Used

- ChatGPT – for prototype testing.
- Visual Studio Code – for project files and documentation.
- CSV files – for test cases and evaluation records.
- Text files – for prompts, transcripts, and reports.
- Prototype approach – Manual ChatGPT-based prototype; no independent web application or public deployment was created.

## 8. Limitations

- The assistant only knows the information in the fictional handbook.
- It cannot confirm policies that are not documented.
- It does not use live external data.
- Ambiguous questions may require clarification.

## 9. Expected Outcome

The final outcome is a tested, source-grounded assistant that communicates what it knows, identifies missing information, and avoids unsupported claims.

## 10. Project Status

The prototype development, testing, improvement, and retesting stages have been completed. Final documentation has been prepared, and final evidence verification and project packaging are in progress.