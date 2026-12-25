// Currency in integer cents. All inputs are nonnegative.
export function estimate(values: string[]) {
  if (values.length !== 5 || !values.every((v,i) =>
    (i === 0 ? /^\d+$/ : /^\d+(\.\d{1,2})?$/).test(v) &&
    Number(v) <= (i === 0 ? 100000 : 10000000))) return null;
  const orders = Number(values[0]);
  const [price, variable, setup, recurring] = values.slice(1).map(v => Math.round(Number(v)*100));
  const contribution = price - variable;
  const monthly = contribution * orders - recurring;
  const cost = setup + 12 * recurring;
  const net = monthly * 12 - setup;
  return {
    monthly, cost, net,
    roi: cost ? net / cost * 100 : null,
    needed: cost === 0 ? 0 : contribution > 0 ? Math.ceil(cost / (12 * contribution)) : null,
    payback: setup === 0 ? null : monthly > 0 ? Math.ceil(setup / monthly) : null,
    setup
  };
}
