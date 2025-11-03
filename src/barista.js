const { Lock } = require("./locks");

async function barista(beans, water, id) {
  await beans.acquire();
  console.log(`Barista ${id} got beans`);

  await sleep(100 + Math.random() * 200);
  await water.acquire();
  console.log(`Barista ${id} got water`);

  await sleep(200);
  console.log(`Barista ${id} served coffee`);
  beans.release();
  water.release();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

module.exports = { barista };

