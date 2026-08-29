# Task Graph Contract

Every task contains: ID, objective, inputs, dependencies, skills, tools, outputs, acceptance criteria, verification command, files to update, and next tasks.

The orchestrator must not execute a task whose dependencies are incomplete. If a decision changes, mark impacted tasks STALE and regenerate only those tasks.
