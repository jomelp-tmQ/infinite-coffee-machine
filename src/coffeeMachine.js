const { Lock } = require("./locks");
const { barista } = require("./barista");
const { brewer } = require("./brewer");
const { server } = require("./server");
const { manager } = require("./manager");
const orders = require("../data/orders.json");

async function startMachine() {
  const beans = new Lock();
  const water = new Lock();
  const cups = new Lock();
  const milk = new Lock();
  const sugar = new Lock();

  const jobs = orders.flatMap((order, i) => {
    const tasks = [];
    if (i % 4 === 0) tasks.push(barista(beans, water, cups, milk, sugar, order));
    else if (i % 4 === 1) tasks.push(brewer(beans, water, cups, milk, sugar, order));
    else if (i % 4 === 2) tasks.push(server(beans, water, cups, milk, sugar, order));
    else tasks.push(manager(beans, water, cups, milk, sugar, order));
    if (order.type === 'latte' || order.type === 'cappuccino') {
      if (i % 4 !== 0) tasks.push(barista(beans, water, cups, milk, sugar, order));
      if (i % 4 !== 2) tasks.push(server(beans, water, cups, milk, sugar, order));
    }
    return tasks;
  });

  await Promise.allSettled(jobs);
  console.log("☕ Machine run complete (or maybe not...)");
}

startMachine();

