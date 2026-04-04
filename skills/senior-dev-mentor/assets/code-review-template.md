# Code Review Template

## What to Look For

### Functionality
- [ ] Does the code do what it's supposed to do?
- [ ] Are edge cases handled?
- [ ] Is error handling appropriate?
- [ ] Are there any obvious bugs?

### Readability
- [ ] Are variable and function names descriptive?
- [ ] Is the code structure logical?
- [ ] Are comments helpful (not obvious)?
- [ ] Is the complexity appropriate?

### Performance
- [ ] Are there any obvious performance issues?
- [ ] Is data fetching efficient?
- [ ] Are expensive operations cached when appropriate?
- [ ] Is the bundle size impact reasonable?

### Security
- [ ] Is user input validated and sanitized?
- [ ] Are secrets properly handled?
- [ ] Is authentication/authorization correct?
- [ ] Are there any injection vulnerabilities?

### Maintainability
- [ ] Is the code DRY (Don't Repeat Yourself)?
- [ ] Are responsibilities properly separated?
- [ ] Is the code testable?
- [ ] Does it follow project conventions?

## Feedback Guidelines

### Positive Feedback
- Acknowledge good practices
- Highlight clever solutions
- Recognize learning and improvement

### Constructive Criticism
- Explain the "why" behind suggestions
- Provide specific examples
- Offer alternative approaches
- Link to documentation when helpful

### Questions to Ask
- "What happens if X is null here?"
- "Could this be simplified?"
- "How would you test this function?"
- "What's the performance impact of this approach?"