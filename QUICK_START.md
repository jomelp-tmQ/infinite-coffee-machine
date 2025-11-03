# ⚡ Quick Start Guide

## For Challenge Administrators

### What You Have

A complete coding challenge featuring a deadlocking async coffee machine that requires human reasoning to debug (AI-resistant).

---

## 🎯 Quick Commands

```bash
# Test the deadlock (should timeout after 8 seconds)
npm test

# Run the coffee machine directly (will hang)
npm start

# Run multiple tests to verify consistency
for i in {1..5}; do echo "Run $i:"; npm test; echo "---"; done
```

---

## 📋 File Guide

### Participant-Facing Files (DISTRIBUTE THESE)
- `src/` - All source code with the deadlock bug
- `data/orders.json` - 15 coffee orders
- `data/orders-50.json` - 50 orders for bonus challenge
- `README.md` - Challenge instructions
- `package.json` - Project setup

### Internal Files (KEEP PRIVATE)
- `INTERNAL_JUDGING_GUIDE.md` - Judging rubric and criteria
- `SOLUTION_REFERENCE.md` - Complete solution walkthrough
- `DEPLOYMENT_CHECKLIST.md` - Distribution guide
- `PROJECT_SUMMARY.md` - Technical overview
- `QUICK_START.md` - This file

---

## 🚀 Deploy to Participants

### Option 1: Clean Public Repository

```bash
# Initialize git and push
git init
git add .
git commit -m "ASG Coffee Machine Challenge"
git remote add origin <your-repo-url>
git push -u origin main
```

### Option 2: Keep Two Repos (Recommended)

**Public Repo** (participants):
- src/
- data/
- README.md
- package.json
- .gitignore

**Private Repo** (judges):
- All files above PLUS internal docs

---

## 🧪 Verify the Challenge

```bash
# Should deadlock (timeout after a few seconds)
timeout 5 node src/coffeeMachine.js
```

**Expected Output:**
```
Barista 1 got beans
Brewer 2 got water
(hangs forever - deadlocked)
```

---

## 📧 Announce to Participants

**Template:**

```
🏆 NEW CHALLENGE: The Infinite Coffee Machine

Two async workers keep deadlocking while making coffee.
AI can suggest fixes, but only you can verify them.

⏱️ Time: 1.5-2 hours
🎯 Difficulty: 7/10
💡 Skills: Node.js, Async/Await, Deadlocks

How to participate:
1. Fork: [repo-url]
2. Fix the deadlock
3. Test thoroughly (npm test should pass)
4. Submit PR with 2-3 sentence reflection

Deadline: [Date]
Questions: [Support channel]

This is where grit beats AI. ☕
```

---

## 🏆 Judging Quick Reference

### Test Submission
```bash
cd <participant-repo>
npm install
for i in {1..5}; do npm test; done
```

All 5 runs should complete without timeout.

### Scoring (out of 100)
- 30 pts: Deadlock resolved
- 20 pts: Logic clarity
- 20 pts: Reflection quality
- 15 pts: Code readability
- 15 pts: Bonus (50+ orders)

### Red Flags
- ❌ Removed locks entirely
- ❌ Added random delays instead of fixing root cause
- ❌ No understanding in reflection

### Green Flags
- ✅ Consistent lock ordering
- ✅ Tests pass reliably
- ✅ Clear explanation of the deadlock

---

## 🔧 Troubleshooting

### "It's not deadlocking!"

Run this 5 times:
```bash
timeout 5 node src/coffeeMachine.js
```

Should hang 5/5 times. If not:
- Check that barista.js acquires beans → water
- Check that brewer.js acquires water → beans
- Increase sleep times in workers

### "Participants are stuck"

**Hint Progression:**

1. *Gentle:* "Look at the order in which resources are acquired"
2. *Medium:* "What happens when A holds beans and waits for water, while B holds water and waits for beans?"
3. *Strong:* "Try making both workers acquire locks in the same order"
4. *Spoiler:* Share relevant parts of SOLUTION_REFERENCE.md

---

## 📊 Success Metrics

Track these after launch:

- Participants attempted: _____
- Participants completed: _____
- Average solve time: _____
- Most common solution: _____
- Reflection quality (avg): _____

---

## ⚡ One-Liner Summary

**What:** Async deadlock challenge  
**Why:** Teach concurrency + AI limitations  
**How:** Fix lock ordering in coffee machine simulation  
**Time:** 1.5-2 hours  
**Difficulty:** 7/10  

---

## 🎯 Current Status

✅ Challenge complete and tested  
✅ Deadlock reproduces 100% of time  
✅ Documentation complete  
✅ Ready for distribution  

**Next Step:** Choose distribution option and announce to participants

---

**Questions?** See `INTERNAL_JUDGING_GUIDE.md` for details.

**Good luck!** ☕

