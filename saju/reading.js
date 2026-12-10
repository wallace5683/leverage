/* 명리 해설 규칙. 원국 강약(억부), 자평진전 격국과 상신, 조후, 그리고 날마다 네 운의 희기를 합쳐 일운 해설을 만듭니다.
   점수와 문장은 정해진 규칙에서 나온 참고용입니다. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.SajuReading = factory();
})(this, function () {
  var GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  var E_KO = ['목', '화', '토', '금', '수'], ZHI_E = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var GROUP = ['비겁', '식상', '재성', '관성', '인성'];
  var KW = {
    비견: ['주체성·동료와의 협력', '고집과 경쟁'], 겁재: ['추진력·승부욕', '지출과 다툼'],
    식신: ['표현·여유·만드는 일', '게으름과 과식'], 상관: ['재능·말솜씨·변화', '규칙과의 마찰·구설'],
    편재: ['기회·활동·거래', '과욕과 분산'], 정재: ['성실한 수입·정리', '인색함과 집착'],
    편관: ['결단·도전·책임', '압박·사고·스트레스'], 정관: ['신뢰·직장·평판', '경직과 부담'],
    편인: ['직관·연구·기획', '고립감과 의심'], 정인: ['배움·도움·문서·휴식', '의존과 미루기']
  };
  var STAGE_TXT = { 장생: '새로 시작하는 기운', 목욕: '들뜨고 흔들리기 쉬운 기운', 관대: '의욕이 차오르는 기운', 건록: '제 힘으로 서는 안정된 기운', 제왕: '힘이 정점에 이른 기운', 쇠: '한 걸음 물러서는 기운', 병: '컨디션이 처지기 쉬운 기운', 사: '마무리하고 정리하는 기운', 묘: '거두어 저장하는 기운', 절: '끊고 방향을 바꾸는 기운', 태: '새 구상이 싹트는 기운', 양: '준비하며 기르는 기운' };
  var POS = { 년: '년(바깥 환경·윗사람)', 월: '월(부모·직장·사회 환경)', 일: '일(나 자신·배우자)', 시: '시(자녀·아랫사람·결과)' };
  var GYEOK = {
    정관격: { good: ['정재', '편재', '정인', '편인'], bad: ['상관', '편관'], txt: '재성이 관을 생하고 인성이 관을 보호하면 귀하게 쓰입니다. 상관이 관을 치거나(상관견관) 칠살이 섞이는 것을 꺼립니다.' },
    칠살격: { good: ['식신', '정인', '편인'], bad: ['정재', '편재'], txt: '식신으로 살을 누르거나(식신제살) 인성으로 살을 풀어내면(살인상생) 좋습니다. 제어 없이 재성이 살을 키우는 것을 꺼립니다.' },
    정재격: { good: ['정관', '편관', '식신', '상관'], bad: ['비견', '겁재'], txt: '재가 관을 생하거나(재생관) 식상이 재를 생하면(식상생재) 좋습니다. 비겁이 재를 나누어 가는 것을 꺼립니다.' },
    편재격: { good: ['정관', '편관', '식신', '상관'], bad: ['비견', '겁재'], txt: '식상이 재를 생하거나 재가 관을 생하면 좋습니다. 비겁이 재를 빼앗는 것을 꺼립니다.' },
    정인격: { good: ['정관', '편관'], bad: ['정재', '편재'], txt: '관살이 인을 생하면(관인상생) 좋습니다. 재성이 인을 깨는 것(탐재괴인)을 꺼립니다.' },
    편인격: { good: ['편재', '정관', '편관'], bad: ['식신'], txt: '편재로 효신을 다스리거나 관살이 인을 생하면 좋습니다. 식신을 만나 빼앗는 것(효신탈식)을 꺼립니다.' },
    식신격: { good: ['정재', '편재', '편관'], bad: ['편인'], txt: '식신이 재를 생하거나(식신생재) 칠살을 누르면 좋습니다. 편인이 식신을 빼앗는 것을 꺼립니다.' },
    상관격: { good: ['정재', '편재', '정인', '편인'], bad: ['정관'], txt: '상관이 재를 생하거나(상관생재) 인성이 상관을 다스리면(상관패인) 좋습니다. 정관을 만나는 것(상관견관)을 꺼립니다.' },
    건록격: { good: ['정관', '편관', '정재', '편재', '식신'], bad: ['비견', '겁재'], txt: '녹은 그 자체로 쓰지 못해 관·재·식상을 찾아 씁니다. 비겁이 더 겹쳐 재를 다투는 것을 꺼립니다.' },
    월겁격: { good: ['정관', '편관', '정재', '편재', '식신'], bad: ['비견', '겁재'], txt: '월령의 겁재는 관살로 다스리거나 식상으로 흘려보내 씁니다. 비겁이 더 겹치는 것을 꺼립니다.' },
    양인격: { good: ['편관', '정관'], bad: ['비견', '겁재'], txt: '양인은 관살로 다스려야 쓸모가 생깁니다(양인가살). 비겁이 더해져 날카로워지는 것을 꺼립니다.' }
  };
  var LOK = [2, 3, 5, 6, 5, 6, 8, 9, 11, 0], YANGIN = { 0: 3, 2: 6, 4: 6, 6: 9, 8: 0 };
  var TG = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];

  function el(g) { return Math.floor(g / 2); }
  function grp(dg, e) { return (e - el(dg) + 5) % 5; }
  function tenGod(dg, g) { return TG[grp(dg, el(g))][(dg % 2) === (g % 2) ? 0 : 1]; }
  function groupOf(t) { for (var i = 0; i < 5; i++) if (TG[i].indexOf(t) >= 0) return i; return -1; }
  function pp(w, a, b) { var c = w.charCodeAt(w.length - 1) - 0xac00; return c >= 0 && c % 28 ? a : b; }
  function josa(w, a, b) { var c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c % 28 ? a : b); }

  function analyze(c) {
    var dg = c.dayGan, dE = el(dg), es = [0, 0, 0, 0, 0];
    [['year', 1], ['month', 1], ['time', 1]].forEach(function (k) { if (c[k[0]]) es[el(c[k[0]].g)] += k[1]; });
    var bw = { year: 1, month: 3, day: 1.5, time: 1.2 }, R = { 1: [1], 2: [0.7, 0.3], 3: [0.6, 0.3, 0.1] };
    Object.keys(bw).forEach(function (k) {
      var h = c.hide[k] || []; h.forEach(function (ch, i) { es[el(GAN.indexOf(ch))] += bw[k] * R[h.length][i]; });
    });
    var total = es.reduce(function (a, b) { return a + b; }, 0);
    var gs = [0, 1, 2, 3, 4].map(function (r) { return es[(dE + r) % 5]; });
    var ratio = (gs[0] + gs[4]) / total, strong = ratio >= 0.5;
    var label = ratio >= 0.6 ? '신강' : ratio >= 0.5 ? '약간 신강' : ratio >= 0.4 ? '약간 신약' : '신약';
    var mz = c.month.z, deukryeong = grp(dg, ZHI_E[mz]) === 0 || grp(dg, ZHI_E[mz]) === 4;
    var yong, hee, why;
    if (!strong) {
      var opp = [1, 2, 3].sort(function (a, b) { return gs[b] - gs[a]; })[0];
      if (opp === 2) { yong = 0; hee = 4; why = '재성이 무거워 비겁으로 재를 감당합니다'; }
      else if (opp === 3) { yong = 4; hee = 0; why = '관살이 무거워 인성으로 관살의 힘을 받아 나를 돕습니다'; }
      else { yong = 4; hee = 0; why = '식상으로 기운이 많이 새어 인성으로 식상을 누르고 나를 돕습니다'; }
    } else if (gs[4] > gs[0]) { yong = 2; hee = 1; why = '인성이 넘쳐 재성으로 인성을 덜어 냅니다(재극인)'; }
    else if (gs[3] >= 0.8) { yong = 3; hee = 2; why = '비겁이 넘쳐 관성으로 나를 다스립니다'; }
    else { yong = 1; hee = 2; why = '비겁이 넘치고 관성이 약해 식상으로 힘을 흘려보냅니다'; }
    var gi = (yong + 3) % 5, gu = (gi + 4) % 5;
    var role = [0, 0, 0, 0, 0]; role[yong] = 1; role[hee] = 0.6; role[gi] = -1; if (role[gu] === 0) role[gu] = -0.5;
    // 자평진전 격국: 록·양인 먼저, 다음은 월지 장간 중 천간에 드러난 것(정기→중기→여기), 없으면 정기
    var gyeok;
    if (LOK[dg] === mz) gyeok = '건록격';
    else if (YANGIN[dg] === mz) gyeok = '양인격';
    else {
      var exposed = [c.year, c.month, c.time].filter(Boolean).map(function (p) { return p.gz[0]; });
      var hm = c.hide.month, pick = hm[0];
      for (var i = 0; i < hm.length; i++) {
        if (exposed.indexOf(hm[i]) >= 0 && groupOf(tenGod(dg, GAN.indexOf(hm[i]))) !== 0) { pick = hm[i]; break; }
      }
      var t = tenGod(dg, GAN.indexOf(pick));
      gyeok = t === '편관' ? '칠살격' : t === '비견' || t === '겁재' ? '월겁격' : t + '격';
    }
    var johu = null;
    if ([5, 6, 7].indexOf(mz) >= 0) johu = { need: 4, txt: '여름(巳午未월)에 태어나 덥고 메마르니 수(水)로 식혀 주는 것이 조후에 맞습니다' };
    if ([11, 0, 1].indexOf(mz) >= 0) johu = { need: 1, txt: '겨울(亥子丑월)에 태어나 차고 습하니 화(火)로 데워 주는 것이 조후에 맞습니다' };
    if (johu) johu.has = es[johu.need] >= 1;
    return {
      es: es, total: total, ratio: ratio, label: label, strong: strong, deukryeong: deukryeong, gs: gs,
      yong: yong, hee: hee, gi: gi, gu: gu, role: role, why: why,
      yongE: E_KO[(dE + yong) % 5], heeE: E_KO[(dE + hee) % 5], giE: E_KO[(dE + gi) % 5],
      gyeok: gyeok, gy: GYEOK[gyeok], johu: johu, dayE: E_KO[dE]
    };
  }

  function val(a, t) {
    var v = a.role[groupOf(t)];
    if (a.gy.good.indexOf(t) >= 0) v += 0.4;
    if (a.gy.bad.indexOf(t) >= 0) v -= 0.4;
    return v;
  }
  function tag(v) { return v >= 0.6 ? '용·희신' : v > 0.15 ? '도움' : v <= -0.6 ? '기신' : v < -0.15 ? '부담' : '한신'; }
  function pval(a, p) { return p ? (val(a, p.tg) + val(a, p.tz)) / 2 : 0; }

  // 하루 점수(달력 칸 표시용)
  function score(a, o) {
    return 0.2 * pval(a, o.dae) + 0.25 * pval(a, o.se) + 0.2 * pval(a, o.wol) + 0.35 * pval(a, o.il);
  }

  function day(a, c, o) {
    var s = score(a, o);
    var head = s >= 0.4 ? '흐름이 순하게 들어오는 날' : s >= 0.1 ? '무난하게 풀리는 날' : s > -0.25 ? '평이하지만 신경 쓸 일이 있는 날' : '한 박자 늦추며 조심할 날';
    var rows = [['대운', o.dae, '10년 바탕'], ['세운', o.se, '올해'], ['월운', o.wol, '이번 달'], ['일운', o.il, '오늘']].map(function (r) {
      if (!r[1]) return { k: r[0], p: null, txt: '대운이 시작되기 전이라 월주가 바탕이 됩니다.' };
      var vs = val(a, r[1].tg), vz = val(a, r[1].tz);
      return { k: r[0], p: r[1], vs: vs, vz: vz, tag: tag((vs + vz) / 2), txt: r[2] + ' 바탕: 천간 ' + r[1].tg + '(' + tag(vs) + '), 지지 ' + r[1].tz + '(' + tag(vz) + ').' };
    });
    var il = o.il, para = [];
    var vs = val(a, il.tg), vz = val(a, il.tz);
    para.push('오늘 일진 ' + il.gz + '(' + il.ko + ')' + pp(il.ko, '은', '는') + ' 일간에게 천간 ' + il.tg + ', 지지 ' + josa(il.tz, '이', '가') + ' 됩니다. ' +
      il.tg + pp(il.tg, '은', '는') + ' ' + (vs > 0.15 ? '원국에 필요한 기운이라 ' + josa(KW[il.tg][0], '을', '를') + ' 살리기 좋습니다.' : vs < -0.15 ? '원국에 넘치거나 용신을 치는 기운이라 ' + josa(KW[il.tg][1], '이', '가') + ' 드러나기 쉽습니다.' : '원국에 크게 치우치지 않는 기운입니다. ' + KW[il.tg][0] + ' 쪽으로 쓰면 무난합니다.'));
    para.push('지지의 ' + il.tz + ' 기운은 ' + (vz > 0.15 ? '발밑을 받쳐 주어 실제 일에서 ' + josa(KW[il.tz][0], '이', '가') + ' 살아납니다.' : vz < -0.15 ? '현실에서 ' + josa(KW[il.tz][1], '으로', '로') + ' 이어지지 않게 살펴야 합니다.' : '중립적입니다.') +
      ' 일간이 일운 지지에서 ' + il.stage + '에 놓여 ' + STAGE_TXT[il.stage] + '입니다.');
    var ctx = [];
    if (o.dae) ctx.push('대운 ' + o.dae.gz + '(' + rows[0].tag + ')');
    ctx.push('세운 ' + o.se.gz + '(' + rows[1].tag + ')', '월운 ' + o.wol.gz + '(' + rows[2].tag + ')');
    var bg = 0.2 * pval(a, o.dae) + 0.25 * pval(a, o.se) + 0.2 * pval(a, o.wol);
    para.push(ctx.join(', ') + '의 흐름 위에 놓인 날입니다. ' + (bg > 0.1 ? '큰 흐름이 받쳐 주니 오늘의 좋은 기운은 더 크게, 부담은 덜하게 작용합니다.' : bg < -0.1 ? '큰 흐름이 버거운 시기라 오늘의 좋은 기운도 욕심내지 말고 지키는 데 쓰는 편이 낫습니다.' : '큰 흐름은 중립이라 오늘 일진의 성격이 그대로 드러납니다.'));
    // 합충: 원국 + 운
    var rel = [];
    (o.rel || []).forEach(function (r) {
      var m = r.match(/^(..)(합|충) \((.)(간|지)\)$/); if (!m) return;
      rel.push(m[1] + m[2] + ': ' + POS[m[3]] + ' 자리의 ' + (m[4] === '간' ? '천간' : '지지') + (m[2] === '충' ? '과 부딪쳐 그 자리와 관련된 일에 변동·긴장이 생기기 쉽습니다.' : '과 묶여 그 자리와 관련된 인연·약속이 맺어지기 쉽지만, 묶여서 발이 묶이기도 합니다.'));
    });
    [['대운', o.dae], ['세운', o.se], ['월운', o.wol]].forEach(function (r) {
      var q = r[1]; if (!q) return;
      if (Math.abs(q.z - il.z) === 6) rel.push(il.gz[1] + q.gz[1] + '충: ' + r[0] + '과 부딪치는 날이라 ' + (r[0] === '세운' ? '올해의 계획' : r[0] === '월운' ? '이번 달 일정' : '큰 흐름') + '과 엇갈리는 일이 생기기 쉽습니다.');
      if ((q.z + il.z) % 12 === 1) rel.push(il.gz[1] + q.gz[1] + '합: ' + r[0] + '과 손을 잡는 날이라 그 흐름의 일을 진행하기 좋습니다.');
    });
    if (c.kong && c.kong.indexOf(il.gz[1]) >= 0) rel.push('공망(' + c.kong + '): 일운 지지가 공망이라 기대만큼 결과가 차지 않기 쉽습니다. 큰 결정은 미뤄도 좋습니다.');
    var adv = [];
    var best = vs >= vz ? il.tg : il.tz, worst = vs < vz ? il.tg : il.tz;
    if (Math.max(vs, vz) > 0.15) adv.push(KW[best][0] + '에 힘을 실어 보세요.');
    if (Math.min(vs, vz) < -0.15) adv.push(josa(KW[worst][1], '을', '를') + ' 조심하세요.');
    if (a.johu && (il.ge === E_EN[a.johu.need] || il.ze === E_EN[a.johu.need])) adv.push('조후에 필요한 ' + E_KO[a.johu.need] + ' 기운이 들어와 몸과 마음이 한결 편해질 수 있습니다.');
    if (!adv.length) adv.push('평소 하던 일을 차분히 이어 가기 좋은 날입니다.');
    return { score: s, head: head, rows: rows, para: para, rel: rel, adv: adv };
  }
  var E_EN = ['wood', 'fire', 'earth', 'metal', 'water'];
  return { analyze: analyze, day: day, score: score, GROUP: GROUP, E_KO: E_KO };
});
