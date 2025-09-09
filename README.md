# flexicharge-backend
## 🛠️ How to Create a Squad Epic Issue Template

Each squad is encouraged to create their own **Squad Epic** issue template to help track sprint-level goals and progress. These epics are specific to your squad and should reflect what your team aims to achieve during a sprint.

### 📋 What Is a Squad Epic?

A Squad Epic is a structured issue type that includes:
- **Sprint Number** – Which sprint the epic belongs to
- **Squad Name** – Your squad's name
- **Description** – A summary of the squad's goals and deliverables

### 🧭 How to Set It Up

1. In your squad's repository, create a new file at: flexicharge-mypages/.github/ISSUE_TEMPLATE/squad-epic.yml
2. Use the following template structure:
```yaml
name: Squad Epic
description: Track high-level squad goals for a sprint
labels: [epic, squad]
body:
  - type: input
    id: sprint_number
    attributes:
      label: Sprint Number
      description: Enter the sprint number this epic belongs to.
      placeholder: e.g., 3

  - type: input
    id: squad_name
    attributes:
      label: Squad
      description: Enter the name of your squad.
      placeholder: e.g., Mobile Squad

  - type: textarea
    id: description
    attributes:
      label: Description
      description: Describe the squad epic and its goals for this sprint.
      placeholder: What is the squad aiming to achieve?  

Commit the file to your repository's default branch.
Add a .github/ISSUE_TEMPLATE/config.yml file to organize templates.  

blank_issues_enabled: false
issue_templates:
  - name: Squad Epic
    description: Track high-level squad goals for a sprint
    labels: [epic, squad]
    body: .github/ISSUE_TEMPLATE/squad-epic.yml
