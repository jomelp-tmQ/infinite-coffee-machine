const { Lock } = require("./locks");

async function brewer(beans, water, id) {
  await water.acquire();
  console.log(`Brewer ${id} got water`);

  await sleep(100 + Math.random() * 200);
  await beans.acquire(); // ⚠️ Deadlock trap
  console.log(`Brewer ${id} got beans`);

  await sleep(200);
  console.log(`Brewer ${id} finished brewing`);
  water.release();
  beans.release();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

module.exports = { brewer };

