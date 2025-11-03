# ☕ ASG Challenger Series: The Infinite Coffee Machine (Advanced)

## Story

You've joined ASG's underdog engineering lab — but the coffee machine keeps freezing mid-order.  
Two workers (Barista and Brewer) keep fighting over beans and water.  
AI can fix syntax, but **it can't stop a deadlock**. Can you?

---

## 🧠 Your Task

Debug the code and make sure the machine **completes all coffee orders** without freezing.  
You can refactor functions, reorder locks, or redesign the workflow — as long as it finishes every time.

### Rules

- You **can** use AI (ChatGPT, Copilot, etc.), but you must **test and verify everything**.
- The bug is **not syntax** — it's a **logic-level deadlock**.
- Make it work for all 15 orders (no hangs).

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
Barista 1 got beans
Brewer 2 got water
⏰ Test timeout reached: likely deadlock.
```

### ✅ Expected Behavior (After Your Fix)

```
Barista 1 got beans
Brewer 2 got water
Barista 1 got water
Barista 1 served coffee
Brewer 2 got beans
Brewer 2 finished brewing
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
│   ├── barista.js          # Barista worker
│   ├── brewer.js           # Brewer worker
│   ├── locks.js            # Lock implementation
│   └── testRun.js          # Test runner
├── data/
│   └── orders.json         # Coffee orders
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

Update `data/orders.json` to include 50 orders and ensure it still completes successfully.

---

## 🧱 ASG Identity

This isn't a school problem — it's an **underdog challenge**.  
We build developers who can debug chaos and think deeper than AI.

---

## 💡 Hints

<details>
<summary>Click here if you're stuck (spoilers!)</summary>

### Understanding the Problem

- Look at the order in which `barista.js` and `brewer.js` acquire locks
- What happens when Barista has beans and needs water, while Brewer has water and needs beans?
- This is called a **circular wait** condition

### Potential Solutions

1. **Consistent Lock Ordering**: Make both workers acquire locks in the same order
2. **Try-Lock with Timeout**: Attempt to acquire a lock, but give up if it takes too long
3. **Resource Hierarchy**: Always acquire lower-priority resources first
4. **Lock-Free Design**: Use a queue or coordinator to manage resource access

</details>

---

## 📊 Testing Your Solution

Your solution should:
- ✅ Complete all 15 orders without hanging
- ✅ Pass the timeout test consistently (run it 5+ times)
- ✅ Work with 50+ orders (bonus)
- ✅ Maintain clean, readable code

---

Good luck! May your coffee machine never freeze again. ☕

