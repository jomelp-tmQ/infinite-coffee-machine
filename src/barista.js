const { Lock } = require("./locks");

async function barista(beans, water, cups, milk, sugar, order) {
  const orderType = order.type;
  const id = order.id;
  if (orderType === 'espresso' || orderType === 'americano') {
    await beans.acquire();
    console.log(`Barista ${id} got beans for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await water.acquire();
    console.log(`Barista ${id} got water for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await cups.acquire();
    console.log(`Barista ${id} got cup for ${orderType}`);

    await sleep(200);
    console.log(`Barista ${id} served ${orderType}`);
    cups.release();
    water.release();
    beans.release();
  } else if (orderType === 'latte' || orderType === 'cappuccino') {
    await milk.acquire();
    console.log(`Barista ${id} got milk for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await beans.acquire();
    console.log(`Barista ${id} got beans for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await water.acquire();
    console.log(`Barista ${id} got water for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await cups.acquire();
    console.log(`Barista ${id} got cup for ${orderType}`);

    await sleep(200);
    console.log(`Barista ${id} served ${orderType}`);
    cups.release();
    water.release();
    beans.release();
    milk.release();

  } else if (orderType === 'mocha') {
    await sugar.acquire();
    console.log(`Barista ${id} got sugar for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await beans.acquire();
    console.log(`Barista ${id} got beans for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await milk.acquire();
    console.log(`Barista ${id} got milk for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await water.acquire();
    console.log(`Barista ${id} got water for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await cups.acquire();
    console.log(`Barista ${id} got cup for ${orderType}`);

    await sleep(200);
    console.log(`Barista ${id} served ${orderType}`);
    cups.release();
    water.release();
    milk.release();
    beans.release();
    sugar.release();
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

module.exports = { barista };

