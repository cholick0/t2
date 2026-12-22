// Sort TSV rows by second field, numeric-aware: pad each digit run
// (leading zeros stripped) to 99 digits so plain string order matches
// numeric order; a padded run starts with 0, so it still sorts after
// every ASCII char below '0' and before every char above '9'.
const fs = require('fs');
const name = fs.readdirSync('/input/')[0];
const text = '' + fs.readFileSync('/input/' + name);
const key = (row: string) =>
  row.split('\t')[1].replace(/\d+/g, (d: string) =>
    d.replace(/^0+/, '').padStart(99, '0'));
const rows = text.split('\n').slice(0, -1);
rows.sort((a: string, b: string) => {
  const ka = key(a), kb = key(b);
  return ka < kb ? -1 : ka > kb ? 1 : 0;
});
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', rows.join('\n') + '\n');
