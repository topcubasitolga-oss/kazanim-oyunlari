/* 1. sınıf pilot havuzları: Hayat Bilgisi (Ben ve Okulum) ve Matematik (1. ve 4. tema).
   Matematik soruları her açılışta yeniden üretilir. */
(function () {
  POOL.outcomes.forEach(o => BANK.put(o.code, { quiz: o.quiz, pairs: o.pairs, groups: o.groups, orders: o.orders || [], pairHint: o.pairHint, fit: o.fit, fitNote: o.fitNote }));
  MAT.areas.flatMap(a => a.outcomes || []).forEach(o0 => BANK.gen(o0.code, () => {
    const M = MAT_MAKE(); MAT_EXTRA(M);
    return M.areas.flatMap(a => a.outcomes || []).find(x => x.code === o0.code);
  }, o0.fit, o0.fitNote));
})();
