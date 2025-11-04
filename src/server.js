const { Lock } = require("./locks");

async function server(beans, water, cups, milk, sugar, order) {
  const orderType = order.type;
  const id = order.id;
  if (orderType === 'latte' || orderType === 'cappuccino' || orderType === 'mocha') {
    await milk.acquire();
    console.log(`Server ${id} got milk for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await beans.acquire();
    console.log(`Server ${id} got beans for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await water.acquire();
    console.log(`Server ${id} got water for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await cups.acquire();
    console.log(`Server ${id} got cup for ${orderType}`);

    if (orderType === 'mocha') {
      await sleep(100 + Math.random() * 200);
      await sugar.acquire();
      console.log(`Server ${id} got sugar for ${orderType}`);

      await sleep(200);
      console.log(`Server ${id} finished serving ${orderType}`);
      sugar.release();
    } else {
      await sleep(200);
      console.log(`Server ${id} finished serving ${orderType}`);
    }

    cups.release();
    water.release();
    beans.release();
    milk.release();

  } else {
    await cups.acquire();
    console.log(`Server ${id} got cup for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await water.acquire();
    console.log(`Server ${id} got water for ${orderType}`);

    await sleep(100 + Math.random() * 200);
    await beans.acquire();
    console.log(`Server ${id} got beans for ${orderType}`);

    await sleep(200);
    console.log(`Server ${id} finished serving ${orderType}`);
    beans.release();
    water.release();
    cups.release();
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

module.exports = { server };

