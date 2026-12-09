// Tarayıcı dosyalarını tek bağlamda yükler (test için).
const fs = require('fs'), vm = require('vm');
module.exports = function load(files, expose) {
  const ctx = { console, Math, JSON, window: {} };
  vm.createContext(ctx);
  const src = files.map(f => fs.readFileSync(__dirname + '/../' + f, 'utf8')).join('\n;\n') + '\n;globalThis.__X = {' + expose.map(n => n + ': typeof ' + n + ' !== "undefined" ? ' + n + ' : undefined').join(',') + '};';
  vm.runInContext(src, ctx);
  return ctx.__X;
};
