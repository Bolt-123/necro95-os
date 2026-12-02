# 🧪 Testing Guide - Necro95 OS

## Overview

Necro95 OS uses **Property-Based Testing (PBT)** to verify critical system invariants. PBT generates thousands of random test cases to ensure the system behaves correctly under all conditions.

---

## 🎯 Why Property-Based Testing?

Traditional unit tests check specific examples:
```typescript
// Traditional test
expect(focusWindow(window1)).toHaveZIndex(101)
```

Property-based tests verify invariants across **all possible inputs**:
```typescript
// Property-based test
forAll(windows, focusIndex => {
  // After focusing ANY window at ANY index,
  // the focused window MUST have the highest z-index
  expect(focusedWindow.zIndex).toBeGreaterThan(allOtherWindows)
})
```

This catches edge cases that manual tests miss!

---

## 🏗️ Test Structure

### Frontend Tests (fast-check)
- **Location:** `frontend/src/__tests__/`
- **Framework:** Vitest + fast-check
- **Coverage:** Window management, agent routing

### Backend Tests (Hypothesis)
- **Location:** `backend/tests/`
- **Framework:** pytest + Hypothesis
- **Coverage:** Action validation, command routing

---

## 🚀 Running Tests

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with UI
npm run test:ui

# Run tests once (for CI)
npm test -- --run
```

### Backend Tests

```bash
cd backend

# Run all tests
python -m pytest tests/ -v

# Run with coverage
python -m pytest tests/ -v --cov=.

# Run specific test file
python -m pytest tests/test_agent_routing.py -v

# Run with more examples (slower, more thorough)
python -m pytest tests/ -v --hypothesis-seed=random
```

---

## 📋 Test Suites

### Frontend: Window Manager Tests

**File:** `frontend/src/__tests__/window-manager.test.ts`

#### Z-Index Invariants
- ✅ Focused window always has highest z-index
- ✅ Z-indexes are never negative
- ✅ Z-indexes increment monotonically

#### Desktop Bounds Clamping
- ✅ Windows are clamped to screen bounds
- ✅ Windows never go completely off-screen
- ✅ Clamping preserves minimum visibility

#### Window State Consistency
- ✅ Minimized windows are always open
- ✅ Window IDs are unique
- ✅ Window sizes are within valid ranges

#### Window Collection Operations
- ✅ Count invariant maintained after open/close
- ✅ Filtering minimized windows is correct

**Example Property:**
```typescript
it('should maintain unique z-indexes after focus', () => {
  fc.assert(
    fc.property(
      fc.array(windowStateArb, { minLength: 2, maxLength: 10 }),
      fc.integer({ min: 0, max: 9 }),
      (windows, focusIndex) => {
        // ... focus logic ...
        // INVARIANT: Focused window has highest z-index
        return otherWindows.every(w => w.zIndex < focused.zIndex)
      }
    ),
    { numRuns: 1000 } // Tests with 1000 random cases!
  )
})
```

---

### Frontend: Agent Action Tests

**File:** `frontend/src/__tests__/agent-actions.test.ts`

#### Action Routing Invariants
- ✅ Actions have valid structure (app, command, content)
- ✅ Action sequences maintain order
- ✅ Routing respects app types

#### Command-App Compatibility
- ✅ Write commands → Notepad
- ✅ Draw commands → NecroPaint
- ✅ Terminal commands → Ghost Terminal

#### Action Content Validation
- ✅ Write actions have content
- ✅ Empty content handled gracefully
- ✅ Very long content (5000+ chars) works

#### Multi-Action Workflows
- ✅ Multiple apps can be targeted
- ✅ Actions execute independently
- ✅ Deduplication works correctly

**Example Property:**
```typescript
it('should route write commands to notepad', () => {
  fc.assert(
    fc.property(
      fc.array(agentActionArb, { minLength: 1, maxLength: 20 }),
      (actions) => {
        const writeActions = actions.filter(a => a.command === 'write')
        // INVARIANT: Write commands go to notepad
        return writeActions.every(a => a.app === 'notepad')
      }
    ),
    { numRuns: 500 }
  )
})
```

---

### Backend: Agent Routing Tests

**File:** `backend/tests/test_agent_routing.py`

#### Action Validation
- ✅ All actions have required fields (app, command)
- ✅ Valid inputs always create valid actions
- ✅ Action sequences maintain order

#### Command Routing
- ✅ Demo responses have correct structure
- ✅ Story keywords → Notepad
- ✅ Pixel art keywords → NecroPaint
- ✅ Terminal keywords → Ghost Terminal

#### Content Handling
- ✅ Long content (1000+ chars) handled
- ✅ Action arrays maintain length invariant

#### Edge Cases
- ✅ Empty messages handled gracefully
- ✅ Very long messages (10000+ chars) don't crash
- ✅ Empty action arrays are valid
- ✅ Maximum action count (10) works

#### System Invariants
- ✅ Every response has speech text
- ✅ Actions can be serialized/deserialized

**Example Property:**
```python
@given(st.text(min_size=1, max_size=100))
@settings(max_examples=500)
def test_response_always_has_speech(self, message: str):
    """Property: Every response must have speech text"""
    response = generate_demo_response(message)
    
    # INVARIANT: Response always has speech
    assert response.speech is not None
    assert len(response.speech) > 0
```

---

## 🔧 Kiro Agent Hooks

### Auto-Run Tests on Save

Kiro hooks automatically run tests when you save files!

**Hook:** `.kiro/hooks/on_file_save.json`

**What it does:**
1. Detects when you save a `.ts`, `.tsx`, or `.py` file
2. Runs TypeScript type checking
3. Runs property-based tests
4. Shows ✅ or ❌ notification

**Configuration:**
```json
{
  "trigger": "file_save",
  "filters": {
    "paths": [
      "frontend/src/**/*.tsx",
      "frontend/src/**/*.ts",
      "backend/**/*.py"
    ]
  },
  "actions": [
    {
      "command": "cd frontend && npx tsc --noEmit",
      "description": "Type check TypeScript"
    },
    {
      "command": "cd frontend && npm test -- --run",
      "description": "Run frontend PBT"
    },
    {
      "command": "cd backend && python -m pytest tests/",
      "description": "Run backend PBT"
    }
  ]
}
```

**Benefits:**
- ⚡ Instant feedback on save
- 🐛 Catch errors before commit
- ✅ Verify invariants continuously
- 🔄 No manual test running needed

---

## 📊 Test Coverage

### What's Tested

✅ **Window Manager (Frontend)**
- Z-index management (3 properties, 2000 cases)
- Desktop bounds clamping (2 properties, 1500 cases)
- Window state consistency (3 properties, 2000 cases)
- Collection operations (2 properties, 1000 cases)

✅ **Agent Actions (Frontend)**
- Action routing (3 properties, 2000 cases)
- Command compatibility (3 properties, 1500 cases)
- Content validation (3 properties, 1000 cases)
- Multi-action workflows (3 properties, 1500 cases)
- Edge cases (3 properties, 1000 cases)

✅ **Agent Routing (Backend)**
- Action validation (3 properties, 1300 cases)
- Command routing (4 properties, 1100 cases)
- Content handling (2 properties, 400 cases)
- Edge cases (4 properties, 350 cases)
- System invariants (3 properties, 1300 cases)

**Total:** ~16,000 generated test cases!

### What's NOT Tested

- UI rendering (manual testing required)
- Animation smoothness (subjective)
- API integration with real Gemini (would require API key)
- Browser compatibility (manual testing)

---

## 🎓 Understanding Property-Based Tests

### Traditional Testing
```typescript
// Tests 1 specific case
test('focus window increases z-index', () => {
  const window = { zIndex: 5 }
  focusWindow(window)
  expect(window.zIndex).toBe(6)
})
```

### Property-Based Testing
```typescript
// Tests 1000 random cases
test('focus always increases z-index', () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 0, max: 1000 }),
      (currentZ) => {
        const window = { zIndex: currentZ }
        focusWindow(window)
        // PROPERTY: New z-index > old z-index (always!)
        return window.zIndex > currentZ
      }
    ),
    { numRuns: 1000 }
  )
})
```

**Benefits:**
- Finds edge cases you didn't think of
- Tests more scenarios with less code
- Focuses on "what should always be true" (invariants)
- Automatically shrinks failing cases to minimal examples

---

## 🐛 Debugging Failed Properties

If a property test fails, you'll see:

```
Error: Property failed after 234 runs
Seed: 1234567890
Failing case: { zIndex: -1, ... }
```

**To reproduce:**
```typescript
fc.assert(
  fc.property(...),
  { 
    seed: 1234567890,  // Use seed from error
    path: "234"        // Use path from error
  }
)
```

**To debug:**
1. Check the failing case values
2. Understand why the invariant was violated
3. Fix the code or update the property
4. Re-run tests to verify

---

## 📈 Extending Tests

### Add a New Property Test (Frontend)

```typescript
// In frontend/src/__tests__/window-manager.test.ts
it('should maintain your new invariant', () => {
  fc.assert(
    fc.property(
      windowStateArb,  // Use existing arbitrary
      (window) => {
        // Your test logic
        return true  // Your invariant check
      }
    ),
    { numRuns: 500 }
  )
})
```

### Add a New Property Test (Backend)

```python
# In backend/tests/test_agent_routing.py
@given(agent_action_strategy())
@settings(max_examples=500)
def test_your_new_invariant(self, action: AgentAction):
    """Property: Your invariant description"""
    # Your test logic
    assert your_invariant_holds
```

---

## 🎯 Best Practices

### Writing Good Properties

✅ **DO:**
- Test invariants (things that should always be true)
- Use descriptive property names
- Start with reasonable ranges (min/max)
- Run at least 100 examples per property

❌ **DON'T:**
- Test implementation details
- Assume specific random values
- Write flaky tests that sometimes pass/fail
- Test UI rendering with PBT

### Good vs Bad Properties

**❌ Bad:** Tests specific implementation
```typescript
test('window uses exact formula', () => {
  expect(calculateZ(window)).toBe(window.id * 2 + 100)
})
```

**✅ Good:** Tests invariant
```typescript
test('focused window has highest z-index', () => {
  fc.assert(fc.property(windows, (w) => {
    const focused = focusWindow(w[0])
    return w.every(other => other.zIndex < focused.zIndex)
  }))
})
```

---

## 🏃 CI/CD Integration

### GitHub Actions Example

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: cd frontend && npm install
      - run: cd frontend && npm test -- --run

  backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-python@v4
      - run: cd backend && pip install -r requirements.txt
      - run: cd backend && python -m pytest tests/ -v
```

---

## 📚 Resources

### Fast-Check (Frontend)
- Docs: https://fast-check.dev/
- GitHub: https://github.com/dubzzz/fast-check

### Hypothesis (Backend)
- Docs: https://hypothesis.readthedocs.io/
- GitHub: https://github.com/HypothesisWorks/hypothesis

### Property-Based Testing
- Article: https://increment.com/testing/in-praise-of-property-based-testing/
- Book: "Property-Based Testing with PropEr, Erlang, and Elixir"

---

## 🎉 Summary

Necro95 OS uses property-based testing to:

✅ Verify 20+ critical invariants  
✅ Test with 16,000+ generated cases  
✅ Auto-run on file save via Kiro hooks  
✅ Catch edge cases traditional tests miss  
✅ Maintain code quality continuously  

**Result:** High confidence that window management and agent routing work correctly under all conditions! 🎃👻
