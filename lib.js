// Amer Karim Box Plots and Quartiles - the five numbers of a data set, the interquartile range, the fences
// that decide what counts as an outlier, and two sets compared by their medians and spreads (no DOM)
(function (root) {
  'use strict';

  function parseValues(input) {
    var parts;
    if (Array.isArray(input)) parts = input;
    else if (typeof input === 'string') parts = input.split(/[,;\s]+/).filter(function (s) { return s !== ''; });
    else throw new Error('اكتب القيم كأرقام مفصولة بفواصل أو مسافات');
    if (parts.length < 2) throw new Error('لازم قيمتين على الأقل');
    var out = parts.map(function (p, i) {
      var n = Number(p);
      if (!isFinite(n)) throw new Error('القيمة رقم ' + (i + 1) + ' مش رقم');
      return n;
    });
    out.sort(function (a, b) { return a - b; });
    return out;
  }

  function median(values) {
    var n = values.length;
    if (n === 0) throw new Error('مفيش قيم');
    if (n % 2 === 1) return values[(n - 1) / 2];
    return (values[n / 2 - 1] + values[n / 2]) / 2;
  }

  // the quartiles the school method uses: the median of each half, with the middle value left out of both
  // halves when the count is odd
  function quartiles(values) {
    var v = parseValues(values);
    var n = v.length;
    var med = median(v);
    var lower, upper;
    if (n % 2 === 0) {
      lower = v.slice(0, n / 2);
      upper = v.slice(n / 2);
    } else {
      lower = v.slice(0, (n - 1) / 2);
      upper = v.slice((n + 1) / 2);
    }
    return {
      q1: median(lower),
      q2: med,
      q3: median(upper),
      count: n,
      sorted: v
    };
  }

  function summary(values) {
    var q = quartiles(values);
    var iqr = q.q3 - q.q1;
    var lowerFence = q.q1 - 1.5 * iqr;
    var upperFence = q.q3 + 1.5 * iqr;
    var outliers = q.sorted.filter(function (x) { return x < lowerFence || x > upperFence; });
    var inside = q.sorted.filter(function (x) { return x >= lowerFence && x <= upperFence; });
    return {
      minimum: q.sorted[0],
      q1: q.q1,
      median: q.q2,
      q3: q.q3,
      maximum: q.sorted[q.sorted.length - 1],
      iqr: iqr,
      range: q.sorted[q.sorted.length - 1] - q.sorted[0],
      lowerFence: lowerFence,
      upperFence: upperFence,
      outliers: outliers,
      whiskerLow: inside.length ? inside[0] : q.sorted[0],
      whiskerHigh: inside.length ? inside[inside.length - 1] : q.sorted[q.sorted.length - 1],
      count: q.count,
      sorted: q.sorted
    };
  }

  function compare(a, b) {
    var first = summary(a);
    var second = summary(b);
    var higherMedian = first.median === second.median ? 'متساويان' : (first.median > second.median ? 'الأولى' : 'التانية');
    var wider = first.iqr === second.iqr ? 'متساويان' : (first.iqr > second.iqr ? 'الأولى' : 'التانية');
    return { first: first, second: second, higherMedian: higherMedian, widerSpread: wider };
  }

  var api = {
    parseValues: parseValues,
    median: median,
    quartiles: quartiles,
    summary: summary,
    compare: compare
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.BoxPlots = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);