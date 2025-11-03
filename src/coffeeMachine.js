const { Lock } = require("./locks");
const { barista } = require("./barista");
const { brewer } = require("./brewer");
const orders = require("../data/orders.json");

async function startMachine() {
  const beans = new Lock();
  const water = new Lock();

  const jobs = orders.map((order, i) => {
    if (i % 2 === 0) return barista(beans, water, order.id);
    else return brewer(beans, water, order.id);
  });

  await Promise.allSettled(jobs);
  console.log("☕ Machine run complete (or maybe not...)");
}

startMachine();

