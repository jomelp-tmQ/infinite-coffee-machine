const { Lock } = require("./locks");

async function manager(beans, water, cups, milk, sugar, order) {
  const orderType = order.type;
  const id = order.id;
  await water.acquire();
  console.log(`Manager ${id} inspecting water for ${orderType}`);

  await sleep(100 + Math.random() * 200);
  await beans.acquire();
  console.log(`Manager ${id} inspecting beans for ${orderType}`);

  await sleep(100 + Math.random() * 200);
  await cups.acquire();
  console.log(`Manager ${id} inspecting cup for ${orderType}`);

  if (orderType === 'latte' || orderType === 'cappuccino' || orderType === 'mocha') {
    await sleep(100 + Math.random() * 200);
    await milk.acquire();
    console.log(`Manager ${id} inspecting milk for ${orderType}`);

    if (orderType === 'mocha') {
      await sleep(100 + Math.random() * 200);
      await sugar.acquire();
      console.log(`Manager ${id} inspecting sugar for ${orderType}`);

      await sleep(200);
      console.log(`Manager ${id} approved ${orderType} (all resources checked)`);
      sugar.release();
    } else {
      await sleep(200);
      console.log(`Manager ${id} approved ${orderType} (all resources checked)`);
    }

    milk.release();
  } else {
    await sleep(200);
    console.log(`Manager ${id} approved ${orderType} (all resources checked)`);
  }

  cups.release();
  beans.release();
  water.release();
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

module.exports = { manager };

