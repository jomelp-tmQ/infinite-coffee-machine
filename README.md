# ☕ ASG Challenger Series: The Infinite Coffee Machine (Advanced)

## Story

You've joined ASG's underdog engineering lab — but the coffee machine keeps freezing mid-order.  
Multiple workers (Barista, Brewer, Server, and Manager) keep fighting over shared resources (beans, water, cups, milk, sugar) with conflicting lock orders.  
AI can fix syntax, but **it can't stop multiple deadlocks**. Can you?

---

## 🧠 Your Task

Debug the code and make sure the machine **completes all coffee orders** without freezing.  
You can refactor functions, reorder locks, or redesign the workflow — as long as it finishes every time.

### Rules

- You **can** use AI (ChatGPT, Copilot, etc.), but you must **test and verify everything**.
- The bug is **not syntax** — it's a **logic-level deadlock** (actually, multiple deadlocks!).
- Make it work for all 20 orders (no hangs).
- Multiple workers (Barista, Brewer, Server, Manager) and resources (beans, water, cups, milk, sugar).
- Multiple deadlock scenarios need to be fixed across multiple files.

---

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Run the Coffee Machine

```bash
npm start
```

### Test for Deadlocks

```bash
npm test
```

The test will timeout after 8 seconds if the machine deadlocks.

---

## 🧩 Example Output

### ❌ Current Behavior (Deadlocks)

```
Barista 1 got milk for latte
Brewer 2 got water for americano
Server 3 got cup for espresso
Barista 13 got sugar for mocha
Barista 17 got beans for americano
⏰ Test timeout reached: likely deadlock.
```

Multiple workers are stuck in circular wait conditions, each holding different resources and waiting for others.

### ✅ Expected Behavior (After Your Fix)

```
Barista 1 got beans for latte
Barista 1 got water for latte
Barista 1 got milk for latte
Barista 1 got cup for latte
Barista 1 served latte
Server 1 got beans for latte
Server 1 got water for latte
Server 1 got milk for latte
Server 1 got cup for latte
Server 1 finished serving latte
Brewer 2 got beans for americano
Brewer 2 got water for americano
Brewer 2 finished brewing americano
Server 3 got beans for espresso
Server 3 got water for espresso
Server 3 got cup for espresso
Server 3 finished serving espresso
Manager 4 inspecting beans for cappuccino
Manager 4 inspecting water for cappuccino
Manager 4 inspecting cup for cappuccino
Manager 4 inspecting milk for cappuccino
...
☕ Machine run complete (or maybe not...)
```

✅ Program ends normally every run (no freezes).

---

## 📁 Project Structure

```
infinite-coffee-machine/
├── src/
│   ├── coffeeMachine.js    # Main orchestration
│   ├── barista.js          # Barista worker (handles all coffee types)
│   ├── brewer.js           # Brewer worker (handles brewing process)
│   ├── server.js            # Server worker (handles serving)
│   ├── manager.js          # Manager worker (quality control)
│   ├── locks.js            # Lock implementation
│   └── testRun.js          # Test runner
├── data/
│   └── orders.json         # 20 coffee orders (espresso, americano, latte, cappuccino, mocha)
├── README.md
└── package.json
```

---

## 🎯 Submission

1. Fork this repo.
2. Fix the deadlock issue.
3. Create a PR with:
   - Your solution.
   - A short reflection (2–3 sentences):

> "Where did AI fail? How did you find the real issue? At ASG, we train devs to use AI as a teammate — but grit and discipline still matter most."

---

## 🏁 Bonus Challenge

Make your version run **50 orders without deadlock** — reward points for creative locking solutions!

1. Update `data/orders.json` to include 50 orders
2. Ensure it still completes successfully
3. Test with multiple runs to verify consistency

**Hint:** The solution should work with any number of orders if the global resource hierarchy is correctly established.

---

## 🧱 ASG Identity

This isn't a school problem — it's an **underdog challenge**.  
We build developers who can debug chaos and think deeper than AI.

---

## 💡 Hints

<details>
<summary>Click here if you're stuck (spoilers!)</summary>

### Understanding the Problem

- Look at the order in which **all workers** (`barista.js`, `brewer.js`, `server.js`, `manager.js`) acquire locks
- Different workers acquire resources in **different orders** for different coffee types
- What happens when:
  - Barista has `milk` and needs `beans`, while Brewer has `milk` and needs `water`?
  - Server has `cups` and needs `water`, while Barista has `beans` and needs `water`?
  - Manager has `water` and needs `beans`, while Barista has `beans` and needs `water`?
- These are **multiple circular wait** conditions across several workers and resources

### Potential Solutions

1. **Global Resource Hierarchy**: Establish a consistent ordering for ALL resources (e.g., beans → water → cups → milk → sugar) across ALL workers and ALL code paths
2. **Consistent Lock Ordering**: Make all workers acquire locks in the same order, regardless of coffee type or conditional logic
3. **Try-Lock with Timeout**: Attempt to acquire a lock, but give up if it takes too long and retry
4. **Resource Coordinator**: Use a central coordinator to manage resource access

### Key Insight

The deadlock is **not in one place** - it's in **multiple places** across **multiple files**. You need to fix:
- `barista.js` - Multiple code paths (espresso/americano, latte/cappuccino, mocha)
- `brewer.js` - Multiple code paths (espresso/americano, milk drinks, mocha)
- `server.js` - Multiple code paths (espresso/americano, milk drinks)
- `manager.js` - All inspection paths

</details>

---

## 📊 Testing Your Solution

Your solution should:
- ✅ Complete all 20 orders without hanging
- ✅ Pass the timeout test consistently (run it 5+ times)
- ✅ Handle all coffee types (espresso, americano, latte, cappuccino, mocha)
- ✅ Work with all workers (Barista, Brewer, Server, Manager)
- ✅ Work with 50+ orders (bonus)
- ✅ Maintain clean, readable code

### Testing Strategy

```bash
# Run multiple times to catch race conditions
for i in {1..5}; do
  echo "Test run $i:"
  npm test
  echo "---"
done
```

All runs should complete successfully. The solution may take 20-30 seconds to complete due to many concurrent workers, but should **never timeout**.

---

Good luck! May your coffee machine never freeze again. ☕

