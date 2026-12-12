# Amer Karim — Box Plots and Quartiles

The box-plot part of the statistics chapter as a working page: the five numbers of a data set, the interquartile
range, the fences that decide what counts as an outlier, the whiskers that stop at the last value inside them, and
two sets compared by their medians and spreads.

Live page: <https://amerkarimhamdy.github.io/Amer-Karim-Box-Plots/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The five numbers**: minimum, Q1, median, Q3 and maximum, with the quartiles taken by the school method, the
  median of each half with the middle value left out of both halves when the count is odd.
- **The interquartile range** Q3 − Q1 and the full range beside it, so the difference between a spread that
  ignores outliers and one that does not is visible.
- **Outlier fences** at Q1 − 1.5 × IQR and Q3 + 1.5 × IQR, with the values outside them listed and the whiskers
  drawn to the last value inside, which is what a box plot actually shows.
- **Two sets compared** by median and by interquartile range, naming which is higher and which is wider, which is
  the comparison a paper asks for rather than a comparison of means.
- Refusals: fewer than two values, a value that is not a number, input that is not a list, and an empty set.

## Worked cases

- 1 to 8: median 4.5, Q1 2.5, Q3 6.5, interquartile range 4, full range 7.
- 1 to 10 with a 40 added: Q1 3, Q3 9, IQR 6, the upper fence at 18, so 40 is the only outlier and the upper
  whisker stops at 10 while the maximum stays 40.
- 10, 11, 12, 13, 14: Q1 10.5, Q3 13.5, IQR 3, no outliers, whiskers at 10 and 14.

## What it does not do

No histogram, no drawing of the box itself, no grouped-frequency quartiles (this is raw data), and no mean or
standard deviation: the point of the page is the five-number summary and the outliers.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the parsing and sorting of
typed values, the median of even and odd counts, the quartiles of an odd count where the middle value is left out,
the quartiles of an even count, the five numbers and the interquartile range of 1 to 8, an outlier case where the
fence, the whisker and the maximum are all checked separately, a tight set with no outliers, the comparison of two
sets, every refusal, and that the file defines its global in a bare context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, two sections, Arabic labels, numbers isolated left to right.
- `test/box.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.