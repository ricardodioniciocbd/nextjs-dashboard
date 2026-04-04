# Debugging Checklist

## Before You Start
- [ ] Can you reproduce the issue consistently?
- [ ] Do you have the exact error message?
- [ ] What was the last working state?
- [ ] What changed since it was working?

## Investigation Steps
- [ ] Check browser console for errors
- [ ] Verify network requests in DevTools
- [ ] Check server logs
- [ ] Validate input data
- [ ] Test in different environments

## Common Issues by Technology

### React/Next.js
- [ ] Component re-rendering issues
- [ ] State management problems
- [ ] Hydration mismatches
- [ ] Missing dependencies in useEffect

### Database/API
- [ ] Connection string issues
- [ ] Authentication problems
- [ ] Query syntax errors
- [ ] Rate limiting

### CSS/Styling
- [ ] Specificity conflicts
- [ ] Missing imports
- [ ] Responsive breakpoints
- [ ] Z-index stacking

## Resolution
- [ ] Fix applied and tested
- [ ] Root cause identified
- [ ] Prevention strategy documented
- [ ] Team notified if needed