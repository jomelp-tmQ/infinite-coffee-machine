const { Lock } = require("./locks");

async function brewer(beans, water, cups, milk, sugar, order) {
  const orderType = order.type;
  const id = order.id;
  if (orderType === 'espresso' || orderType === 'americano') {
    await water.acquire();
    console.log(`Brewer ${id} got water for ${orderType}`);
    await sleep(100 + Math.random() * 200);
    await beans.acquire();
    console.log(`Brewer ${id} got beans for ${orderType}`);
    await sleep(200);
    console.log(`Brewer ${id} finished brewing ${orderType}`);
    beans.release();
    water.release();
  } else {
    await milk.acquire();
    console.log(`Brewer ${id} got milk for ${orderType}`);
    await sleep(100 + Math.random() * 200);
    await water.acquire();
    console.log(`Brewer ${id} got water for ${orderType}`);
    await sleep(100 + Math.random() * 200);
    await beans.acquire();
    console.log(`Brewer ${id} got beans for ${orderType}`);
    if (orderType === 'mocha') {
      await sleep(100 + Math.random() * 200);
      await sugar.acquire();
      console.log(`Brewer ${id} got sugar for ${orderType}`);
      await sleep(200);
      console.log(`Brewer ${id} finished brewing ${orderType}`);
      sugar.release();
    } else {
      await sleep(200);
      console.log(`Brewer ${id} finished brewing ${orderType}`);
    }
    beans.release();
    water.release();
    milk.release();
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

module.exports = { brewer };

