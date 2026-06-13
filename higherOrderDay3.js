//HIGHER ORDER FUNCTIONS - CLEAN VERSION


// 1. repeat(action, times)
function repeat(action, times) {
  for (let i = 0; i < times; i++) {
    action();
  }
}


// 2. operate(arr, fn)
function operate(arr, fn) {
  return arr.map(fn);
}


// 3. filterBy(arr, conditionFn)
function filterBy(arr, conditionFn) {
  return arr.filter(conditionFn);
}


// 4. logger(fn)
function logger(fn) {
  return function (...args) {
    console.log("before");
    const result = fn(...args);
    console.log("after");
    return result;
  };
}


// 5. createAdder(x)
function createAdder(x) {
  return function (y) {
    return x + y;
  };
}


// 6. sortBy(arr, key)
function sortBy(arr, key) {
  return [...arr].sort((a, b) => {
    if (typeof a[key] === "number" && typeof b[key] === "number") {
      return a[key] - b[key];
    }
    return String(a[key]).localeCompare(String(b[key]));
  });
}


// 7. pipeline(...functions)
function pipeline(...functions) {
  return function (value) {
    return functions.reduce((acc, fn) => fn(acc), value);
  };
}


// 8. withTax(taxRate)
function withTax(taxRate) {
  return function (price) {
    return price + price * taxRate;
  };
}


// 9. debounce(fn, delay)
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}


// 10. memoize(fn)
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = fn.apply(this, args);
    cache.set(key, result);

    return result;
  };
}