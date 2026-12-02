# Kiro Agent Hooks for Necro95 OS

## Overview

This directory contains Kiro Agent Hooks that automatically run quality checks when you save files. Hooks help maintain code quality by catching errors early in the development process.

## Active Hooks

### `on_file_save.json` - Auto TypeCheck & Test

**Trigger:** File save  
**Target Files:** `frontend/src/**/*.{ts,tsx}`, `backend/**/*.py`

**Actions:**
1. **TypeScript Type Check** - Runs `tsc --noEmit` on frontend files
2. **Frontend PBT** - Runs property-based tests with fast-check
3. **Backend PBT** - Runs property-based tests with Hypothesis

**Benefits:**
- ✅ Catch type errors immediately on save
- ✅ Verify invariants with property-based tests
- ✅ No manual test running needed
- ✅ Fast feedback loop

## How It Works

Kiro monitors file changes and executes configured hooks automatically:

```
Developer saves file
         ↓
Kiro detects change
         ↓
Runs TypeScript type check
         ↓
Runs property-based tests
         ↓
Shows ✅ or ❌ notification
```

## Hook Configuration

Hooks are configured in JSON format with:

- **trigger** - When to run (file_save, pre_commit, etc.)
- **filters** - Which files to watch (glob patterns)
- **actions** - Commands to execute
- **notifications** - Success/error messages

## Testing the Hook

1. Save any file in `frontend/src/`
2. Watch the Kiro output for test results
3. Fix any errors that appear
4. Save again to verify fixes

## Disabling Hooks

To temporarily disable hooks, rename the file:
```bash
mv on_file_save.json on_file_save.json.disabled
```

## Adding New Hooks

Create new JSON files in this directory following the same pattern. See Kiro documentation for all available triggers and actions.
