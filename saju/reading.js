/* 명리 해설 규칙. 궁통보감 조후 용신, 자평진전 격국과 상신, 원국 합충, 그리고 날마다 네 운의 희기를 합쳐 일운 해설을 만듭니다.
   점수와 문장은 정해진 규칙에서 나온 참고용입니다. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.SajuReading = factory();
})(this, function () {
  var GAN = '甲乙丙丁戊己庚辛壬癸', GK = '갑을병정무기경신임계', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  var E_KO = ['목', '화', '토', '금', '수'], ZHI_E = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var GROUP = ['비겁', '식상', '재성', '관성', '인성'];
  var KW = {
    비견: ['주체성·동료와의 협력', '고집과 경쟁'], 겁재: ['추진력·승부욕', '지출과 의견 충돌'],
    식신: ['표현·여유·만드는 일', '게으름과 과식'], 상관: ['재능·말솜씨·변화', '규칙과의 마찰·말실수'],
    편재: ['기회·활동·거래', '과욕과 분산'], 정재: ['성실한 수입·정리', '인색함과 집착'],
    편관: ['결단·도전·책임', '과로·안전·스트레스'], 정관: ['신뢰·직장·평판', '경직과 무거운 책임감'],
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

  var SAMHAP = [[8, 0, 4, 4], [11, 3, 7, 0], [2, 6, 10, 1], [5, 9, 1, 3]]; // 세 지지(가운데가 왕지), 오행
  var BANGHAP = [[2, 3, 4, 0], [5, 6, 7, 1], [8, 9, 10, 3], [11, 0, 1, 4]];
  var GANHAP_E = [2, 3, 4, 0, 1];
  // 합의 결과 오행: 육합(子丑土·寅亥木·卯戌火·辰酉金·巳申水·午未火), 삼합·반합(申子辰水·巳酉丑金·寅午戌火·亥卯未木), 방합(계절)
  var YUK_E = { 0: 2, 2: 0, 3: 1, 4: 3, 5: 4, 6: 1 };
  function yukE(a, b) { return YUK_E[Math.min(a, b)]; }
  function samE(z) { return [4, 3, 1, 0][z % 4]; }
  function bangE(a, b) { var s1 = Math.floor(((a + 10) % 12) / 3), s2 = Math.floor(((b + 10) % 12) / 3); return s1 === s2 ? [0, 1, 3, 4][s1] : -1; }
  function ganE(a, b) { return GANHAP_E[Math.min(a, b) % 5]; }
  function hapR(e, dg, guk) { return ' → ' + '木火土金水'[e] + (guk ? '국' : '') + (dg == null ? '' : '(' + GROUP[grp(dg, e)] + ')'); }
  function zs(z) { return ZHI[z]; }
  // 원국의 합·충·형. 삼합·방합·반합은 그 오행에 힘을 더하고, 천간합은 조건이 맞으면 오행이 바뀐 것으로 칩니다.
  function isPa(x, y) { if (x % 2 === y % 2) return false; var e = x % 2 ? y : x, o = x % 2 ? x : y; return (e + 9) % 12 === o; }
  function natalRel(c) {
    var cols = [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1]; });
    var zl = cols.map(function (x) { return x[1].z; }), out = { list: [], bonus: [0, 0, 0, 0, 0], formed: [], shift: [], gchong: [], chong: [], gone: [], ghap: [] };
    function has(z) { return zl.indexOf(z) >= 0; }
    SAMHAP.forEach(function (h) {
      var n = h.slice(0, 3).filter(has).length;
      if (n === 3) { out.bonus[h[3]] += 2; out.formed.push({ e: h[3], m: h.slice(0, 3), full: true }); out.list.push(h.slice(0, 3).map(zs).join('') + ' 삼합(三合)' + hapR(h[3], c.dayGan, 1) + ': 세 지지가 회국(會局)하여 ' + '木火土金水'[h[3]] + ' 세력이 크게 뭉칩니다.'); }
      else if (n === 2 && has(h[1])) { out.bonus[h[3]] += 0.8; var mm = h.slice(0, 3).filter(has); out.formed.push({ e: h[3], m: mm, full: false }); out.list.push(mm.map(zs).join('') + ' 반합(半合)' + hapR(h[3], c.dayGan) + ': 왕지를 포함한 두 지지가 모여 ' + '木火土金水'[h[3]] + ' 세력이 강해집니다.'); }
    });
    BANGHAP.forEach(function (h) {
      if (h.slice(0, 3).every(has)) { out.bonus[h[3]] += 2; out.formed.push({ e: h[3], m: h.slice(0, 3), full: true }); out.list.push(h.slice(0, 3).map(zs).join('') + ' 방합(方合)' + hapR(h[3], c.dayGan, 1) + ': 한 계절의 세 지지가 모여 ' + '木火土金水'[h[3]] + ' 세력이 매우 강합니다.'); }
    });
    for (var i = 0; i < cols.length; i++) for (var j = i + 1; j < cols.length; j++) {
      var a = cols[i][1], b = cols[j][1], pos = cols[i][0] + '·' + cols[j][0], dA = DOM_S[cols[i][0]], dB = DOM_S[cols[j][0]], both = dA + pp(dA, '과', '와') + ' ' + dB, LG = function (nm) { return '원국 ' + cols[i][0] + '간 ' + GAN[a.g] + ' ↔ ' + cols[j][0] + '간 ' + GAN[b.g] + ' · ' + nm; }, LB = function (nm) { return '원국 ' + PNM[cols[i][0]] + ' ' + zs(a.z) + ' ↔ ' + PNM[cols[j][0]] + ' ' + zs(b.z) + ' · ' + nm; };
      if ((a.z + b.z) % 12 === 1) out.list.push(LB('육합(六合)' + hapR(yukE(a.z, b.z), c.dayGan)) + ': ' + both + pp(dB, '이', '가') + ' 서로 끌어당겨 함께 움직입니다. 한쪽의 일이 다른 쪽에 도움이 되기 쉽습니다.');
      if (Math.abs(a.z - b.z) === 6) {
        // 자평진전 論刑沖會合解法: 충하는 두 지지 중 하나가 다른 지지와 육합하거나 삼합·방합으로 묶여 있으면 충이 풀립니다(會合可以解沖)
        var hit = out.formed.filter(function (f) { return (f.m.indexOf(a.z) >= 0) !== (f.m.indexOf(b.z) >= 0); });
        var yk = zl.filter(function (z, k) { return k !== i && k !== j && ((z + a.z) % 12 === 1 || (z + b.z) % 12 === 1); });
        var jie = hit.length || yk.length;
        out.list.push(LB('충(沖)') + ': ' + (jie ? both + ' 사이에 충이 있지만 ' + (hit.length ? '木火土金水'[hit[0].e] + '국으로 묶인 글자가 있어' : ZHI[yk[0]] + pp('자축인묘진사오미신유술해'[yk[0]], '과', '와') + ' 육합하는 글자가 있어') + ' 충이 풀립니다(會合解沖). 변화가 있어도 크게 흔들리지 않습니다.' : both + ' 사이에 변화와 이동이 잦습니다. 한쪽 일 때문에 다른 쪽 계획이 바뀌기 쉽습니다.'));
        if (!jie) out.chong.push([a.z, b.z]);
      }
      if ((a.z + b.z) % 12 === 7) out.list.push(LB('해(害)') + ': ' + both + ' 사이에 작은 서운함이 쌓이기 쉽습니다(六害). 마음에 걸리는 일은 쌓아 두지 말고 말로 푸는 것이 좋습니다.');
      if (isPa(a.z, b.z)) out.list.push(LB('파(破)') + ': ' + both + ' 사이의 약속·계획이 중간에 바뀌기 쉽습니다. 중요한 약속은 분명히 해 두면 좋습니다.');
      if ((a.z === 0 && b.z === 3) || (a.z === 3 && b.z === 0)) out.list.push(LB('子卯 형(刑)') + ': ' + both + ' 사이에서 예의와 감정이 엇갈리기 쉽습니다.');
      if (a.z === b.z && [4, 6, 9, 11].indexOf(a.z) >= 0) out.list.push(LB('자형(自刑)') + ': ' + both + '에 같은 기운이 겹쳐 스스로를 볶기 쉽습니다.');
      var dg = Math.abs(a.g - b.g);
      if (dg === 6) {
        var atk = (el(a.g) + 2) % 5 === el(b.g) ? a : b, vic = atk === a ? b : a;
        out.gchong.push({ atk: atk.g, vic: vic.g, pos: pos });
        out.bonus[el(vic.g)] -= 0.3;
        out.list.push(LG('천간충(天干沖)') + ': ' + GAN[atk.g] + '木火土金水'[el(atk.g)] + pp(E_KO[el(atk.g)], '이', '가') + ' ' + GAN[vic.g] + '木火土金水'[el(vic.g)] + pp(E_KO[el(vic.g)], '을', '를') + ' 극충(剋沖)하여 두 천간의 작용이 서로 맞섭니다.');
      }
      if (dg === 5) {
        // 자평진전 論十干合而不合: 붙어 있어야 합하고, 사이에 끼어 극하는 글자가 있으면 합하지 못하며, 멀리 떨어지면 반만 합(十之二三)입니다.
        // 일간의 합은 합거(合去)가 아닙니다. 화(化)는 통설대로 붙은 합 + 월령이 화신(化神)을 받침 + 화신을 극하는 천간이 없을 때만 봅니다.
        var e = GANHAP_E[Math.min(a.g, b.g)], dayIn = cols[i][0] === '일' || cols[j][0] === '일';
        var PI = { 년: 0, 월: 1, 일: 2, 시: 3 }, gap = Math.abs(PI[cols[j][0]] - PI[cols[i][0]]);
        var mid = gap === 2 ? cols.filter(function (x) { return PI[x[0]] === (PI[cols[i][0]] + PI[cols[j][0]]) / 2; })[0] : null;
        var blocked = mid && ((el(mid[1].g) + 2) % 5 === el(a.g) || (el(mid[1].g) + 2) % 5 === el(b.g));
        var rival = cols.filter(function (x, k) { return k !== i && k !== j && x[0] !== '일' && (x[1].g === a.g || x[1].g === b.g) && Math.abs(PI[x[0]] - PI[(x[1].g === a.g ? cols[j] : cols[i])[0]]) === 1; }).length > 0;
        var full = !dayIn && gap === 1 && !rival, half = !dayIn && !blocked && !full;
        var foe = cols.some(function (x) { return (el(x[1].g) + 2) % 5 === e; });
        var hwa = full && !foe && (ZHI_E[c.month.z] === e || out.formed.some(function (f) { return f.e === e; }));
        if (hwa) [a, b].forEach(function (p) { out.shift.push([el(p.g), e]); });
        else if (full) { out.bonus[el(a.g)] -= 0.5; out.bonus[el(b.g)] -= 0.5; out.gone.push(cols[i][0] + '간', cols[j][0] + '간'); }
        else if (half) { out.bonus[el(a.g)] -= 0.15; out.bonus[el(b.g)] -= 0.15; }
        if (!dayIn && !blocked) out.ghap.push({ a: a.g, b: b.g, e: e, hwa: hwa, full: full, pos: pos });
        var how = dayIn ? '' : blocked ? '합하려 하나 가운데 ' + mid[0] + '간 ' + GAN[mid[1].g] + pp(GK[mid[1].g], '이', '가') + ' 가로막아 합하지 못합니다(合而不敢合). 두 글자는 제 역할을 그대로 합니다.' : rival ? '같은 글자가 둘이라 다투어 합하니(爭合·妬合) 정이 한쪽으로 모이지 않고, 묶는 힘도 약합니다.' : !full ? '서로 떨어져 있어 반만 합합니다(隔位, 半合). 묶는 힘은 약합니다.' : hwa ? '붙어서 합하고, 월령이 ' + '木火土金水'[e] + ' 기운을 받치며 이를 극하는 천간이 없어 ' + '木火土金水'[e] + '로 화(化)합니다(合化). ' + '木火土金水'[e] + ' 세력을 보탭니다.' : '붙어서 합하지만 화(化)할 조건은 갖추지 못해 두 글자가 서로 묶입니다(合絆). 묶인 글자는 제 역할을 덜 합니다.';
        out.list.push(LG('천간합(天干合)' + hapR(e, c.dayGan)) + ': ' + (dayIn ? '일간이 ' + tenGod(c.dayGan, (cols[i][0] === '일' ? b : a).g) + ' ' + GAN[(cols[i][0] === '일' ? b : a).g] + '과 합하여(日干合), 그 십성이 맡은 일(' + G_EASY[groupOf(tenGod(c.dayGan, (cols[i][0] === '일' ? b : a).g))] + ')에 마음이 많이 쏠립니다.' : how.trim()));
      }
    }
    var tz = [2, 5, 8].filter(has).length, cz = [1, 10, 7].filter(has).length;
    if (tz >= 2) out.list.push('寅巳申 형' + (tz === 3 ? '(삼형)' : '') + ': 기세가 강해 밀어붙이다 마찰이 생기기 쉽습니다.');
    if (cz >= 2) out.list.push('丑戌未 형' + (cz === 3 ? '(삼형)' : '') + ': 서로의 고집이 맞서기 쉽습니다.');
    return out;
  }
  // 궁통보감(窮通寶鑑) 원문에서 옮긴 조후 데이터. 일간×월지(子→亥) 120칸, 칸마다 '순서|꺼리는 글자|조건|근거 원문'.
  // 순서는 원문의 先後·次之 순, 조건은 원문의 '支成X局'·'X多/X盛'·'無X用Y'·절기 상·하반월 구분입니다(형식은 johu.txt 머리말).
  var JOHU = [
    '丁庚丙|癸||十一月甲木，木性生寒，丁先庚後，丙火佐之。癸水司权，为火金之病',
    '庚丁|||十二月甲木…先用庚劈甲，方引丁火始得木火有通明之象，故丁次之',
    '丙癸||G金>丁丙;G木>庚丙;G水>戊丙|正月甲木，初春尚有余寒，得丙癸逢，富贵双全…支成金局…若无丙丁破金…支成木局，得庚为贵…支成水局，戊透为贵',
    '庚戊丁丙|癸|G金>丁丙;G木>庚戊;G水>戊庚|二月甲木，庚金得所，名阳刃驾杀…但要财资之…若见癸水，困了才杀',
    '庚壬||G金>丁庚壬|三月甲木…先取庚金，次用壬水…或支成金局，方可用丁，不然，三月无用丁之法',
    '癸丁庚||M金>壬癸丁|四月甲木退气，丙火司权，先癸後丁。庚金太多，甲反受病。若得壬水，方配得中和',
    '癸丁庚||M木>庚癸丁;M金>丁癸;N癸>丁庚|五月先癸後丁庚金次之…五六月甲木，木盛先庚，庚盛先丁…或五月乏癸，用丁亦可',
    '丁庚||M木>庚丁;M金>丁庚|六月三伏生寒，丁火退气。先丁後庚，无癸亦可…木盛先庚，庚盛先丁',
    '丁庚|癸||七月甲木，丁火为尊，庚金次之，庚金不可少…若有癸水阻隔，便灭丁火',
    '丁丙庚|癸|G木>庚丁;G金>丁丙|八月甲木，木囚金旺。丁火为先，次用丙火，庚金再次…癸水一透，科甲不全…支成木局，干透比劫，反取庚金为先',
    '丁癸庚||M木>庚丁|九月甲木，端用丁癸…或四柱木多，用丙用丁，皆不足异，端用庚金为妙',
    '庚丁丙戊|壬||十月甲木，庚丁为要，丙火次之。忌壬水泛身，须戊土制之',
    '丙|癸||十一月乙木，花木寒冻…喜用丙火解冻…不宜用癸以冻花木，故端用丙火',
    '丙|癸||（원문 둘째 十一月乙木 단락 = 섣달）木寒宜丙…得一丙透，无癸出破格',
    '丙癸|||正月乙木，必须用丙…故以丙火为先，癸水次之',
    '丙癸|庚|G木>癸丙|二月乙木…以丙为君，癸为臣，丙癸两透，不透庚金，大富大贵…或支成木局，有癸透乃作贵命…活木忌埋根之铁',
    '癸丙|己庚|G水>丙戊|三月乙木，阳气愈炽，先癸後丙。癸丙两透，不见己庚，玉堂之客…或见水局，丙戊高透，亦主科甲',
    '癸辛丙|||四月乙木，自有丙火，端取癸水为尊…丙火酌用，虽以庚辛佐癸，须辛透为清',
    '癸丙|戊己|M金>丙癸;M水>丙癸|五月乙木…上半月属阳，仍用癸水。下半月属阴…丙癸齐用。柱多金水，丙火为先，余皆用癸水为先…用癸水切忌戊己杂乱',
    '癸丙|戊己|M金>丙癸;M水>丙癸|六月乙木，木性且寒，柱多金水，丙火为尊…总之夏月之乙木，端用癸水，丙火酌用',
    '丙癸己|||三秋乙木，金神司令，先丙後癸…七月喜己土为用',
    '癸丙|戊|L>丙癸;N癸>壬丙|八月乙木…在白露之後…端用癸水…若秋分後…又宜用丙，癸水次之…或生上半月无癸，姑用壬水…又四柱多见戊己，下格',
    '癸辛|戊||九月乙木…必赖癸水滋养…又遇辛金发水之源…惟九月端用癸水，恐丙暖戊土为病也',
    '丙戊||G木>戊丙|十月乙木…取丙为用，戊土次之…支成木局…若有癸出，须取戊为尊',
    '壬戊||M水>戊壬;N壬>癸戊|十一月丙火…壬水为最，戊土佐之…或一派壬，则端用戊土…或无壬水，癸亦可用',
    '壬甲|||十二月丙火…喜壬为用，己土司令，土多又不可少甲',
    '壬庚|戊|N壬癸>戊壬;N壬>癸庚|正月丙火…取壬为尊，庚金佐之…正月之丙，忌戊晦光…无壬、癸亦姑用，若壬癸俱无，取戊以泄火气',
    '壬庚|丁|N壬>己庚|二月丙火…端用壬水，壬透天干，不见丁化，加以庚辛已亦透…或无壬水，己土姑用',
    '壬甲|庚|N甲>壬庚|三月丙火…用壬水，或成土局，取甲木为辅…惟忌庚出制甲…无甲用庚',
    '壬庚|戊|N壬>癸庚|四月丙火…宜专用壬水…得庚发水源…壬庚两透，不见戊土…或无壬水，癸亦姑用',
    '壬庚|戊己||五月丙火愈炎，得壬庚高透，方为上命…犹防戊己出干',
    '壬庚|己||六月丙火退气…壬水为用，取庚辅佐…或己土出干混杂，此必庸夫俗子',
    '壬戊||M水>戊壬|七月丙火…仍用壬水辅映光辉。如壬多，取戊制方妙',
    '壬|戊|N壬>癸|八月丙火…仍用壬水辅映…或戊多困水…若无壬水，癸亦可用',
    '甲壬|庚|N壬>甲癸|九月丙火…必须先用甲木，次取壬水…苦无壬水，得癸透干，亦可…或庚戊困了水木',
    '甲戊庚||M木>庚甲;M水>戊甲;M火>壬甲|十月丙火…得见甲戊庚出干…木旺宜庚，水旺宜戊，火旺用壬',
    '甲庚|己|M水>戊甲|三冬丁火，甲木为尊，庚金佐之，戊癸权宜酌用…己多合甲…仲冬水多癸旺…戊出破癸',
    '甲庚|己||三冬丁火，甲木为尊，庚金佐之，戊癸权宜酌用可也',
    '庚甲|||正月丁火，甲木当权…非庚不能劈甲，何以引丁，姑用庚金',
    '庚甲|||二月丁火，湿乙伤丁，先庚後甲',
    '甲庚||G木>庚甲|三月丁火…先用甲木引丁制土，次看庚金…或支成木局，取庚为先',
    '甲庚|癸|M木>庚甲|四月丁火乘旺，虽取甲引丁，必用庚劈甲…甲多、又取庚为先。但四柱忌见癸水…故以癸为病',
    '壬庚癸|||五月丁火，时归建禄，不宜乱用甲木…得庚壬两透者，科甲定然…得一癸透，名独杀当权',
    '甲壬庚|||六月丁火…专取甲木，壬水次之…无庚不妙',
    '甲庚丙||N甲>乙庚丙|七月丁火…端用甲木…仍取庚劈甲…或借丙暖金晒甲…七八月或无甲木，乙亦可用',
    '甲庚丙||N甲>乙丙庚|八月甲丙庚皆用，七八月或无甲木，乙亦可用，为枯草引灯，郤不离丙晒也',
    '甲庚|||九月端用甲庚',
    '甲庚|己||三冬丁火微寒，端用庚甲…见己则否，己多合甲…三冬丁火，甲木为尊，庚金佐之',
    '丙甲|||十一二月严寒冰冻，丙火为尊，甲木为佐',
    '丙甲|||十一二月严寒冰冻，丙火为尊，甲木为佐',
    '丙甲癸|||三春戊土…正二月先丙後（甲），癸又次之',
    '丙甲癸|||三春戊土…正二月先丙後（甲），癸又次之',
    '甲丙癸||G木>庚甲|三月先甲後丙，癸又次之…支成木局…得一庚透，扫除官杀',
    '甲丙癸|||四月戊土…先用甲疏劈，次取丙癸为佐',
    '壬甲丙|||五月戊土，仲夏火炎，先看壬水，次取甲木，丙火酌用，用癸力微',
    '癸丙甲|||六月戊土，遇夏乾枯，先看癸水，次用丙火甲木',
    '丙癸甲||G水>甲丙|七月戊土…先丙後癸，甲木次之…或支成水局…宜取甲泄之',
    '丙癸|||八月戊土，金泄身寒，赖丙照暖，喜水滋润，先丙後癸，不必木疏',
    '甲癸丙||M金>癸丙|九月戊土当权，不可专用丙，先看甲木，次取癸水…见金先用癸水，後取丙火',
    '甲丙|||十月戊土…先用甲木，次取丙火',
    '丙甲|壬||三冬己土…取丙为尊，甲木参酌…凡三冬己土，见壬水出干，为水浸湖田',
    '丙甲|壬||三冬己土…取丙为尊，甲木参酌…见壬水出干，为水浸湖田',
    '丙|壬|M水>戊丙;M木>庚丙|正月己土…故丙为尊…忌见壬水，反为己病…壬多要见戊制…若甲多无庚，残疾废人',
    '甲癸丙|壬||二月己土…先取甲木疏之，忌合，次取癸水润之…加以一丙出透…一见壬水，微末官职',
    '丙癸甲|庚||三月己土…先丙後癸，土暖而润，随用甲疏…郤以庚金为病',
    '癸丙辛|戊|N癸>壬丙|三夏己土…取癸为要，次用丙火…加以辛金生癸…郤忌戊癸化合…或有丙无癸，有壬亦可',
    '癸丙辛|戊|N癸>壬丙|三夏己土…取癸为要，次用丙火…加以辛金生癸…郤忌戊癸化合…或有丙无癸，有壬亦可',
    '癸丙辛|戊|N癸>壬丙|三夏己土…取癸为要，次用丙火…加以辛金生癸…郤忌戊癸化合…或有丙无癸，有壬亦可',
    '癸丙辛|戊||总之三秋己土，先癸後丙，取辛辅癸…见戊透者，主遭凶厄且贫',
    '癸丙辛|戊||总之三秋己土，先癸後丙，取辛辅癸…见戊透者，主遭凶厄且贫',
    '甲癸丙|戊||总之三秋己土，先癸後丙，取辛辅癸，九月土盛，宜甲木疏之',
    '丙甲|壬|M水>戊丙|三冬己土…取丙为尊，甲木参酌…惟初冬壬旺，取戊制之',
    '丁甲丙|||十一月庚金，天气严寒，仍取丁甲，次取丙火照暖',
    '丙丁甲|||十二月庚金…先取丙火解冻，次取丁火炼金，甲亦不可少',
    '丙甲丁||M土>甲丙|正月庚金…先用丙暖庚性，又虑土厚埋金，须甲疏泄…或柱中土多，甲透者贵…总之正月庚金，丙甲为上，丁火次之',
    '丁甲庚||N丁>丙甲|二月庚金…专用丁火，借甲引丁，借庚劈甲，无丁用丙者，富贵多出於勉强',
    '甲丁|||三月庚金，戊土司令…故先甲後丁',
    '壬戊丙||G金>丁壬|四月庚金…但先壬水…次取戊土，丙火佐之…或支成金局，变弱为强，用丙无力，用丁方妙',
    '壬癸|戊己||五月庚金，丁火旺烈，庚金败地，专用壬水，癸又次之…切忌戊己透干制水',
    '丁甲|癸|G土>甲丁|六月庚金…先用丁火，次取甲木…忌癸伤丁…支会土局，甲先丁後',
    '丁甲|壬癸|G土>甲丁|七月庚金，刚锐极矣，专用丁火煆炼，次取木引丁…壬癸相逢总不宜…或支成土局，先甲後丁',
    '丁甲丙|||八月庚金，刚锐支退，用丁甲，丙不可少',
    '甲壬|己|G水>丙甲|九月庚金…宜先用甲疏，後用壬洗…忌见己土浊壬…或支成水局，丙透救之',
    '丁甲丙|||十月庚金，水冷性寒，非丁莫造，非丙不暖。丁甲两透…',
    '丙壬戊甲|癸||十一月辛金…切忌癸出冻金，而困丙火，壬丙两透，不见戊癸…冬月辛金，须丙温暖',
    '丙壬戊己|||十二月辛金…先丙後壬…十二月辛金，丙先壬後，戊己次之',
    '己壬庚|甲||正月辛金…忌甲木司权…先己後壬，己为君，庚为佐',
    '壬甲|戊己|G木>庚壬|二月辛金…壬水为尊，见戊己为病，得甲制伏…或支成木局，泄尽壬水，有庚富贵',
    '壬甲|丙||三月辛金…先壬後甲…所忌者丙贪合也',
    '壬甲癸|丙||四月辛金…忌丙火之燥烈，喜壬水之洗淘…有木制戊…癸透壬藏，富真贵假',
    '壬己癸||N壬>癸己|五月辛金…须己壬兼用…无壬，癸亦可用，但癸力小',
    '壬庚甲|戊||六月辛金…先用壬水，取庚佐之…但忌戊出，得甲制之',
    '壬甲戊|癸||七月辛金…壬水为尊，甲戊酌用可也，癸水不可为用',
    '壬甲|戊己||八月辛金…专用壬水淘洗…故以土为病，见甲制土',
    '壬甲|丙戊||九月辛金…先壬後甲…九月辛金，火土为病，水木为药',
    '壬丙|己||十月辛金…先用壬水，次取丙火…若己多有戊，壬水被困',
    '戊丙|||十一月壬水，阳刃帮身…先取戊土，次用丙火',
    '丙丁甲|||腊月壬水，先取丙火，丁甲为佐',
    '庚丙戊||M水>戊庚丙|正月壬水…宜用庚金之源…凡壬日无比肩羊刃者，不必用戊，专用庚金，以丙为佐。或见比劫…又宜制伏',
    '戊辛庚|||二月壬水，先戊後辛，庚金次之',
    '甲庚|||三月壬水，戊土司权…先用甲疏季土，次取庚金',
    '壬辛庚|||四月壬水…专取壬水比肩为助，次取辛金发源…庚金为佐',
    '癸庚辛|||五月壬水…取癸为用，取庚为佐…辛癸亦可参用',
    '辛甲癸|||六月壬水，先辛後甲，次取癸水',
    '戊丁|癸||七月壬水…专用戊土，次取丁火佐戊制庚…特忌戊癸化合',
    '甲庚|戊||八月壬水…忌戊土为病，专用甲木…八月壬水，栽用甲木，庚金次之',
    '甲丙|||九月壬水，栽用甲木，次用丙火',
    '戊丙庚|||十月壬水…专用戊丙，次取庚金',
    '丙辛|壬||十一月癸水…专用丙火解冻，又要辛金滋扶…要不见壬透',
    '丙丁|||十二月癸水，寒极成冰…宜丙火解冻…有丁出，颇吉',
    '辛丙庚|||正月癸水…先用辛金…次用丙火照暖…辛金为主，庚金次之',
    '庚辛|丁||二月癸水…专用庚金为用，辛金次之，庚辛俱透，无丁出干者，贵由科甲',
    '丙||L>丙辛甲|三月癸水，要分清明谷雨，清明後…专用丙火…谷雨後，虽用丙火，尚宜辛甲佐之',
    '辛庚壬|丁||四月癸水，喜辛金为用，无辛用庚…若有丁破格…总之四月癸水，专用辛金方妙',
    '庚辛壬|||五月癸水，至弱无根，必须庚辛为生身之本…宜见比劫…庚辛壬参酌并用可也',
    '庚辛壬癸|丁|E>壬庚辛|六月癸水，有上下月之分…上半月金神衰弱…宜比劫助身…下半月庚辛有气…又忌丁透',
    '丁甲|||七月癸水…必取丁火为用，或丁透有甲，名有焰之火',
    '辛丙|||八月癸水…取辛金为用，丙火佐之',
    '辛甲壬癸|||九月癸水…专用辛金发水之源，要比肩滋甲制戊…九月癸水，辛甲并用',
    '庚辛|丁|M水>戊庚;M金>丁庚|十月癸水…宜用庚辛为妙，得庚辛两透，不见丁伤者…一派壬水，不见戊制…一派庚辛，得丁出制'
  ];

  // 자평진전 격국 정하기.
  // 록·양인이 먼저. 子午卯酉월은 섞인 기운이 없어 본기(本氣)로, 寅申巳亥월은 본기가 투출하면 본기, 아니면 월지가 삼합을 이루면
  // 그 국(局)으로 변하고(論用神變化 "丙生寅月…甲不透干而會午會戌，則化爲劫"), 그것도 아니면 투출한 다른 장간.
  // 辰戌丑未(잡기)는 투출한 것 → 삼합의 국 → 본기 순(論雜氣 "透干會支，取其清者用之").
  function gyeokPick(c, dg) {
    var mz = c.month.z, hm = c.hide.month;
    if (LOK[dg] === mz) return { gy: '건록격', type: 'lok' };
    if (YANGIN[dg] === mz) return { gy: '양인격', type: 'yangin' };
    var cols = [['년간', c.year], ['월간', c.month], ['시간', c.time]].filter(function (x) { return x[1]; });
    var touAt = function (ch) { var r = null; cols.forEach(function (x) { if (!r && x[1].gz[0] === ch) r = x[0]; }); return r; };
    var zl = [c.year, c.month, c.day, c.time].filter(Boolean).map(function (p) { return p.z; });
    var guk = null;
    SAMHAP.forEach(function (h) { if (guk || h.slice(0, 3).indexOf(mz) < 0) return; var oth = h.slice(0, 3).filter(function (z) { return z !== mz && zl.indexOf(z) >= 0; }); if (oth.length && (mz === h[1] || oth.indexOf(h[1]) >= 0)) guk = h; });
    var nm = function (t) { return t === '편관' ? '칠살격' : t === '비견' || t === '겁재' ? '월겁격' : t + '격'; };
    var tgOf = function (ch) { return tenGod(dg, GAN.indexOf(ch)); };
    var fin = function (type, ch, at) { return { gy: nm(tgOf(ch)), type: type, stem: ch, at: at, guk: null }; };
    var bj = function (ch) { return groupOf(tgOf(ch)) === 0; };
    if ([0, 3, 6, 9].indexOf(mz) >= 0) return fin('pure', hm[0], touAt(hm[0]));
    var touList = hm.filter(function (ch) { return touAt(ch) && !bj(ch); });
    var gukE = guk ? guk[3] : -1;
    if ([2, 5, 8, 11].indexOf(mz) >= 0) {
      if (touAt(hm[0]) && !bj(hm[0])) return fin('tou', hm[0], touAt(hm[0]));
      if (guk && gukE !== el(GAN.indexOf(hm[0]))) return gukFin();
      if (touList.length) return fin('tou', touList[0], touAt(touList[0]));
      return fin('bon', hm[0], null);
    }
    if (touList.length) return fin('tou', touList[0], touAt(touList[0]));
    if (guk) return gukFin();
    return fin('bon', hm[0], null);
    function gukFin() { var t = TG[grp(dg, gukE)][(dg % 2) === (GAN.indexOf(HIDE[guk[1]][0]) % 2) ? 0 : 1]; return { gy: nm(t), type: 'guk', stem: HIDE[guk[1]][0], at: null, guk: guk }; }
  }

  // 자평진전 論用神成敗救應: 격마다 원문의 성(成)·패(敗) 조건과 구응(救應)을 그대로 따져 봅니다.
  // 透 = 년·월·시 천간에 드러남(합으로 묶여 떠난 글자는 뺌), 根 = 지지 본기에 있음. 身强 = 신강 이상, 身弱 = 신약 이하.
  var ZP_SRC = {
    정관격: ['官逢財印，又無刑沖破害，官格成也', '官逢傷剋刑沖，官格敗也', '官逢傷而透印以解之，雜煞而合煞以清之'],
    정재격: ['財生官旺，或財逢食生而身強帶比，或財格透印而位置妥貼，財格成也', '財輕比重，財透七煞，財格敗也', '財逢劫而透食以化之，生官以制之，逢煞而食神制煞以生財，或存財而合煞'],
    편재격: ['財生官旺，或財逢食生而身強帶比，或財格透印而位置妥貼，財格成也', '財輕比重，財透七煞，財格敗也', '財逢劫而透食以化之，生官以制之，逢煞而食神制煞以生財，或存財而合煞'],
    정인격: ['印輕逢煞，或官印雙全，或身印兩旺而用食傷洩氣，或印多逢財而財透根輕，印格成也', '印輕逢財，或身強印重而透煞，印格敗也', '印逢財而劫財以解之，或合財而存印'],
    편인격: ['印輕逢煞，或官印雙全，或身印兩旺而用食傷洩氣，或印多逢財而財透根輕，印格成也', '印輕逢財，或身強印重而透煞，印格敗也', '印逢財而劫財以解之，或合財而存印'],
    식신격: ['食神生財，或食帶煞而無財，棄食就煞而透印，食格成也', '食神逢梟，或生財露煞，食神格敗也', '食逢梟而就煞以成格，或生財以護食'],
    칠살격: ['身強七煞逢制，煞格成也', '七煞逢財無制，七煞格敗也', '煞逢食制，印來護煞，而逢財以去印存食'],
    상관격: ['傷官生財，或傷官佩印而傷官旺，印有根，或傷官旺、身主弱而透煞印，或傷官帶煞而無財，傷官格成也', '傷官非金水而見官，或生財而帶煞，或佩印而傷輕身旺，傷官格敗也', '傷官生財透煞而煞逢合'],
    양인격: ['陽刃透官煞而露財印，不見傷官，陽刃格成也', '陽刃無官煞，刃格敗也', '陽刃用官煞帶傷食，而重印以護之'],
    건록격: ['建祿月劫，透官而逢財印，透財而逢食傷，透煞而遇制伏，建祿月劫之格成也', '建祿月劫，無財官，透煞印，建祿月劫之格敗也', '建祿月劫用官，遇傷而傷被合，用財帶煞而煞被合'],
    월겁격: ['建祿月劫，透官而逢財印，透財而逢食傷，透煞而遇制伏，建祿月劫之格成也', '建祿月劫，無財官，透煞印，建祿月劫之格敗也', '建祿月劫用官，遇傷而傷被合，用財帶煞而煞被合']
  };
  function gyeokSB(c, dg, gy, lv, gs, total, gone) {
    gone = gone || [];
    var st = [['년간', c.year], ['월간', c.month], ['시간', c.time]].filter(function (x) { return x[1] && gone.indexOf(x[0]) < 0; }).map(function (x) { return tenGod(dg, x[1].g); });
    var rt = [c.year, c.month, c.day, c.time].filter(Boolean).map(function (p) { return p.tz; });
    var T = function (t) { return typeof t === 'number' ? st.some(function (x) { return groupOf(x) === t; }) : st.indexOf(t) >= 0; };
    var H = function (t) { return T(t) || (typeof t === 'number' ? rt.some(function (x) { return groupOf(x) === t; }) : rt.indexOf(t) >= 0); };
    var sh = function (g) { return gs[g] / total; }, strong = lv >= 3, weak = lv <= 1, metalWater = el(dg) === 3 || el(dg) === 4;
    var ok = [], bad = [], save = [], sick = -1, med = -1;
    var B = function (cond, txt, g, rescue, rtxt, m) { if (!cond) return; if (rescue) save.push(rtxt); else { bad.push(txt); if (sick < 0) { sick = g; med = m; } } };
    if (gy === '정관격') {
      if (T(2) || T(4)) ok.push(T(2) && T(4) ? '관(官)이 재(財)와 인(印)을 함께 만남' : T(2) ? '재(財)가 관(官)을 생함' : '인(印)이 관(官)을 보호함');
      B(T('상관'), '상관이 관을 침(傷官見官)', 1, T(4), '인성이 상관을 막아 관을 지킴(官逢傷而透印以解之)', 4);
      B(T('편관'), '관살이 섞임(官煞混雜)', 3, false, '', 1);
    } else if (gy === '정재격' || gy === '편재격') {
      if (T(3)) ok.push('재(財)가 관(官)을 생함(財旺生官)');
      if (T(1) && lv >= 2) ok.push('식상이 재를 생하고 신강함(財逢食生而身強)');
      if (T(4) && !T(0)) ok.push('인(印)이 함께 있되 서로 다투지 않음');
      B(sh(0) > sh(2) && T(0), '재는 가볍고 비겁이 무거움(財輕比重)', 0, T(1) || T(3), T(1) ? '식상이 비겁을 재로 돌림(財逢劫而透食以化之)' : '관이 비겁을 누름(生官以制之)', 3);
      B(T('편관'), '재가 칠살을 생함(財透七煞)', 3, T('식신'), '식신이 칠살을 누르고 재를 생함(食神制煞以生財)', 1);
    } else if (gy === '정인격' || gy === '편인격') {
      if (T(3) && sh(4) < 0.3) ok.push('가벼운 인(印)이 관살을 만나 생을 받음(印輕逢煞)');
      if (T(3) && T(4)) ok.push('관과 인이 함께 있음(官印雙全)');
      if (strong && T(1)) ok.push('신강하고 인이 왕해 식상으로 흘림(身印兩旺而用食傷)');
      B(T(2) && sh(4) < sh(2), '가벼운 인이 재를 만남(印輕逢財)', 2, T(0), '비겁이 재를 막아 인을 지킴(印逢財而劫財以解之)', 0);
      B(strong && sh(4) >= 0.3 && T('편관'), '신강하고 인이 무거운데 칠살이 드러남(身強印重而透煞)', 3, false, '', 1);
    } else if (gy === '식신격') {
      if (T(2)) ok.push('식신이 재를 생함(食神生財)');
      if (T('편관') && !T(2)) ok.push('식신이 칠살을 누르고 재가 없음(食帶煞而無財)');
      B(T('편인'), '편인이 식신을 빼앗음(食神逢梟)', 4, T(2) || T('편관'), T(2) ? '재가 편인을 눌러 식신을 지킴(生財以護食)' : '칠살로 나아가 격을 이룸(就煞以成格)', 2);
      B(T(2) && T('편관'), '재를 생하는데 칠살이 드러남(生財露煞)', 3, false, '', 1);
    } else if (gy === '칠살격') {
      if (lv >= 2 && (T(1) || T(4))) ok.push(T(1) ? '신강하고 식상이 칠살을 제함(身強七煞逢制)' : '인이 칠살을 화해 몸을 생함');
      B(T(2) && !T(1), '칠살이 재를 만나고 제어가 없음(七煞逢財無制)', 2, false, '', 0);
      if (!T(1) && !T(4) && weak) bad.push('신약한데 칠살을 제어하거나 풀어 줄 글자가 없음');
    } else if (gy === '상관격') {
      if (T(2)) ok.push('상관이 재를 생함(傷官生財)');
      if (T(4) && sh(1) >= 0.2) ok.push('상관이 왕하고 인으로 다스림(傷官佩印)');
      if (weak && T('편관') && T(4)) ok.push('신약하여 칠살과 인을 씀');
      if (T('편관') && !T(2)) ok.push('상관이 칠살을 제하고 재가 없음(傷官帶煞而無財)');
      B(!metalWater && T('정관'), '금수(金水) 상관이 아닌데 관을 봄(傷官見官)', 3, T(4), '인성이 상관을 다스려 관을 지킴', 4);
      B(T(2) && T('편관'), '재를 생하는데 칠살이 섞임(生財而帶煞)', 3, false, '', 1);
      B(T(4) && sh(1) < 0.15 && strong, '상관은 가볍고 신강한데 인을 씀(佩印而傷輕身旺)', 4, false, '', 2);
    } else if (gy === '양인격') {
      if (T(3) && (T(2) || T(4))) ok.push('양인이 관살을 드러내고 재·인이 받침');
      B(!H(3), '양인에 관살이 없음(陽刃無官煞)', 0, false, '', 3);
      B(T(3) && T('상관'), '관살을 쓰는데 상관이 끼어듦', 1, T(4), '인이 무거워 관살을 지킴(重印以護之)', 4);
    } else if (gy === '건록격' || gy === '월겁격') {
      if (T(3) && (T(2) || T(4))) ok.push('관을 드러내고 재·인이 받침(透官而逢財印)');
      if (T(2) && T(1)) ok.push('재를 드러내고 식상이 생함(透財而逢食傷)');
      if (T('편관') && T(1)) ok.push('칠살을 드러내고 식상이 제함(透煞而遇制伏)');
      B(!T(2) && !T(3), '재와 관이 드러나지 않음(無財官)', 0, false, '', 3);
      B(T('편관') && T(4) && !T(2), '칠살과 인만 드러남(透煞印)', 4, false, '', 2);
    }
    var res = bad.length ? (ok.length ? '성중유패(成中有敗)' : '패격(敗格)') : save.length ? '패중유성(敗中有成)' : ok.length ? '성격(成格)' : '평격(平格)';
    return { res: res, ok: ok, bad: bad, save: save, sick: sick, med: med, src: ZP_SRC[gy] || null };
  }
  // 삼명통회 「論人元司事」: 월령 지장간이 일을 맡는(司事) 순서와 날수. 「支中所藏止以月論，年日時不論」이라 월지에만 씁니다.
  var SAMYS = [[['壬', 7], ['癸', 23]], [['癸', 7], ['庚', 5], ['己', 18]], [['戊', 5], ['丙', 5], ['甲', 20]], [['甲', 7], ['乙', 23]], [['乙', 7], ['壬', 5], ['戊', 18]], [['戊', 7], ['庚', 5], ['丙', 18]], [['丙', 7], ['丁', 23]], [['丁', 7], ['甲', 5], ['己', 18]], [['戊', 5], ['壬', 5], ['庚', 20]], [['庚', 7], ['辛', 23]], [['辛', 7], ['丙', 5], ['戊', 18]], [['戊', 5], ['甲', 5], ['壬', 20]]];
  function saryeong(c) {
    if (!c.month || c.jieDays == null) return null;
    var t = SAMYS[c.month.z], d = Math.max(0, c.jieDays), acc = 0, cur = t[t.length - 1][0];
    for (var i = 0; i < t.length; i++) { acc += t[i][1]; if (d < acc) { cur = t[i][0]; break; } }
    return { stem: cur, day: Math.floor(d) + 1, tbl: t };
  }
  function analyze(c, ov) {
    var dg = c.dayGan, dE = el(dg), es = [0, 0, 0, 0, 0];
    [['year', 1], ['month', 1], ['time', 1]].forEach(function (k) { if (c[k[0]]) es[el(c[k[0]].g)] += k[1]; });
    var bw = { year: 1, month: 3, day: 1.5, time: 1.2 }, R = { 1: [1], 2: [0.7, 0.3], 3: [0.6, 0.3, 0.1] };
    Object.keys(bw).forEach(function (k) {
      if (k === 'month' && c.month) { SAMYS[c.month.z].forEach(function (x) { es[el(GAN.indexOf(x[0]))] += bw.month * x[1] / 30; }); return; }
      var h = c.hide[k] || []; h.forEach(function (ch, i) { es[el(GAN.indexOf(ch))] += bw[k] * R[h.length][i]; });
    });
    var sary = saryeong(c);
    var rel = natalRel(c);
    rel.bonus.forEach(function (v, i) { es[i] = Math.max(0, es[i] + v); });
    rel.shift.forEach(function (x) { es[x[0]] = Math.max(0, es[x[0]] - 1); es[x[1]] += 1; });
    var total = es.reduce(function (a, b) { return a + b; }, 0);
    var gs = [0, 1, 2, 3, 4].map(function (r) { return es[(dE + r) % 5]; });
    var ratio = (gs[0] + gs[4]) / total, strong = ratio >= 0.5;
    var mz = c.month.z, season = [11, 0, 1].indexOf(mz) >= 0 ? 'winter' : [5, 6, 7].indexOf(mz) >= 0 ? 'summer' : null;
    // 궁통보감 조후용신: 원문의 순서에 조건(합국·많은 오행·없는 글자·절기 상하반월)을 적용해 순서를 정하고, 첫 글자를 용신으로 씁니다
    var JR = JOHU[dg * 12 + mz].split('|'), EHX = '木火土金水', GX = function (ch) { return ch + EHX[el(GAN.indexOf(ch))]; };
    var natSt = [c.year, c.month, c.time].filter(Boolean).map(function (p) { return GAN[p.g]; }).join('') + [].concat(c.hide.year || [], c.hide.month || [], c.hide.day || [], c.hide.time || []).join('');
    var rel0 = rel, JT = JR[0], cond = '';
    JR[2].split(';').filter(Boolean).some(function (x) {
      var k = x.split('>'), t = k[0], hit = false, eI = '木火土金水'.indexOf(t[1]);
      if (t[0] === 'G') hit = rel0.formed.some(function (f) { return f.e === eI; });
      else if (t[0] === 'M') hit = es[eI] / total >= 0.35;
      else if (t[0] === 'N') hit = t.slice(1).split('').every(function (ch) { return natSt.indexOf(ch) < 0; });
      else if (t === 'L') hit = !!c.late;
      else if (t === 'E') hit = !c.late;
      if (hit) { JT = k[1]; cond = t[0] === 'G' ? '지지가 ' + t[1] + '국을 이루어' : t[0] === 'M' ? t[1] + ' 기운이 많아' : t[0] === 'N' ? '원국에 ' + t.slice(1).split('').join('·') + pp(GK[GAN.indexOf(t[t.length - 1])], '이', '가') + ' 없어' : t === 'L' ? '중기(中氣) 뒤에 나서' : '중기(中氣) 앞에 나서'; }
      return hit;
    });
    var yE = el(GAN.indexOf(JT[0])), hCh = JT.split('').filter(function (ch) { return el(GAN.indexOf(ch)) !== yE; })[0], hE = hCh ? el(GAN.indexOf(hCh)) : (yE + 4) % 5;
    var yong = grp(dg, yE), hee = grp(dg, hE), mode = '조후';
    var why = '궁통보감은 ' + GAN[dg] + EHX[el(dg)] + ' 일간이 ' + ZHI[mz] + '월에 나면 ' + JR[0].split('').map(GX).join('·') + (JR[0].length > 1 ? ' 순으로' : pp(E_KO[el(GAN.indexOf(JR[0]))], '을', '를')) + ' 취한다고 하였습니다' + (cond ? '. 이 사주는 ' + cond + ' 원문에 따라 ' + JT.split('').map(GX).join('·') + ' 순으로 씁니다' : '') + '. 첫째 ' + GX(JT[0]) + pp(E_KO[yE], '을', '를') + ' 용신으로, ' + (hCh ? GX(hCh) + pp(E_KO[hE], '을', '를') : '용신을 생하는 ' + EHX[hE] + pp(E_KO[hE], '을', '를')) + ' 희신으로 삼습니다';
    var johuSrc = JR[3], johuJi = JR[1];
    var extra = JT.split('').map(function (ch) { return grp(dg, el(GAN.indexOf(ch))); }).filter(function (g, i, arr) { return g !== yong && g !== hee && arr.indexOf(g) === i; });
    var auto = { yong: yong, mode: mode };
    if (ov != null && ov !== '') { yong = grp(dg, +ov); hee = (yong + 4) % 5; mode = '직접 지정'; why = '직접 정한 용신입니다'; extra = []; }
    // 자평진전 격국(論用神·論用神變化·論雜氣如何取用)과 성패(論用神成敗救應)
    var GP = gyeokPick(c, dg), gyeok = GP.gy;
    var S0 = strength(c, es, total, gs, rel);
    var SB = gyeokSB(c, dg, gyeok, S0.lv, gs, total, rel.gone);
    // 용신 취법(서락오 『자평진전평주』 論用神): 扶抑·病藥·調候·專旺·通關 다섯 가지.
    // 순서: 전왕(從·化, 「其勢不可逆」)이 성립하면 그 기세를 따르고, 겨울(亥子丑)·여름(巳午未)에 나면 궁통보감 조후를 먼저 보며(자평진전 「然亦須配氣候而互參之」, 평주 「以調和氣候為急」),
    // 두 세력이 맞서면 통관, 그 밖에는 억부(적천수천미 任氏 「旺則宜泄宜傷，衰則喜幫喜助」)를 씁니다. 병약은 아래에서 따로 봅니다.
    var EH5 = '木火土金水', johuNeed = season != null;
    var pct5 = gs.map(function (v) { return v / total; }), mgW = grp(dg, (function () { var f = rel.formed.filter(function (f) { return f.m.indexOf(mz) >= 0; })[0]; return f ? f.e : el(GAN.indexOf(c.hide.month[0])); })());
    var meth = null;
    if (S0.jong && S0.jong.ok) {
      var JM = { '종아격(從兒格)': [1, 2], '종재격(從財格)': [2, 1], '종살격(從殺格)': [3, 2], '종왕격(從旺格)': [0, 4], '종강격(從强格)': [4, 0] }[S0.jong.name];
      meth = { m: '전왕', y: JM[0], h: JM[1], t: S0.jong.name + '이 성립하여 기세를 거스르지 않고 따릅니다(專旺, 「四柱之氣勢偏於一方其勢不可逆」).' };
    } else if (S0.hwa && S0.hwa.ok) {
      var he2 = EH5.indexOf(S0.hwa.name.split('합화')[1][0]);
      meth = { m: '전왕', y: grp(dg, he2), h: grp(dg, (he2 + 4) % 5), t: S0.hwa.name.split('(')[0] + '가 성립하여 화한 기운을 따릅니다(化氣, 「或從或化」).' };
    } else if (johuNeed) {
      meth = null; // 조후: 아래 궁통보감 결과를 그대로 씁니다
    } else {
      var tg = null;
      for (var ti = 0; ti < 5; ti++) { var tj = (ti + 2) % 5, lo = Math.min(pct5[ti], pct5[tj]), hi = Math.max(pct5[ti], pct5[tj]); if (lo >= 0.25 && lo / hi >= 0.75) tg = [ti, tj, (ti + 1) % 5]; }
      if (tg) meth = { m: '통관', y: tg[2], h: (tg[2] + 4) % 5, t: GROUP[tg[0]] + '과 ' + GROUP[tg[1]] + '이 비슷한 세력으로 맞서 둘을 이어 주는 ' + GROUP[tg[2]] + '을 씁니다(通關, 「兩神對峙，強弱均平，各不相下，須調和之為美」).' };
      else if (S0.lv <= 1) {
        var big = [1, 2, 3].sort(function (x, y) { return gs[y] - gs[x]; })[0];
        meth = big === 2 ? { m: '억부', y: 0, h: 4, t: '일간이 약하고(' + S0.name.slice(0, 2) + ') 재성이 무거워, 비겁으로 몸을 돕고 인성으로 받칩니다(扶, 「衰則喜幫喜助」).' }
          : { m: '억부', y: 4, h: 0, t: '일간이 약하고(' + S0.name.slice(0, 2) + ') ' + (big === 3 ? '관살' : '식상') + '이 무거워, 인성으로 ' + (big === 3 ? '관살을 화하여' : '식상을 다스려') + ' 몸을 돕고 비겁으로 받칩니다(扶, 「衰則喜幫喜助」).' };
      } else if (S0.lv >= 3) {
        meth = S0.own === 4 ? { m: '억부', y: 2, h: 1, t: '일간이 강하고(' + S0.name.slice(0, 2) + ') 인성이 무거워, 재성으로 인성을 덜고 식상으로 받칩니다(抑, 「旺則宜泄宜傷」).' }
          : pct5[3] >= 0.05 ? { m: '억부', y: 3, h: 2, t: '일간이 강하고(' + S0.name.slice(0, 2) + ') 비겁이 무거워, 관살로 누르고 재성으로 받칩니다(抑, 「旺則宜泄宜傷」).' }
          : { m: '억부', y: 1, h: 2, t: '일간이 강하고(' + S0.name.slice(0, 2) + ') 비겁이 무거운데 관살이 거의 없어, 식상으로 흘려보내고 재성으로 받칩니다(抑, 「旺則宜泄宜傷」).' };
      } else {
        meth = pct5[mgW] >= 0.35 ? { m: '억부', y: (mgW + 3) % 5, h: (mgW + 2) % 5, t: '일간은 중화이나 월령의 ' + GROUP[mgW] + '이 너무 강해 이를 누르는 ' + GROUP[(mgW + 3) % 5] + '을 씁니다(「月令之神太強則抑之」).' }
          : { m: '억부', y: (mgW + 4) % 5, h: mgW, t: '일간은 중화이고 월령의 ' + GROUP[mgW] + '이 약해 이를 생하는 ' + GROUP[(mgW + 4) % 5] + '을 씁니다(「月令之神太弱則扶之」).' };
      }
    }
    if (meth) { auto.yong = meth.y; auto.mode = meth.m; }
    if (meth && mode !== '직접 지정') {
      if (meth.y === meth.h) meth.h = (meth.y + 4) % 5;
      yong = meth.y; hee = meth.h; mode = meth.m; extra = [];
      why = meth.t + ' 궁통보감의 조후는 ' + JR[0].split('').map(GX).join('·') + pp(E_KO[el(GAN.indexOf(JR[0][JR[0].length - 1]))], '을', '를') + ' 권하니 참고로 둡니다.';
    }
    // 명리정종 病藥說: 월령의 오행에서 시작해 같은 오행을 모아 무거운 쪽으로 보고(從重者論) 지나치게 왕하면 병(旺之病),
    // 격의 용신을 해치는 글자가 구응 없이 있으면 그것도 병. 병을 덜어 주는 글자가 약(藥)입니다.
    var listed = [yong, hee].concat(extra), bing = [], yak = [], bingWhy = [];
    var mF = rel.formed.filter(function (f) { return f.m.indexOf(mz) >= 0; })[0], mg = grp(dg, mF ? mF.e : el(GAN.indexOf(c.hide.month[0])));
    var heavy = gs.indexOf(Math.max.apply(null, gs));
    if (mg === heavy && gs[mg] / total >= 0.35 && listed.indexOf(mg) < 0) { bing.push(mg); yak.push((mg + 3) % 5); bingWhy.push('wang'); }
    if (SB.sick >= 0 && listed.indexOf(SB.sick) < 0 && bing.indexOf(SB.sick) < 0) { bing.push(SB.sick); yak.push(SB.med >= 0 ? SB.med : (SB.sick + 3) % 5); bingWhy.push('gyeok'); }
    // 기신: 용신을 극하는 오행. 그것이 조후표에 있으면 계절의 적(겨울 수, 여름 화), 그다음 병, 그다음 희신을 극하는 오행 순
    var cold = grp(dg, 4), hot = grp(dg, 1), gi = (yong + 3) % 5;
    if (listed.indexOf(gi) >= 0) {
      var cand = [season === 'winter' ? cold : season === 'summer' ? hot : -1, (hee + 3) % 5].filter(function (g) { return g >= 0 && listed.indexOf(g) < 0 && bing.indexOf(g) < 0 && !(season === 'winter' && g === hot) && !(season === 'summer' && g === cold); });
      gi = cand.length ? cand[0] : -1;
    }
    // 원문이 꺼린다고 밝힌 글자(忌·病)가 있으면 그 오행을 기신으로 씁니다(용신·희신 쪽 오행은 제외)
    var jiSrc = false;
    if (mode === '조후') johuJi.split('').some(function (ch) { var g = grp(dg, el(GAN.indexOf(ch))); if (g === yong || g === hee || extra.indexOf(g) >= 0) return false; gi = g; jiSrc = true; return true; });
    if (bing.indexOf(gi) >= 0) gi = -1;
    var role = [0, 0, 0, 0, 0];
    if (gi >= 0) { role[gi] = -1; var gu = (gi + 4) % 5; if (listed.indexOf(gu) < 0) role[gu] = -0.5; }
    extra.forEach(function (g) { if (g !== gi) role[g] = Math.max(role[g], 0.3); });
    role[hee] = 0.6; role[yong] = 1;
    yak.forEach(function (g) { if (role[g] === 0) role[g] = 0.3; });
    // 병을 낳는 오행도 조금 꺼립니다. 단 토가 금을 낳는 경우는 젖은 흙(辰丑)만 금을 낳으므로(조토불생금) 지지에서 따로 봅니다
    var wetMetal = false;
    bing.forEach(function (g) { role[g] = -1; var f = (g + 4) % 5; if ((dE + g) % 5 === 3) { wetMetal = role[f] === 0; return; } if (role[f] === 0) role[f] = -0.3; });
    var badset = (gi >= 0 ? [gi] : []).concat(bing);
    return {
      es: es, total: total, ratio: ratio, strong: strong, gs: gs,
      yong: yong, hee: hee, gi: gi, gu: gu, role: role, why: why, mode: mode, season: season, jSeason: mode === '조후' ? season : null, rel: rel, auto: auto, dg: dg,
      yongE: E_KO[(dE + yong) % 5], heeE: E_KO[(dE + hee) % 5], giE: gi >= 0 ? E_KO[(dE + gi) % 5] : '', bing: bing, bingE: bing.map(function (g) { return E_KO[(dE + g) % 5]; }), badset: badset, wetMetal: wetMetal,
      yStem: mode === '조후' ? GAN.indexOf(JT[0]) : (function () { var e = (dE + yong) % 5, st = [c.month, c.time, c.year].filter(Boolean).map(function (p) { return p.g; }).filter(function (g) { return el(g) === e; }); return st.length ? st[0] : e * 2; })(), johu: { src: johuSrc, ji: johuJi, jiSrc: jiSrc, order: JT, base: JR[0], cond: cond },
      bStems: badset.map(function (g) { return ((dE + g) % 5) * 2; }),
      sary: sary, gyeok: gyeok, gy: GYEOK[gyeok], gyHow: GP, gySB: SB, yak: yak, bingWhy: bingWhy, yakE: yak.map(function (g) { return E_KO[(dE + g) % 5]; }), dayE: E_KO[dE], GR: GROUP,
      str: S0,
      gg: gunGeop(c, gs, total, S0),
      np: [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1]; }).map(function (x) { return { k: x[0], g: x[1].g, z: x[1].z }; })
    };
  }
  // 일간 강약: 득령·득지·득세(통근·인성·비겁)로 5단계. 용신은 조후로 따로 정하고, 강약은 성향과 운의 체감을 풀이하는 데 씁니다.
  function strength(c, es, total, gs, rel) {
    var dg = c.dayGan, dE = el(dg), ratio = (gs[0] + gs[4]) / total, gOf = function (g) { return grp(dg, el(g)); };
    var mainG = function (z) { return gOf(GAN.indexOf(HIDE[z][0])); }, help = function (g) { return g === 0 || g === 4; };
    var PN = { year: '년', month: '월', day: '일', time: '시' }, ps = ['year', 'month', 'day', 'time'].filter(function (k) { return c[k]; });
    var deukR = help(mainG(c.month.z)), deukJ = help(mainG(c.day.z)) || STG_W[stg(dg, c.day.z)] >= 0.4;
    var stems = ['year', 'month', 'time'].filter(function (k) { return c[k]; }).map(function (k) { return { k: PN[k] + '간', g: c[k].g, r: gOf(c[k].g) }; });
    var hs = stems.filter(function (x) { return help(x.r); });
    var roots = [];
    ps.forEach(function (k) { var z = c[k].z, h = HIDE[z].split('').filter(function (ch) { return el(GAN.indexOf(ch)) === dE; }); if (h.length) roots.push(PN[k] + '지 ' + ZHI[z] + ' 중 ' + h[0]); else if (STG_W[stg(dg, z)] >= 0.4) roots.push(PN[k] + '지 ' + ZHI[z] + '(' + stg(dg, z) + ')'); });
    var sc = ratio + (deukR ? 0.04 : 0) + (deukJ ? 0.02 : 0), lv = sc < 0.2 ? 0 : sc < 0.4 ? 1 : sc < 0.5 ? 2 : sc < 0.7 ? 3 : 4;
    var LV = ['태약(太弱)', '신약(身弱)', '중화(中和)', '신강(身强)', '태강(太强)'];
    var GN = ['비겁', '식상', '재성', '관살', '인성'], oth = [1, 2, 3].sort(function (x, y) { return gs[y] - gs[x]; })[0], own = gs[0] >= gs[4] ? 0 : 4;
    var head = (lv <= 1 ? GN[oth] + pp(GN[oth], '이', '가') + ' 강한 ' : lv >= 3 ? GN[own] + pp(GN[own], '이', '가') + ' 강한 ' : '') + LV[lv].slice(0, 2);
    // 종격·화기격 성립 여부
    var jong = null, EHX = '木火土金水';
    if (lv <= 1 && ratio < 0.3) {
      var JN = { 1: '종아격(從兒格)', 2: '종재격(從財格)', 3: '종살격(從殺格)' }, why = [];
      roots.forEach(function (r) { why.push(r + '에 뿌리(通根)가 있음'); });
      hs.forEach(function (x) { why.push(x.k + ' ' + GAN[x.g] + '(' + GN[x.r] + ')' + pp(GN[x.r], '이', '가') + ' 나를 받침'); });
      if (oth === 3) stems.filter(function (x) { return x.r === 1; }).forEach(function (x) { why.push(x.k + ' ' + GAN[x.g] + '(식상)' + pp(GK[x.g], '이', '가') + ' 관살을 제어함(制殺)'); });
      if (oth === 2) stems.filter(function (x) { return x.r === 0; }).forEach(function (x) { why.push(x.k + ' ' + GAN[x.g] + '(비겁)' + pp(GK[x.g], '이', '가') + ' 재성과 다툼(爭財)'); });
      jong = { name: JN[oth], ok: !why.length, why: why };
    } else if (lv === 4) {
      var nm = own === 0 ? '종왕격(從旺格)' : '종강격(從强格)', w2 = [];
      stems.filter(function (x) { return x.r === 3; }).forEach(function (x) { w2.push(x.k + ' ' + GAN[x.g] + '(관살)' + pp(GK[x.g], '이', '가') + ' 일간을 제어함'); });
      if (gs[2] / total >= 0.1) w2.push('재성이 ' + Math.round(gs[2] / total * 100) + '%로 버티고 있음');
      if (gs[3] / total >= 0.08 && !w2.length) w2.push('관살이 ' + Math.round(gs[3] / total * 100) + '%로 남아 있음');
      jong = { name: nm, ok: !w2.length, why: w2 };
    }
    var hwa = null;
    ['month', 'time'].forEach(function (k) {
      if (!c[k] || Math.abs(c[k].g - dg) !== 5 || hwa) return;
      var mn = Math.min(c[k].g, dg), he = (mn + 2) % 5, w3 = [];
      var mz = c.month.z, inMonth = el(GAN.indexOf(HIDE[mz][0])) === he || rel.formed.some(function (f) { return f.e === he && f.m.indexOf(mz) >= 0; });
      if (!inMonth) w3.push('월지 ' + ZHI[mz] + pp('자축인묘진사오미신유술해'[mz], '이', '가') + ' ' + EHX[he] + ' 기운을 받치지 않음');
      if (es[he] / total < 0.35) w3.push(EHX[he] + ' 기운이 ' + Math.round(es[he] / total * 100) + '%로 화(化)할 만큼 크지 않음');
      roots.forEach(function (r) { w3.push('일간이 ' + r + '에 뿌리를 두어 변하지 않음'); });
      stems.forEach(function (x) { if (x.k !== PN[k] + '간' && (el(x.g) + 2) % 5 === he) w3.push(x.k + ' ' + GAN[x.g] + pp(GK[x.g], '이', '가') + ' ' + EHX[he] + pp(E_KO[he], '을', '를') + ' 극함'); });
      hwa = { name: GAN[mn] + GAN[mn + 5] + '합화' + EHX[he] + '(' + PN[k] + '간 ' + GAN[c[k].g] + pp(GK[c[k].g], '과', '와') + ' 일간의 합)', ok: !w3.length, why: w3 };
    });
    return { lv: lv, name: LV[lv], head: head, ratio: ratio, deukR: deukR, deukJ: deukJ, hs: hs.map(function (x) { return x.k + ' ' + GAN[x.g]; }), roots: roots, jong: jong, hwa: hwa, oth: oth, own: own };
  }

  // 군겁쟁재(群劫爭財): 내 힘이 강하고 비겁이 많은데 재성은 적어, 형제·동료가 한정된 재물을 두고 다투는 구조.
  // 식상(비겁의 힘을 재성으로 흘려보내는 통관)이나 관살(비겁을 눌러 줌)이 넉넉하면 다툼이 풀린 것으로 봅니다.
  function gunGeop(c, gs, total, S) {
    var p = gs.map(function (v) { return v / total; });
    if (S.lv < 3 || p[0] < 0.28 || p[2] < 0.03 || p[2] > p[0] * 0.75) return null;
    var PN = { year: '년', month: '월', day: '일', time: '시' }, isB = function (t) { return t === '비견' || t === '겁재'; }, isJ = function (t) { return t === '편재' || t === '정재'; };
    var why = ['비겁이 ' + Math.round(p[0] * 100) + '%인데 재성은 ' + Math.round(p[2] * 100) + '%에 그침'], agg = [], ease = [];
    var gyeop = ['year', 'month', 'time'].filter(function (k) { return c[k] && c[k].tg === '겁재'; });
    if (gyeop.length) agg.push(gyeop.map(function (k) { return PN[k] + '간 ' + GAN[c[k].g]; }).join('·') + ' 겁재가 천간에 드러남');
    var sc = ['year', 'month', 'day', 'time'].filter(function (k) { return c[k]; });
    sc.forEach(function (k, i) { if (k === 'day' || !isJ(c[k].tg)) return; var nb = [sc[i - 1], sc[i + 1]].filter(function (q) { return q && (q === 'day' || isB(c[q].tg)); }); if (nb.length) agg.push(PN[k] + '간 ' + GAN[c[k].g] + '(재성)' + pp(GK[c[k].g], '이', '가') + ' 비겁 곁에 드러나 있음'); });
    if (isJ(c.day.tz) && [c.month, c.time].filter(Boolean).some(function (q) { return isB(q.tz); })) agg.push('일지 ' + ZHI[c.day.z] + '(재성)' + pp('자축인묘진사오미신유술해'[c.day.z], '이', '가') + ' 비겁 지지 사이에 놓임');
    if (p[1] >= 0.12) ease.push('식상이 ' + Math.round(p[1] * 100) + '%로 비겁의 힘을 재성으로 흘려보냄(통관)');
    if (p[3] >= 0.12) ease.push('관살이 ' + Math.round(p[3] * 100) + '%로 비겁을 눌러 줌(제겁)');
    if (ease.length && !agg.length) return null;
    return { strong: !ease.length, why: why.concat(agg), ease: ease };
  }

  function val(a, t) {
    var g = groupOf(t), v = a.role[g], k = 0.3;
    if (a.gy.good.indexOf(t) >= 0 && a.badset.indexOf(g) < 0) v += k;
    if (a.gy.bad.indexOf(t) >= 0 && g !== a.yong && g !== a.hee) v -= k;
    return v;
  }
  var WARM = { winter: { 5: 0.4, 6: 0.4, 7: 0.4, 10: 0.2, 11: -0.3, 0: -0.4, 1: -0.3, 4: -0.1 }, summer: { 11: 0.4, 0: 0.4, 1: 0.3, 4: 0.3, 8: 0.1, 5: -0.3, 6: -0.4, 7: -0.4, 10: -0.2 } };
  var HIDE = ['癸', '己癸辛', '甲丙戊', '乙', '戊乙癸', '丙庚戊', '丁己', '己丁乙', '庚壬戊', '辛', '戊辛丁', '壬甲'], HR = { 1: [1], 2: [0.7, 0.3], 3: [0.6, 0.3, 0.1] };
  // 운의 지지는 지장간 비중(6:3:1, 정한 값)으로 보고, 계절 온도(조후)와 원국의 뭉친 국을 깨는지까지 더합니다.
  function zval(a, p) {
    var h = HIDE[p.z].split(''), v = 0;
    h.forEach(function (ch, i) { var t = TG[grp(a.dg, el(GAN.indexOf(ch)))][(a.dg % 2) === (GAN.indexOf(ch) % 2) ? 0 : 1]; v += HR[h.length][i] * (i === 0 ? val(a, t) : a.role[groupOf(t)]); });
    v += (a.season && WARM[a.season][p.z]) || 0;
    if (a.wetMetal && (p.z === 1 || p.z === 4)) v -= 0.3;
    v += 0.25 * STG_W[stg(a.yStem, p.z)];
    a.bStems.forEach(function (g) { v -= 0.15 * STG_W[stg(g, p.z)]; });
    a.rel.formed.forEach(function (f) { if (!f.m.some(function (m) { return Math.abs(m - p.z) === 6; })) return; var k = f.full ? 0.5 : 0.3; v += a.role[grp(a.dg, f.e)] < 0 ? k : a.role[grp(a.dg, f.e)] > 0 ? -k : 0; });
    return v;
  }
  function tag(v) { return v >= 0.6 ? '희용(喜用)' : v > 0.15 ? '길(吉)' : v <= -0.6 ? '기신(忌神)' : v < -0.15 ? '구신(仇神)' : '한신(閑神)'; }
  function grade(s) { return s >= 0.35 ? ['길(吉)', 'g2'] : s >= 0.12 ? ['소길(小吉)', 'g1'] : s > -0.12 ? ['평(平)', 'n'] : s > -0.35 ? ['소흉(小凶)', 'b1'] : ['흉(凶)', 'b2']; }
  var STG = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'], STG0 = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];
  var STG_W = { 장생: 0.6, 목욕: 0.2, 관대: 0.4, 건록: 0.8, 제왕: 1, 쇠: 0.1, 병: -0.2, 사: -0.4, 묘: -0.3, 절: -0.6, 태: -0.2, 양: 0.1 };
  function stg(g, z) { var s0 = STG0[g]; return STG[g % 2 === 0 ? (z - s0 + 12) % 12 : (s0 - z + 12) % 12]; }
  // 운 기둥이 원국 글자와 합·충할 때의 가감. 용신 쪽 글자를 묶거나 치면 감점, 기신 쪽 글자를 묶거나 치면 가점,
  // 합해서 나온 오행이 희용이면 가점. 원국의 뭉친 국을 충하는 경우는 zval에서 이미 보므로 여기선 뺍니다.
  function zRole(a, z) { return a.role[grp(a.dg, el(GAN.indexOf(HIDE[z][0])))]; }
  function natAdj(a, p) {
    var out = { g: 0, z: 0 }; if (!p || !a.np) return out;
    var zl = a.np.map(function (q) { return q.z; }), W = { 년: 0.8, 월: 1.2, 일: 1, 시: 0.8 };
    a.np.forEach(function (q) {
      var d = Math.abs(q.g - p.g), w = W[q.k];
      if (d === 5) out.g += q.k === '일' ? 0.15 * a.role[grp(a.dg, ganE(q.g, p.g))] : w * (0.1 * a.role[grp(a.dg, ganE(q.g, p.g))] - 0.1 * a.role[grp(a.dg, el(q.g))]);
      else if (d === 6 && q.k !== '일') out.g -= w * 0.15 * a.role[grp(a.dg, el(q.g))];
      var inGuk = a.rel.formed.some(function (f) { return f.m.indexOf(q.z) >= 0; });
      if (Math.abs(q.z - p.z) === 6) { if (!inGuk) out.z -= w * 0.15 * zRole(a, q.z); }
      else if ((q.z + p.z) % 12 === 1) out.z += w * (0.12 * a.role[grp(a.dg, yukE(q.z, p.z))] - 0.06 * zRole(a, q.z));
    });
    if (zl.indexOf(p.z) < 0) SAMHAP.concat(BANGHAP).forEach(function (h) {
      var mem = h.slice(0, 3); if (mem.indexOf(p.z) < 0) return;
      if (mem.every(function (m) { return m === p.z || zl.indexOf(m) >= 0; })) out.z += 0.2 * a.role[grp(a.dg, h[3])];
    });
    out.g = Math.max(-0.45, Math.min(0.45, out.g)); out.z = Math.max(-0.45, Math.min(0.45, out.z));
    return out;
  }
  // 자평진전 二十八「論支中喜忌逢運透清」: 지지 속에 숨어 있던 희기는 운의 천간으로 드러날 때(透清) 비로소 작용하고,
  // 「支爲干之生地，干爲支之發用…取運亦用此術」: 운의 지지가 천간의 뿌리가 되는지도 함께 봅니다.
  // 배율 1.3(투청)·0.8(뿌리 없음)과 뿌리 가점 0.12·0.06은 원전에 수치가 없어 정한 값입니다.
  var PKN = { 년: '년지', 월: '월지', 일: '일지', 시: '시지' };
  function rootInfo(a, p) {
    var out = { f: 1, tc: [], root: false, rz: [], adj: 0 }; if (!p || !a.np || p.g == null) return out;
    var ch = GAN[p.g], e = el(p.g), gone = (a.rel && a.rel.gone) || [];
    a.np.forEach(function (q) { if (HIDE[q.z].indexOf(ch) >= 0 && GAN[q.g] !== ch) out.tc.push(PKN[q.k] + ' ' + ZHI[q.z]); });
    out.root = a.np.concat([{ z: p.z }]).some(function (q) { return HIDE[q.z].split('').some(function (h) { return el(GAN.indexOf(h)) === e; }); });
    out.f = out.tc.length ? 1.3 : out.root ? 1 : 0.8;
    var W = { 년: 0.8, 월: 1.2, 시: 0.8 }, hz = HIDE[p.z];
    a.np.forEach(function (q) {
      if (q.k === '일' || gone.indexOf(q.k + '간') >= 0) return;
      var exact = hz.indexOf(GAN[q.g]) >= 0, same = hz.split('').some(function (h) { return el(GAN.indexOf(h)) === el(q.g); });
      if (!same) return;
      out.rz.push(q.k + '간 ' + GAN[q.g]);
      out.adj += W[q.k] * (exact ? 0.12 : 0.06) * a.role[grp(a.dg, el(q.g))];
    });
    out.adj = Math.max(-0.3, Math.min(0.3, out.adj));
    return out;
  }
  function hideTxt(a, z) { return HIDE[z].split('').map(function (h) { return h + ' ' + tenGod(a.dg, GAN.indexOf(h)); }).join('·'); }
  function vS0(a, p) { return val(a, p.tg) * rootInfo(a, p).f + natAdj(a, p).g; }
  function vZ0(a, p) { return zval(a, p) + rootInfo(a, p).adj + natAdj(a, p).z; }
  // 자평진전 十四「論命惟以月令用神為主，然亦須配氣候而互參之」: 격국(월령 용신)을 주로, 조후를 함께 참작합니다.
  // 격국 희기는 그 격이 반기는 십성 +1, 꺼리는 십성 −1(천간·지장간, 투청·뿌리 포함). 용신 판단(억부·조후·통관·전왕) 70%에 격국 희기 30%를 더합니다. 0.3은 원전에 숫자가 없어
  // 체감 기록이 있는 세 명식(길흉 51곳)을 0~1로 대조해 가장 잘 맞은 값으로 정한 것입니다(0.3은 37곳, 0.5는 33곳, 0.8은 35곳).
  var GK_W = 0.3;
  function gkT(a, t) { return a.gy.bad.indexOf(t) >= 0 ? -1 : a.gy.good.indexOf(t) >= 0 ? 1 : 0; }
  function gkS(a, p) { return gkT(a, p.tg) * rootInfo(a, p).f; }
  function gkZ(a, p) { var h = HIDE[p.z].split(''), z = 0; h.forEach(function (ch, i) { z += HR[h.length][i] * gkT(a, tenGod(a.dg, GAN.indexOf(ch))); }); return z; }
  function vS(a, p) { return (1 - GK_W) * vS0(a, p) + GK_W * gkS(a, p); }
  // 공망(空亡): 삼명통회 「論空亡」 「夫空亡不言太歲，見生日旬中空亡極」 → 운은 일주 순중(旬中) 공망으로 봅니다.
  // 「若無沖無合無刑，謂真空亡」 → 원국 지지와 충·육합·형이 있으면 해공(解空), 원국에 같은 글자가 있으면 전실(填實, 통설).
  // 진공망(眞空亡)인 운의 지지는 좋든 나쁘든 그 작용을 절반으로 봅니다. 0.5는 원전에 숫자가 없어 정한 값입니다.
  var KONG_W = 0.5;
  function kongU(a, p) {
    var out = { in: false, st: '', why: [] }; if (!p || !a.np || p.z == null) return out;
    var d = a.np.filter(function (q) { return q.k === '일'; })[0]; if (!d) return out;
    var s0 = (d.z - d.g + 12) % 12, kz = [(s0 + 10) % 12, (s0 + 11) % 12];
    if (kz.indexOf(p.z) < 0) return out;
    out.in = true; out.kz = kz;
    a.np.forEach(function (q) {
      if (q.z === p.z) out.why.push(PKN[q.k] + ' ' + ZHI[q.z] + ' 전실');
      else if (Math.abs(q.z - p.z) === 6) out.why.push(PKN[q.k] + ' ' + ZHI[q.z] + ' 충');
      else if ((q.z + p.z) % 12 === 1) out.why.push(PKN[q.k] + ' ' + ZHI[q.z] + ' 합');
      else if (XING.some(function (x) { return (x[0] === p.z && x[1] === q.z) || (x[0] === q.z && x[1] === p.z); }) && q.z !== p.z) out.why.push(PKN[q.k] + ' ' + ZHI[q.z] + ' 형');
    });
    out.st = out.why.some(function (w) { return / 전실$/.test(w); }) ? '전실' : out.why.length ? '해공' : '진공';
    return out;
  }
  function kongF(a, p) { return kongU(a, p).st === '진공' ? KONG_W : 1; }
  function vZ(a, p) { return ((1 - GK_W) * vZ0(a, p) + GK_W * gkZ(a, p)) * kongF(a, p); }
  function pval(a, p) { return p ? (vS(a, p) + vZ(a, p)) / 2 : 0; }

  // 하루 점수(달력 칸 표시용)
  // 총운: 대운 35%, 세운 30%, 월운 20%, 일운 15% (큰 운일수록 무겁게)
  function score(a, o) {
    return 0.35 * pval(a, o.dae) + 0.3 * pval(a, o.se) + 0.2 * pval(a, o.wol) + 0.15 * pval(a, o.il);
  }
  // 오늘의 등급(달력 칸 색과 일운 풀이의 등급이 같은 값): 일진 70% + 바탕 운(대운·세운·월운 35:30:20) 30%
  function bgScore(a, o) { return (0.35 * pval(a, o.dae) + 0.3 * pval(a, o.se) + 0.2 * pval(a, o.wol)) / 0.85; }
  function dayMark(a, o) { return 0.7 * pval(a, o.il) + 0.3 * bgScore(a, o); }

  var TGH = { 비견: '比肩', 겁재: '劫財', 식신: '食神', 상관: '傷官', 편재: '偏財', 정재: '正財', 편관: '偏官', 정관: '正官', 편인: '偏印', 정인: '正印' };
  var DO = {
    비견: ['동료와 일을 나누고 함께 움직이세요', '내 방식만 고집하지 말고 한 번 양보해 보세요'],
    겁재: ['미뤄 둔 일을 과감하게 밀어붙이세요', '충동 지출은 줄이고 말은 부드럽게, 돈 거래는 하루 미루세요'],
    식신: ['만들고 표현하고, 맛있는 것을 나누세요', '늘어지지 않게 오늘 할 일 세 가지만 정해 두세요'],
    상관: ['아이디어를 내고 발표나 글쓰기를 해 보세요', '규칙이나 윗사람에 대한 불만은 말 대신 메모로 남기세요'],
    편재: ['새 사람과 기회를 만나고 거래를 진행하세요', '큰 지출과 투자는 범위를 정하고 하루 더 생각하세요'],
    정재: ['정리, 정산, 계획한 일을 차근차근 처리하세요', '작은 돈에 매달리지 말고 필요한 곳에는 쓰세요'],
    편관: ['어려운 과제에 도전하고 결단을 내리세요', '일정을 빡빡하게 잡지 말고 운전과 안전, 스트레스를 챙기세요'],
    정관: ['약속, 보고, 공식적인 일을 처리하세요', '완벽하게 하려다 굳지 않게 쉬는 시간을 확보하세요'],
    편인: ['기획, 연구, 공부에 몰입하세요', '혼자 의심을 키우지 말고 확인하고 물어보세요'],
    정인: ['배우고, 도움을 청하고, 서류를 처리하세요', '미루지 말고 오늘 할 일 하나는 끝내세요']
  };
  // 운의 바탕: 대운·세운·월운의 십성(천간·지지)과 서로의 관계, 그 위에서 오늘 일진을 읽습니다
  var GHJ = ['비겁(比劫)', '식상(食傷)', '재성(財星)', '관성(官星)', '인성(印星)'];
  var GSW = [ // 신약일 때 / 신강일 때 이 십성이 주는 체감
    ['힘을 보태 주는 동료 기운이라 버티는 힘이 생깁니다', '이미 센 내 힘에 고집이 더해지니 나누고 양보할 줄 알아야 합니다'],
    ['내 힘을 밖으로 쓰게 하니 바쁘고 지치기 쉽습니다', '넘치는 힘을 일과 말로 풀어내니 재능이 빛납니다'],
    ['챙길 일이 많아져 힘이 분산되기 쉽습니다', '넘치는 힘으로 실속을 거두기 좋습니다'],
    ['책임과 압력이 무겁게 느껴지기 쉽습니다', '센 힘을 규칙과 자리로 다잡아 주니 쓰임이 생깁니다'],
    ['도움과 쉼으로 기운을 채워 주니 든든합니다', '생각과 보호가 넘쳐 움직임이 느려지기 쉽습니다']
  ];
  var ROLE_T = ['앞으로 10년 동안 깔리는 무대이자 환경', '올해 겉으로 드러나는 주제와 사건', '이번 달의 일정과 분위기'];
  function roJ(n) { var w = n.replace(/\(.*\)$/, ''), c = w.charCodeAt(w.length - 1) - 0xac00; return n + (c >= 0 && c % 28 && c % 28 !== 8 ? '으로' : '로'); }
  var PAIR_G = [ // a가 (a+1)을 생할 때
    ['비겁생식(比劫生食)', '내 힘이 표현과 생산으로 흘러나가는 흐름입니다. 쌓인 기운을 일과 말, 결과물로 풀어내기 좋습니다'],
    ['식상생재(食傷生財)', '재능과 손발을 움직인 만큼 수입과 성과로 이어지는 흐름입니다'],
    ['재생관(財生官)', '벌고 관리한 것이 자리와 평판, 책임으로 이어지는 흐름입니다'],
    ['관인상생(官印相生)', '밖의 책임과 압력이 배움과 도움, 자격으로 바뀌는 흐름입니다. 윗사람이나 제도의 뒷받침을 받기 쉽습니다'],
    ['인생비(印生比)', '배움과 도움이 내 힘을 채워 주는 흐름입니다. 기운이 충전되지만 받기만 하면 움직임이 느려집니다']
  ];
  var PAIR_K = [ // a가 (a+2)를 극할 때
    ['비겁탈재(比劫奪財)', '내 주장과 경쟁이 재물을 건드리는 구도입니다. 동업·지출·돈 문제에서 선을 분명히 하세요'],
    ['식상제관(食傷制官)', '재능과 말이 규칙·윗사람과 맞서는 구도입니다. 할 말은 하되 형식과 예의를 갖추세요'],
    ['재극인(財剋印)', '현실과 돈 문제가 공부·문서·쉼을 밀어내는 구도입니다. 계약과 서류는 두 번 확인하세요'],
    ['관살제겁(官殺制劫)', '규칙과 책임이 내 고집과 경쟁심을 다잡는 구도입니다. 혼자 앞서기보다 정해진 틀을 따르는 편이 낫습니다'],
    ['인성제식(印星制食)', '생각과 망설임이 표현과 실행을 막는 구도입니다. 계획을 줄이고 하나를 끝내세요']
  ];
  function gNm(g) { return GROUP[g]; }
  function roleW(a, g) { var r = a.role[g]; return r >= 0.6 ? '필요한' : r > 0 ? '도움이 되는' : r < 0 ? '꺼리는' : '중립인'; }
  // 두 십성 무리의 관계 문장 (x에서 y로)
  function pairTxt(a, x, y, sx, sy) {
    if (x === y) return { n: GROUP[x] + ' 겹침', t: sx + pp(sx, '과', '와') + ' ' + sy + pp(sy, '이', '가') + ' 같은 ' + GROUP[x] + '이라 ' + NJ[x][0] + '의 일이 한층 짙어집니다.' + (a.role[x] > 0 ? ' 이 사주에 ' + roleW(a, x) + ' 기운이라 힘이 실립니다.' : a.role[x] < 0 ? ' 이 사주가 꺼리는 기운이 겹치니 그 일의 무게를 덜어 내세요.' : '') };
    var s, t, b;
    if ((x + 1) % 5 === y) { s = PAIR_G[x]; b = y; t = a.role[y] > 0 ? ' 흐름이 이 사주에 ' + roleW(a, y) + ' ' + gNm(y) + '으로 모여 힘이 됩니다.' : a.role[y] < 0 ? ' 다만 흘러드는 곳이 꺼리는 ' + gNm(y) + '이라 그 일이 커지지 않게 덜어 내세요.' : ''; }
    else if ((y + 1) % 5 === x) { s = PAIR_G[y]; b = x; t = a.role[x] > 0 ? ' 흐름이 이 사주에 ' + roleW(a, x) + ' ' + gNm(x) + '으로 모여 힘이 됩니다.' : a.role[x] < 0 ? ' 다만 흘러드는 곳이 꺼리는 ' + gNm(x) + '이라 그 일이 커지지 않게 덜어 내세요.' : ''; }
    else if ((x + 2) % 5 === y) { s = PAIR_K[x]; t = a.role[y] < 0 ? ' 꺼리는 ' + gNm(y) + pp(gNm(y), '을', '를') + ' 눌러 주니 오히려 짐이 덜어집니다.' : a.role[y] > 0 ? ' 필요한 ' + gNm(y) + '이 눌리니 그 분야는 지키는 쪽으로 운용하세요.' : ''; }
    else { s = PAIR_K[y]; t = a.role[x] < 0 ? ' 꺼리는 ' + gNm(x) + pp(gNm(x), '을', '를') + ' 눌러 주니 오히려 짐이 덜어집니다.' : a.role[x] > 0 ? ' 필요한 ' + gNm(x) + '이 눌리니 그 분야는 지키는 쪽으로 운용하세요.' : ''; }
    return { n: s[0], t: s[1] + '.' + t };
  }
  // 두 운 기둥 사이의 천간합·충, 지지 육합·충
  function pillarRel(dg, p, q, np, nq) {
    var out = [], d = Math.abs(p.g - q.g);
    if (d === 5) { var e = ganE(p.g, q.g); out.push(np + ' ' + GAN[p.g] + pp(GK[p.g], '과', '와') + ' ' + nq + ' ' + GAN[q.g] + pp(GK[q.g], '이', '가') + ' 천간합(' + GAN[Math.min(p.g, q.g)] + GAN[Math.max(p.g, q.g)] + hapR(e, dg) + ')을 이루어 두 운이 한 방향으로 묶입니다.'); }
    else if (d === 6) out.push(np + ' ' + GAN[p.g] + pp(GK[p.g], '과', '와') + ' ' + nq + ' ' + GAN[q.g] + pp(GK[q.g], '이', '가') + ' 천간충(' + GAN[Math.min(p.g, q.g)] + GAN[Math.max(p.g, q.g)] + '충)이라 겉으로 드러나는 계획이 서로 엇갈리기 쉽습니다.');
    if (Math.abs(p.z - q.z) === 6) out.push(np + ' ' + ZHI[p.z] + pp('자축인묘진사오미신유술해'[p.z], '과', '와') + ' ' + nq + ' ' + ZHI[q.z] + pp('자축인묘진사오미신유술해'[q.z], '이', '가') + ' 지지충(' + ZHI[p.z] + ZHI[q.z] + '충)이라 환경이 바뀌거나 일정이 흔들리기 쉽습니다.');
    else if ((p.z + q.z) % 12 === 1) out.push(np + ' ' + ZHI[p.z] + pp('자축인묘진사오미신유술해'[p.z], '과', '와') + ' ' + nq + ' ' + ZHI[q.z] + pp('자축인묘진사오미신유술해'[q.z], '이', '가') + ' 육합(' + ZHI[p.z] + ZHI[q.z] + hapR(yukE(p.z, q.z), dg) + ')으로 묶여 두 운이 서로 붙잡아 줍니다.');
    return out;
  }
  function bgStory(a, c, rows, il, bgS0, dyS0) {
    var bg = rows.slice(0, 3).filter(function (r) { return r.p; }), dg = c.dayGan;
    var NMK = { 대운: '대운', 세운: '세운(올해)', 월운: '월운(이번 달)', 일운: '일운(오늘)' };
    var tbl = { h: ['운', '간지', '천간', '지지', '희기'], r: rows.filter(function (r) { return r.p; }).map(function (r) { return [NMK[r.k], r.p.gz, r.p.tg, r.p.tz, r.tag.replace(/\(.*\)/, '')]; }) };
    var st = [], seen = {};
    // 여섯 글자의 십성 분포
    var cnt = [0, 0, 0, 0, 0];
    bg.forEach(function (r) { cnt[groupOf(r.p.tg)] += 1; cnt[groupOf(r.p.tz)] += 1; });
    var ord = [0, 1, 2, 3, 4].sort(function (x, y) { return cnt[y] - cnt[x] || Math.abs(a.role[y]) - Math.abs(a.role[x]); }), D = ord[0], D2 = cnt[ord[1]] >= 2 ? ord[1] : -1;
    var miss = [0, 1, 2, 3, 4].filter(function (g) { return !cnt[g]; });
    var th = '세 운의 여섯 글자를 십성으로 모으면 ' + ord.filter(function (g) { return cnt[g]; }).map(function (g) { return GROUP[g] + ' ' + cnt[g]; }).join(', ') + '입니다. ';
    th += '이 시기의 중심 주제는 ' + GHJ[D] + ', 곧 ' + NJ[D][0] + '입니다' + (D2 >= 0 ? '. 여기에 ' + GHJ[D2] + '도 함께 힘을 쓰니 ' + pairTxt(a, D, D2, GROUP[D], GROUP[D2]).n + '의 흐름이 바탕에 깔립니다' : '') + '. ';
    th += a.role[D] > 0 ? '중심 주제가 이 사주에 ' + roleW(a, D) + ' 기운이라 이 분야의 일을 붙잡을수록 운이 삽니다. ' : a.role[D] < 0 ? '중심 주제가 이 사주가 꺼리는 기운이라 이 분야는 무리하게 키우지 말고 흐름을 돌려 쓰는 지혜가 필요합니다. ' : '';
    if (miss.length) th += miss.map(function (g) { return GROUP[g]; }).join('·') + pp(GROUP[miss[miss.length - 1]], '은', '는') + ' 바탕에 없으니 그 기운이 일진으로 들어오는 날에 그 분야가 특히 도드라집니다.';
    st.push({ h: '바탕의 주제', t: th.split('. ').slice(1, 3).join('. ').trim().replace(/([^.])$/, '$1.') });
    // 오늘 일진이 바탕 위에서
    var g1 = groupOf(il.tg), g2 = groupOf(il.tz), dt = '';
    var pd = pairTxt(a, D, g1, '바탕의 ' + GROUP[D], '오늘 천간 ' + il.tg);
    dt += '오늘 일진 ' + il.gz + pp(il.ko, '은', '는') + ' 천간 ' + il.tg + ', 지지 ' + il.tz + '입니다. ';
    dt += g1 === D ? '바탕의 주제인 ' + GROUP[D] + pp(GROUP[D], '을', '를') + ' 오늘 천간이 한 번 더 겹쳐, 이 시기에 이어져 온 ' + NJ[D][1] + '이 오늘 겉으로 올라옵니다. ' : '바탕의 ' + GROUP[D] + pp(GROUP[D], '과', '와') + ' 오늘 천간 ' + il.tg + '의 관계는 ' + pd.n + '입니다. ' + (seen[pd.n] ? '바탕에 깔린 구도가 오늘 그대로 되살아나니 그 일이 오늘 손에 잡힙니다. ' : pd.t + ' ');
    if (miss.indexOf(g1) >= 0 || (miss.indexOf(g2) >= 0 && g2 !== g1)) { var mg = miss.indexOf(g1) >= 0 ? g1 : g2; dt += '바탕에 없던 ' + GROUP[mg] + pp(GROUP[mg], '이', '가') + ' 오늘 들어오니 ' + NJ[mg][1] + '이 평소보다 새롭게 눈에 띕니다. '; }
    var wl = bg.filter(function (r) { return r.k === '월운'; })[0];
    if (wl) { var pw = pairTxt(a, groupOf(wl.p.tg), g1, '월운 ' + wl.p.tg, '오늘 ' + il.tg); dt += '가장 가까운 이번 달 월운 ' + wl.p.tg + pp(wl.p.tg, '과', '와') + '는 ' + roJ(pw.n) + ' 이어집니다. '; }
    var ppr = []; bg.forEach(function (r) { ppr = ppr.concat(pillarRel(dg, r.p, il, r.k, '오늘')); });
    var mtD = natMeet(a, c, il, '오늘 일진').rl; if (mtD.length) dt += '원국과는, ' + mtD.join(' ') + ' ';
    if (ppr.length) dt += ppr.join(' ') + ' ';
    dt += '종합하면, ';
    dt += bgS0 >= 0.12 ? (dyS0 >= 0.1 ? '바탕도 받쳐 주고 오늘도 힘을 보태니, 미뤄 둔 일을 밀어붙이기 좋은 날입니다.' : dyS0 <= -0.1 ? '큰 흐름은 받쳐 주니 오늘의 작은 걸림만 피하면 됩니다. 결정은 하루 미루고 하던 일을 이어 가세요.' : '바탕이 받쳐 주는 가운데 오늘은 무난하니, 하던 일을 꾸준히 이어 가면 됩니다.')
      : bgS0 <= -0.12 ? (dyS0 >= 0.1 ? '쉬어 가는 시기 속에서 숨통이 트이는 날입니다. 미뤄 둔 일 가운데 꼭 필요한 하나를 오늘 처리하세요.' : dyS0 <= -0.1 ? '바탕과 오늘이 함께 쉬어 가는 쪽이라 지키는 날입니다. 새 일은 줄이고 몸과 관계를 먼저 챙기세요.' : '쉬어 가는 시기에 오늘은 치우치지 않으니, 정리와 준비에 쓰기 좋습니다.')
      : (dyS0 >= 0.1 ? '바탕이 평이한 가운데 오늘이 힘을 보태니, 오늘 한 걸음 나가 보세요.' : dyS0 <= -0.1 ? '바탕이 평이한 가운데 오늘이 기우니, 일을 줄이고 확인을 늘리세요.' : '바탕도 오늘도 평이하니 계획대로 차분히 보내면 됩니다.');
    st.push({ h: '그 위에 놓인 오늘', t: dt.trim() });
    return { h: '운의 바탕', lead: '대운·세운·월운은 아래 각 운의 풀이에 자세히 있습니다. 여기서는 표로 한눈에 보고, 오늘과 이어지는 부분만 짚습니다.', tbl: tbl, stages: st, t: '' };
  }
  function day(a, c, o) {
    var s = dayMark(a, o);
    var bgS0 = (0.35 * pval(a, o.dae) + 0.3 * pval(a, o.se) + 0.2 * pval(a, o.wol)) / 0.85, dyS0 = pval(a, o.il);
    var head = (bgS0 >= 0.12 ? '바탕 운이 받쳐 주는 시기' : bgS0 <= -0.12 ? '바탕 운이 쉬어 가는 시기' : '바탕 운이 평이한 시기') + '에, ' + (dyS0 >= 0.3 ? '일진이 용신을 도와 기세를 끌어올리는 날' : dyS0 >= 0.1 ? '일진이 무난히 힘을 보태는 날' : dyS0 > -0.1 ? '일진이 치우치지 않는 날' : dyS0 > -0.3 ? '일진이 기신 쪽으로 기우는 날' : '일진이 기신·병을 거드는 날') + '입니다.';
    var rows = [['대운', o.dae], ['세운', o.se], ['월운', o.wol], ['일운', o.il]].map(function (r) {
      if (!r[1]) return { k: r[0], p: null, txt: '대운이 시작되기 전이라 월주가 바탕이 됩니다.' };
      var vs = vS(a, r[1]), vz = vZ(a, r[1]);
      return { k: r[0], p: r[1], vs: vs, vz: vz, tag: tag((vs + vz) / 2), ys: stg(a.yStem, r[1].z) };
    });
    var il = o.il, good = [], bad = [];
    function item(label, t, v) {
      if (v > 0.15) good.push({ t: label + ' ' + t + '(' + TGH[t] + ')', txt: '희용으로 작용하여 ' + josa(KW[t][0], '이', '가') + ' 살아납니다. 운용: ' + DO[t][0] + '.' });
      else if (v < -0.15) bad.push({ t: label + ' ' + t + '(' + TGH[t] + ')', txt: '기구로 작용하여 ' + josa(KW[t][1], '이', '가') + ' 드러나기 쉽습니다. 대처: ' + DO[t][1] + '.' });
    }
    var v1 = vS(a, il), v2 = vZ(a, il);
    if (il.tg === il.tz && (v1 > 0.15) === (v2 > 0.15) && (v1 < -0.15) === (v2 < -0.15)) item('일운 천간·지지', il.tg, (v1 + v2) / 2);
    else { item('일운 천간', il.tg, v1); item('일운 지지', il.tz, v2); }
    rows.slice(0, 3).forEach(function (r) {
      if (!r.p) return;
      var v = (r.vs + r.vz) / 2, t = Math.abs(r.vs) >= Math.abs(r.vz) ? r.p.tg : r.p.tz;
      var span = r.k === '대운' ? '10년' : r.k === '세운' ? '올해' : '이번 달';
      if (v > 0.15) good.push({ t: r.k + ' ' + r.p.gz, txt: span + '의 바탕이 희용으로 받쳐 줍니다(' + r.tag + ').\n운용: ' + DO[t][0] + '.' });
      else if (v < -0.15) bad.push({ t: r.k + ' ' + r.p.gz, txt: span + '의 바탕이 기구로 작용합니다(' + r.tag + ').\n대처: ' + DO[t][1] + '.' });
    });
    var yE = (el(a.dg) + a.yong) % 5;
    if (E_EN[yE] === il.ge || E_EN[yE] === il.ze) good.unshift({ t: '용신 ' + E_KO[yE], txt: '오늘 일진에 용신 ' + E_KO[yE] + pp(E_KO[yE], '이', '가') + ' 들어옵니다. 미뤄 둔 중요한 일을 오늘 꺼내 보세요.' });
    a.badset.forEach(function (g) {
      var gE = (el(a.dg) + g) % 5, isB = a.bing.indexOf(g) >= 0, nm = isB ? '넘치는 ' + E_KO[gE] + '(병)' : '기신 ' + E_KO[gE];
      if (E_EN[gE] === il.ge || E_EN[gE] === il.ze) bad.unshift({ t: nm, txt: '오늘 일진에 ' + nm + pp(E_KO[gE], '이', '가') + ' 더해집니다. ' + (isB ? '이미 넘치는 기운이 더 쌓이는 날이라, ' + EM_FIX[gE][0] + '.' : '용신을 누르는 기운이라, 용신 ' + E_KO[yE] + '의 행동(' + YONG_ADV[yE].split('.')[0] + ')으로 균형을 맞춰 보세요.') });
    });
    var stage = '일간 ' + GAN[a.dg] + pp(GK[a.dg], '이', '가') + ' 오늘 지지 ' + zs(il.z) + '에서 ' + il.stage + '에 놓여 ' + STAGE_TXT[il.stage] + '입니다.';
    // 합충: 원국 + 운
    var rel = [];
    (o.rel || []).forEach(function (r) {
      var m = r.match(/^(..)(합|충) \((.)(간|지)\)$/); if (!m) return;
      var lab = '오늘 ' + m[1][0] + ' ↔ 원국 ' + m[3] + (m[4] === '간' ? '간 ' : '지 ') + m[1][1] + ' · ' + (m[2] === '충' ? '충(沖)' : (m[4] === '간' ? '천간합(天干合)' + hapR(ganE(GAN.indexOf(m[1][0]), GAN.indexOf(m[1][1])), c.dayGan) : '육합(六合)' + hapR(yukE(ZHI.indexOf(m[1][0]), ZHI.indexOf(m[1][1])), c.dayGan)));
      rel.push(lab + ': ' + DOM[m[3]] + (m[2] === '충' ? ' 약속·일정이 어긋나거나 의견이 엇갈리기 쉽습니다.\n대처: 관련된 약속은 한 번 더 확인하고, 말은 부드럽게 하세요.' : ' 새 인연이나 약속이 생기기 좋습니다.\n운용: 먼저 연락해 보세요. 다만 끌려가지 않게 기한을 정해 두세요.'));
    });
    [['대운', o.dae], ['세운', o.se], ['월운', o.wol]].forEach(function (r) {
      var q = r[1]; if (!q) return;
      if (Math.abs(q.z - il.z) === 6) rel.push(il.gz[1] + q.gz[1] + ' 충: 일운이 ' + r[0] + '을 충합니다. ' + (r[0] === '세운' ? '올해의 계획' : r[0] === '월운' ? '이번 달 일정' : '큰 방향') + '과 어긋나는 일이 생기면 오늘은 바로 정하지 말고 하루 두고 보세요.');
      if ((q.z + il.z) % 12 === 1) rel.push(il.gz[1] + q.gz[1] + ' 육합' + hapR(yukE(q.z, il.z), c.dayGan) + ': 일운이 ' + r[0] + '과 합합니다. ' + (r[0] === '세운' ? '올해' : r[0] === '월운' ? '이번 달' : '요즘') + ' 붙잡고 있는 일을 한 걸음 진행해 보세요.');
    });
    var zl = [c.year, c.month, c.day, c.time].filter(Boolean).map(function (p) { return p.z; });
    [['일운', il], ['월운', o.wol], ['세운', o.se], ['대운', o.dae]].forEach(function (x) {
      if (!x[1]) return;
      var z = x[1].z, nm = x[0], p = x[1];
      a.rel.formed.forEach(function (f) {
        f.m.forEach(function (m) {
          if (Math.abs(m - z) !== 6) return;
          var r0 = a.role[grp(c.dayGan, f.e)], gk = f.m.map(zs).join('') + ' ' + E_KO[f.e] + '국';
          if (r0 < 0) good.unshift({ t: nm + ' ' + zs(z) + zs(m) + '충으로 ' + gk + ' 풀림', txt: '원국의 ' + gk + '을 ' + nm + '의 ' + zs(z) + '(' + p.tz + ')' + pp(p.tz, '이', '가') + ' 충개(沖開)합니다. 기신 쪽으로 결속된 세력이 풀리면서 ' + zs(z) + pp('자축인묘진사오미신유술해'[z], '이', '가') + ' 가져오는 ' + josa(KW[p.tz][0], '이', '가') + ' 크게 살아납니다. 운용: ' + DO[p.tz][0] + '.' });
          else if (r0 > 0) bad.unshift({ t: nm + ' ' + zs(z) + zs(m) + '충으로 ' + gk + ' 흔들림', txt: '용신 쪽으로 모여 있던 ' + gk + '이 흩어집니다. 대처: 새 일을 벌이기보다 지금 가진 것을 지키세요.' });
          else rel.push(zs(z) + zs(m) + '충: ' + nm + '이 원국의 ' + gk + '을 흔듭니다. 일정을 여유 있게 잡으세요.');
        });
      });
      if (nm === '대운' || nm === '월운') return;
      SAMHAP.concat(BANGHAP).forEach(function (h) {
        var mem = h.slice(0, 3);
        if (mem.indexOf(z) < 0) return;
        var others = mem.filter(function (m) { return m !== z; });
        if (others.every(function (m) { return zl.indexOf(m) >= 0; }) && zl.indexOf(z) < 0) {
          var r1 = a.role[grp(c.dayGan, h[3])];
          rel.push(mem.map(zs).join('') + ' ' + (h[3] === samE(h[1]) && SAMHAP.indexOf(h) >= 0 ? '삼합(三合)' : '방합(方合)') + hapR(h[3], c.dayGan, 1) + ': ' + nm + '이 원국과 ' + E_KO[h[3]] + '국을 완성합니다. ' + (r1 > 0 ? '필요한 ' + E_KO[h[3]] + ' 기운이 크게 모이니 중요한 일을 이때 추진하세요.' : r1 < 0 ? E_KO[h[3]] + ' 기운이 한꺼번에 몰려 무게가 실리기 쉽습니다. 일을 나누고 쉬는 시간을 꼭 챙기세요.' : E_KO[h[3]] + ' 기운이 크게 모입니다.'));
        }
      });
    });
    a.rel.gchong.forEach(function (q) {
      var ae = el(q.atk), ve = el(q.vic), rv = a.role[grp(c.dayGan, ve)], nmC = GAN[Math.min(q.atk, q.vic)] + GAN[Math.max(q.atk, q.vic)] + '충';
      [['세운', o.se], ['대운', o.dae], ['일운', il]].forEach(function (x) {
        var p = x[1]; if (!p || rv === 0) return;
        var e = el(p.g);
        if (e === ve) (rv > 0 ? good : bad).unshift({ t: x[0] + ' ' + GAN[p.g] + ' · 원국 ' + nmC + ' 반극(反剋)', txt: x[0] + '의 ' + GAN[p.g] + pp(GK[p.g], '이', '가') + ' 원국 ' + GAN[q.vic] + pp(GK[q.vic], '을', '를') + ' 도와 ' + GAN[q.atk] + pp(GK[q.atk], '을', '를') + ' 되받아칩니다. ' + (rv > 0 ? '눌려 있던 희용의 글자가 힘을 되찾으니, 그동안 막혀 있던 일을 이때 다시 꺼내십시오.' : '눌려 있던 기신 쪽 글자가 살아나니, 그 십성의 일은 무리하지 마십시오.') });
        else if (e === ae) (rv > 0 ? bad : good).unshift({ t: x[0] + ' ' + GAN[p.g] + ' · 원국 ' + nmC + ' 가중', txt: x[0] + '의 ' + GAN[p.g] + pp(GK[p.g], '이', '가') + ' 원국 ' + GAN[q.atk] + pp(GK[q.atk], '을', '를') + ' 거들어 ' + GAN[q.vic] + pp(GK[q.vic], '을', '를') + ' 더 세게 칩니다. ' + (rv > 0 ? '희용의 글자가 힘이 빠지기 쉬우니 그 십성의 일은 지키는 쪽으로 운용하십시오.' : '기신 쪽 글자를 한 번 더 눌러 주니 오히려 부담이 덜어집니다.') });
      });
    });
    // 원국의 국을 풀어 주는 충은 좋은 기운에 이미 적었으니 일반 충 문구는 뺍니다
    good.forEach(function (g) { var m = g.t.match(/^일운 (.)(.)충으로/); if (m) rel = rel.filter(function (r) { return r.indexOf(m[1] + m[2] + '충: ') !== 0 || r.indexOf('자리의') < 0; }); });
    var sty = [], bgw = function (t) { return /喜用|吉/.test(t) ? '받쳐 주고' : /忌|仇/.test(t) ? '숨을 고르게 하고' : '무난하고'; };
    var bgRows = rows.slice(0, 3).filter(function (r) { return r.p; });
    var nmK = { 대운: '대운', 세운: '올해', 월운: '이번 달' };
    var p1 = bgRows.map(function (r) { return nmK[r.k] + ' ' + r.p.gz + pp(r.p.ko, '이', '가') + ' ' + bgw(r.tag); }).join(', ');
    p1 = p1.replace(/(받쳐 주고|숨을 고르게 하고|무난하고)$/, function (m) { return m === '받쳐 주고' ? '받쳐 주는' : m === '숨을 고르게 하고' ? '숨을 고르게 하는' : '무난한'; });
    var g1 = groupOf(il.tg), g2 = groupOf(il.tz);
    sty.push(bgStory(a, c, rows, il, bgS0, dyS0)); sty.push({ h: '오늘의 일진', t: '그 위에 오늘 일진 ' + il.gz + pp(il.ko, '이', '가') + ' 들어오는데, 나에게 ' + (il.tg === il.tz ? il.tg : il.tg + '·' + il.tz) + '에 해당해 ' + NJ[g1][1] + (g2 !== g1 ? '과 ' + NJ[g2][1] : '') + pp(g2 !== g1 ? NJ[g2][1] : NJ[g1][1], '이', '가') + ' 중심이 되는 날입니다. ' + (dyS0 >= 0.1 ? '일진이 나에게 도움이 되는 글자라 ' + josa(KW[il.tg][0], '이', '가') + ' 살아나기 좋습니다.' : dyS0 <= -0.1 ? '일진이 나와 결이 맞지 않는 글자라 ' + josa(KW[il.tg][1], '이', '가') + ' 드러나기 쉽습니다.' : '일진의 힘은 치우치지 않아 무난합니다.') + (a.str.lv <= 1 && (g1 === 0 || g1 === 4) ? ' 신약한 사주라 오늘처럼 ' + (g1 === 0 ? '비겁' : '인성') + '이 들어오는 날은 힘을 보태 주는 느낌을 받기 쉽습니다.' : a.str.lv >= 3 && (g1 === 0 || g1 === 4) ? ' 신강한 사주에 ' + (g1 === 0 ? '비겁' : '인성') + '이 더해지는 날이라 고집이 세지기 쉬우니 한발 물러서 듣는 여유를 두세요.' : a.str.lv <= 1 && g1 === a.str.oth ? ' 신약한 사주에 이미 강한 ' + ['', '식상', '재성', '관살'][g1] + '이 더해지는 날이라 일을 벌이기보다 줄이는 편이 낫습니다.' : '') });
    var sp = [];
    good.concat(bad).forEach(function (x) {
      var m = x.t.match(/^(일운|월운|세운|대운) .{2}충으로 (.+) 풀림$/);
      if (m) sp.push((m[1] === '일운' ? '특히 오늘은' : m[1] === '월운' ? '이번 달은' : m[1] === '세운' ? '올해는' : '이 대운은') + ' 원국의 ' + m[2] + '이 풀리는 때라, 막혀 있던 기운이 움직이며 ' + josa(KW[({ 일운: il, 월운: o.wol, 세운: o.se, 대운: o.dae }[m[1]] || il).tz][0], '이', '가') + ' 열리기 쉽습니다.');
      else if (/반극/.test(x.t) && /^세운|^대운/.test(x.t) && good.indexOf(x) >= 0) { var hc = x.t.split(' · ')[0].split(' ')[1], hi = GAN.indexOf(hc); sp.push((/^세운/.test(x.t) ? '올해 들어온 ' : '대운의 ') + hc + pp(GK[hi], '이', '가') + ' 원국에서 눌려 있던 희용의 글자를 일으켜 세우는 흐름도 함께 작용합니다.'); }
      else if (/^용신 /.test(x.t)) sp.push('오늘 일진에 용신 ' + x.t.slice(3) + pp(x.t.slice(3), '이', '가') + ' 들어와, 미뤄 둔 중요한 일을 꺼내기 좋은 날입니다.');
      else if (/^(넘치는|기신) /.test(x.t)) sp.push('다만 ' + x.t.replace(/\(병\)/, '') + ' 기운이 더해지는 날이라 무리하지 않는 편이 좋습니다.');
    });
    if (sp.length) sty.push({ h: '오늘 눈여겨볼 점', t: sp.slice(0, 3).join(' ') });
    var nj = naejeong(a, c, il, o), pal = nj.filter(function (t) { return / ↔ 오늘 /.test(t); }).map(function (t) { return t.split(': ')[1].split('\n')[0]; });
    var ssl0 = nj.filter(function (t) { return /^오늘의 12신살/.test(t); }).map(function (t) { return t.split(': ')[1].split('\n')[0]; });
    if (pal.length || ssl0.length) sty.push({ h: '원국과 신살', t: (pal.length ? '원국과의 관계로 보면 ' + pal[0].replace(/^(.)/, '$1') + ' ' : '') + (ssl0.length ? '신살로는 ' + ssl0[0].replace(/^오늘은 /, '') : '') });
    var adv1 = (good.map(function (x) { return (x.txt.match(/운용: ([^.]+)\./) || [])[1]; }).filter(Boolean)[0]), adv2 = (bad.map(function (x) { return (x.txt.match(/대처: ([^.]+)\./) || [])[1]; }).filter(Boolean)[0]);
    if (adv1 || adv2) sty.push({ h: '오늘의 조언', t: (adv1 ? '살릴 일로는 ' + adv1 + '. ' : '') + (adv2 ? (adv1 ? '그리고 ' : '오늘은 ') + adv2 + '.' : '') });
    // 분야별 오늘: 일진 십성, 원국 궁위와의 합충, 희기, 12운성·귀인으로 봅니다(점수 엔진과 별개인 풀이용 판정)
    var gS = groupOf(il.tg), gZ = groupOf(il.tz), vS0 = vS(a, il), vZ0 = vZ(a, il);
    var has = function (g) { var r = []; if (gS === g) r.push(vS0); if (gZ === g) r.push(vZ0); return r; };
    var avg = function (r) { return r.length ? r.reduce(function (p, q) { return p + q; }, 0) / r.length : null; };
    var palRel = function (p) { if (!p) return 0; if (Math.abs(p.z - il.z) === 6) return -1; if ((p.z + il.z) % 12 === 1) return 1; return 0; };
    var FG = function (v) { return v > 0.2 ? ['길', 'g'] : v < -0.2 ? ['흉', 'b'] : ['평', 'n']; };
    var zk = '자축인묘진사오미신유술해'[il.z], zi = ZHI[il.z] + pp(zk, '이', '가');
    var fld = [], spG = c.gender ? 2 : 3, dyF = dyS0;
    var mk = function (h, inv, v, intro, T, extra) { var g = FG(v); fld.push({ h: h, g: g, t: intro + ' ' + T[g[1] === 'g' ? 0 : g[1] === 'n' ? 1 : 2] + (extra ? ' ' + extra : '') }); };
    // 재물: 재성(직접), 식상(재물의 씨앗), 겁재(나눔·누수)
    var fj = avg(has(2)), fs = avg(has(1)), comp = il.tg === '겁재' || il.tz === '겁재';
    mk('재물운', 1, fj != null ? 0.4 * dyF + 0.6 * fj - (comp ? 0.3 : 0) : fs != null ? 0.4 * dyF + 0.35 * fs - (comp ? 0.3 : 0) : 0.3 * dyF - (comp ? 0.3 : 0),
      fj != null ? '오늘은 돈과 거래의 기운(재성)이 직접 들어오는 날입니다.' : fs != null ? '오늘은 재능과 표현의 기운(식상)이 들어와 재물의 씨앗을 뿌리는 날입니다.' : '오늘은 재물의 기운이 직접 움직이는 날은 아닙니다.',
      fj != null ? ['수입이나 좋은 조건의 거래가 생기기 쉬우니 미뤄 둔 정산이나 계약을 진행해 보세요.', '돈 이야기는 오가지만 크게 늘거나 줄지는 않으니 평소대로 관리하면 됩니다.', '돈이 오가도 내 쪽에 남는 것이 적기 쉬우니 큰 지출과 투자는 하루 미루고 내역을 점검하세요.'] : ['내 실력과 아이디어가 나중에 돈이 될 씨앗이 되니 제안이나 영업에 힘을 실어 보세요.', '평소 하던 관리를 이어 가면 무난합니다.', '들어오는 것보다 나가는 것이 많기 쉬우니 충동구매와 즉흥적인 투자는 피하세요.'],
      comp ? '경쟁과 나눔의 기운(겁재)이 함께 들어와 돈이 새거나 몫을 나누게 되기 쉬우니 보증과 빌려주는 일은 피하세요.' : '');
    // 일·직장: 관성, 월지(직장 자리) 합충, 상관견관
    var fg = avg(has(3)), mR = palRel(c.month), sang = (il.tg === '상관' || il.tz === '상관') && a.gs[3] / a.total >= 0.2;
    mk('일·직장', 1, (fg != null ? 0.4 * dyF + 0.6 * fg : 0.3 * dyF) + 0.25 * mR - (sang ? 0.25 : 0),
      fg != null ? '오늘은 직장과 책임의 기운(관성)이 들어오는 날입니다.' : '오늘은 ' + G_EASY[gS] + (gZ !== gS ? pp(G_EASY[gS], '과', '와') + ' ' + G_EASY[gZ] : '') + '의 기운이 중심인 날입니다.',
      fg != null ? ['맡은 일이 인정받거나 중요한 역할이 주어지기 쉬우니 보고와 발표를 오늘로 잡아 보세요.', '책임은 늘지만 감당할 만하니 하던 일을 차분히 이어 가세요.', '책임이 무거워지기 쉬우니 일정을 여유 있게 잡고 실수 없이 기본을 챙기세요.'] : ['하던 일이 순조롭게 풀리니 밀린 일을 처리하기 좋습니다.', '큰 변화 없이 하던 일을 이어 가면 됩니다.', '새 일을 벌이기보다 정리와 마무리에 쓰는 편이 좋습니다.'],
      (mR < 0 ? '직장 자리(월지 ' + ZHI[c.month.z] + ')를 오늘 ' + zi + ' 충하니 갑작스러운 일정 변경이나 자리 이동에 대비하세요.' : mR > 0 ? '직장 자리(월지 ' + ZHI[c.month.z] + ')와 오늘 ' + zi + ' 합하여 ' + '木火土金水'[yukE(c.month.z, il.z)] + '(' + GROUP[grp(c.dayGan, yukE(c.month.z, il.z))] + ') 기운이 되니 동료나 윗사람과 손발이 잘 맞습니다.' : '') + (sang ? ' 말과 표현의 기운(상관)이 강해 윗사람과 의견이 갈리기 쉬우니, 하고 싶은 말은 한 번 걸러서 하세요.' : ''));
    // 인간관계: 비겁, 년지(바깥 관계) 합충, 천을귀인
    var fb = avg(has(0)), yR = palRel(c.year), gu = GUIN[c.dayGan].indexOf(il.z) >= 0;
    mk('인간관계', 1, (fb != null ? 0.4 * dyF + 0.6 * fb : 0.3 * dyF) + 0.2 * yR + (gu ? 0.3 : 0),
      fb != null ? '오늘은 동료와 친구의 기운(비겁)이 들어와 사람을 만날 일이 많은 날입니다.' : '오늘은 사람 관계에 큰 움직임은 없는 날입니다.',
      ['만나는 사람이 힘이 되어 주니 협업과 모임을 반기세요.', '만나는 사람과 무난하게 지냅니다.', '경쟁심이 생기거나 말이 세지기 쉬우니 선을 분명히 하고 말투를 한 번 더 살피세요.'],
      (gu ? '오늘 지지 ' + ZHI[il.z] + pp(zk, '은', '는') + ' 나의 천을귀인이라 뜻밖의 도움을 받기 쉬우니, 부탁할 일이 있으면 오늘 말해 보세요.' : '') + (yR < 0 ? ' 바깥 관계의 자리(년지)를 충하니 오랜만의 연락이나 모임에서 엇갈림이 생기기 쉽습니다.' : ''));
    // 연애·가정: 배우자성, 일지(배우자 자리) 합충, 도화
    var fl = avg(has(spG)), dR = palRel(c.day), dohwa = sinsal(c.year.z, il.z) === 1;
    mk('연애·가정', 1, (fl != null ? 0.4 * dyF + 0.6 * fl : 0.3 * dyF) + 0.3 * dR + (dohwa ? 0.1 : 0),
      fl != null ? '오늘은 배우자를 뜻하는 ' + (c.gender ? '재성' : '관성') + pp(c.gender ? '재성' : '관성', '이', '가') + ' 들어와 연인이나 배우자와 관련된 일이 생기기 쉬운 날입니다.' : '오늘은 연애와 가정에 큰 움직임이 있는 날은 아닙니다.',
      ['함께 시간을 보내거나 마음을 표현하기 좋습니다.', '평소처럼 다정하게 지내면 됩니다.', '기대가 엇갈리기 쉬우니 서운한 마음은 부드럽게 말하고, 피곤함을 가족에게 쏟지 않도록 조심하세요.'],
      (dR < 0 ? '배우자 자리(일지 ' + ZHI[c.day.z] + ')를 오늘 ' + zi + ' 충하니 중요한 이야기는 다른 날로 미루세요.' : dR > 0 ? '배우자 자리(일지 ' + ZHI[c.day.z] + ')와 오늘 ' + zi + ' 합하여 ' + '木火土金水'[yukE(c.day.z, il.z)] + '(' + GROUP[grp(c.dayGan, yukE(c.day.z, il.z))] + ') 기운이 되니 가까운 사이가 더 가까워지기 좋습니다.' : '') + (dohwa ? ' 도화(년살)의 날이라 사람들의 관심이 모이고 새 인연이 생기기 쉽습니다.' : ''));
    // 건강·컨디션: 일간의 12운성, 넘치는 오행, 일지 충
    var sw = STG_W[stg(c.dayGan, il.z)], overE = a.bing.map(function (g) { return (el(c.dayGan) + g) % 5; }), heavy = overE.indexOf(el(il.g)) >= 0 || overE.indexOf(el(GAN.indexOf(HIDE[il.z][0]))) >= 0;
    var ORG2 = ['간과 근육, 눈', '심장과 혈액순환', '위장과 소화', '호흡기와 피부', '신장과 허리'];
    mk('건강·컨디션', 1, 0.4 * dyF + 0.4 * sw + 0.2 * dR - (heavy ? 0.2 : 0),
      '오늘 내 일간은 12운성으로 ' + stg(c.dayGan, il.z) + '에 놓이는 날입니다.',
      ['컨디션이 좋은 편이니 운동이나 체력을 쓰는 일을 하기 좋습니다.', '컨디션이 평소와 비슷하니 하던 리듬을 지키면 됩니다.', '기운이 가라앉기 쉬우니 무리한 일정은 줄이고 잠을 넉넉히 챙기세요.'],
      (heavy ? '이미 넘치는 기운이 더해지는 날이라 ' + ORG2[overE[0]] + ' 쪽이 쉽게 지치니 가볍게 관리해 주세요.' : '') + (dR < 0 ? ' 내 자리가 충을 받아 몸의 리듬이 흔들리기 쉬우니 운전과 계단에서는 천천히 움직이세요.' : ''));
    var W = vS0 <= vZ0 ? gS : gZ;
    var cause = [comp ? 0 : fj != null ? 2 : fs != null ? 1 : W, fg != null ? 3 : sang ? 1 : W, fb != null ? 0 : W, fl != null ? spG : W, heavy ? grp(c.dayGan, overE[0]) : W];
    fld.forEach(function (f, i) { if (f.g[1] === 'b') f.fix = fixFor(a, c, cause[i], f.h); });
    var bgS = bgScore(a, o), dyS = pval(a, il);
    // 분야별 문장은 '오늘은'으로 반복해 시작하지 않게 다듬습니다
    fld.forEach(function (f) { f.t = f.t.replace(/^오늘은 /, '').replace(/^오늘 내 일간은/, '내 일간은').replace(/오늘 지지/g, '일진의 지지').replace(/([를을와과]) 오늘 /g, '$1 일진 ').replace(/오늘로 잡아/g, '이날로 잡아').replace(/있으면 오늘 말해/g, '있으면 이날 말해').replace(/\s{2,}/g, ' ').trim(); });
    return { story: sty, fields: fld, score: s, grade: grade(s), bg: grade(bgS), dy: grade(dyS), mark: s, head: head, rows: rows, good: good, bad: bad, stage: stage, rel: rel, nj: naejeong(a, c, il, o), yStem: GAN[a.yStem],
      ysTxt: '용신 ' + GAN[a.yStem] + pp(GK[a.yStem], '이', '가') + ' 오늘 지지에서 ' + stg(a.yStem, il.z) + (STG_W[stg(a.yStem, il.z)] >= 0.4 ? '에 앉아 힘이 살아 있습니다(得地).' : STG_W[stg(a.yStem, il.z)] <= -0.2 ? '에 놓여 힘이 약해집니다(無力). 용신을 쓰는 일은 무리하지 마세요.' : '에 놓여 힘이 보통입니다.') };
  }


  // 흉일 때 풀어 주는 법: 원인 기운(십성 그룹)을 그것이 낳는 기운으로 흘려보내고(설기), 그 기운도 꺼리면 누르는 기운으로 다스리며(제화), 둘 다 어려우면 용신을 채웁니다.
  var FLOW_ACT = [
    ['믿을 만한 동료와 일을 나눠 맡기', '함께 운동하거나 모임에 나가 기운 섞기', '혼자 끌어안지 말고 도움 요청하기'],
    ['글쓰기·말하기·만들기로 밖으로 표현하기', '땀이 나는 운동으로 몸의 기운 빼 주기', '가까운 사람에게 작은 것을 베풀기'],
    ['지출표와 할 일 목록을 숫자로 정리하기', '책상과 집을 치워 결과가 눈에 보이게 하기', '작은 성과라도 마무리해 매듭짓기'],
    ['일정표를 짜고 정한 순서대로 움직이기', '약속과 마감을 미리 정해 두기', '맡은 일 하나를 끝까지 마무리하기'],
    ['책을 읽거나 공부·자격 준비하기', '믿을 만한 윗사람·전문가에게 조언 구하기', '잠을 넉넉히 자고 쉬는 시간 확보하기']
  ];
  var E_ACT = ['초록색 소품과 식물, 동쪽, 숲길 산책', '붉은 계열 옷, 남쪽, 햇볕 쬐기와 따뜻한 차', '노랑·갈색 계열, 규칙적인 식사, 흙길 걷기', '흰색·은색 소품, 서쪽, 정리정돈과 깊은 호흡', '검정·남색 계열, 북쪽, 물 자주 마시기와 반신욕'];
  // 분야별로 흘려보낼 기운(0 비겁 1 식상 2 재성 3 관성 4 인성)에 맞춘 구체 행동
  var FA = {
    재물: ['돈 관리는 믿을 만한 가족·동료와 함께 점검하기', '가진 재주를 작은 부업·판매·강의로 돈 되는 일로 바꾸기', '가계부를 쓰고 고정 지출부터 줄이기', '예산 한도와 자동 저축을 정해 규칙대로 쓰기', '큰돈 결정 전에 전문가 상담을 받고 서류를 꼼꼼히 읽기'],
    '일·': ['혼자 안고 있는 일을 팀과 나눠 맡기', '아이디어를 글·발표 자료로 정리해 내보이기', '성과를 숫자로 정리해 보고하기', '할 일 목록과 마감표를 만들어 순서대로 처리하기', '선배·상사에게 먼저 조언을 구하고 필요한 공부하기'],
    인간: ['오래된 친구와 편하게 시간 보내기', '하고 싶은 말은 글로 한 번 다듬어 전하기', '밥 한 끼, 작은 선물로 마음 표현하기', '약속 시간과 역할을 분명히 정해 두기', '듣는 쪽에 서서 상대 이야기를 먼저 들어 주기'],
    연애: ['둘만의 고민을 믿을 만한 친구에게 털어놓기', '서운한 마음은 짧은 편지나 메시지로 부드럽게 전하기', '함께 장보기·요리처럼 생활을 같이하는 시간 만들기', '데이트·가족 일정을 미리 정해 지키기', '혼자 쉬는 시간을 서로 인정해 주기'],
    건강: ['함께 걷기·운동 모임처럼 사람과 몸을 움직이기', '땀이 나는 운동이나 노래·춤으로 기운 풀기', '식사 시간을 정해 규칙적으로 먹기', '잠드는 시간과 일어나는 시간을 일정하게 지키기', '낮잠·명상·반신욕으로 충분히 쉬기']
  };
  function fixFor(a, c, g, field) {
    var f = (g + 1) % 5, how = 'flow';
    if (a.role[f] < 0) { f = (g + 3) % 5; how = a.role[f] >= 0 ? 'ctl' : 'yong'; }
    if (how === 'yong') f = a.yong;
    var e = (el(c.dayGan) + f) % 5;
    var ro = function (w) { var k = (w.charCodeAt(w.length - 1) - 0xac00) % 28; return k === 0 || k === 8 ? '로' : '으로'; };
    var lead = how === 'flow' ? GROUP[g] + '(' + G_EASY[g] + ')의 부담은 ' + GROUP[f] + '(' + G_EASY[f] + ')' + ro(G_EASY[f]) + ' 흘려보내면(설기) 가벼워집니다.' : how === 'ctl' ? GROUP[g] + '(' + G_EASY[g] + ')의 부담은 ' + GROUP[f] + '(' + G_EASY[f] + ')' + ro(G_EASY[f]) + ' 다스리면(제화) 가라앉습니다.' : '이럴 때는 열쇠 기운인 ' + GROUP[f] + '(' + G_EASY[f] + ')' + pp(G_EASY[f], '을', '를') + ' 채우면 균형이 돌아옵니다.';
    var fk = field ? field.slice(0, 2) : null;
    return { lead: lead, acts: (fk && FA[fk] ? [FA[fk][f]] : []).concat(FLOW_ACT[f].slice(0, 2)), aid: '木火土金水'[e] + ' 기운 보태기: ' + E_ACT[e], g: f };
  }
  /* ---------- 12신살 ---------- */
  var SS = ['겁살', '재살', '천살', '지살', '년살', '월살', '망신살', '장성살', '반안살', '역마살', '육해살', '화개살'];
  var SSH = ['劫煞', '災煞', '天煞', '地煞', '年煞·桃花', '月煞', '亡身煞', '將星煞', '攀鞍煞', '驛馬煞', '六害煞', '華蓋煞'];
  // 12신살: [이 기운이 오면 생기기 쉬운 일, 운용, 대처]
  var SS_EV = [
    ['갑작스러운 변화가 생기거나 돈·기회가 남에게 넘어가기', '위기 상황에서 빠르게 판단해야 하는 역할을 맡아 보세요', '급한 결정, 보증, 큰 투자는 하루 미루고 한 번 더 확인하세요'],
    ['일·계약·규정에 묶이거나 의견 차이가 생기', '목표 하나를 정해 끝까지 파고드세요', '계약서와 규정을 꼼꼼히 읽고, 이견은 말보다 문서로 정리하세요'],
    ['내 노력과 상관없는 변수(제도·윗선의 결정·날씨)로 계획이 바뀌', '명상·기도·공부로 마음의 중심을 잡으세요', '일정에 여유를 두고, 바꿀 수 없는 일은 빨리 받아들이세요'],
    ['이사·이직·출장처럼 자리를 옮길 일이 생기', '새 출발이나 이동 계획을 실행에 옮기세요', '움직이기 전에 순서와 준비물을 먼저 정리하세요'],
    ['사람들의 관심이 몰리고 이성 인연이 생기', '사람을 만나고, 발표·홍보처럼 나를 드러내는 일을 하세요', '관계의 선을 분명히 해서 오해와 소문을 막으세요'],
    ['일이 더디게 풀리고 의욕이 떨어지', '실력과 내실을 다지는 공부에 시간을 쓰세요', '일이 더디면 밀어붙이지 말고 준비와 정리에 시간을 쓰세요'],
    ['숨기고 싶은 일이 드러나거나 말실수로 난처해지', '솔직한 자기 표현으로 신뢰를 쌓으세요', '말과 SNS를 한 번 더 살피고, 사생활은 적당히 아껴 두세요'],
    ['책임자 자리에 서거나 주도권을 쥐게 되', '앞에 나서서 사람을 이끄는 역할을 맡으세요', '혼자 결정하지 말고 주변 의견을 한 번 듣고 정하세요'],
    ['승진하거나 인정받아 안정된 자리를 얻', '승진·협상·계약을 매듭짓는 데 쓰세요', '자리에 안주하지 말고 다음 목표를 미리 정해 두세요'],
    ['바쁘게 돌아다니고 먼 곳과 인연이 생기', '출장·여행·해외 일처럼 움직이는 일에서 기회를 찾으세요', '이동이 잦을수록 교통 안전과 서류를 한 번 더 챙기세요'],
    ['피로가 쌓이고 몸과 마음이 처지', '봉사·돌봄·치유처럼 남을 돕는 일에 쓰세요', '수면과 건강을 먼저 챙기고, 일을 혼자 떠안지 마세요'],
    ['혼자만의 공부·예술·종교에 빠지거나 외로움을 느끼', '연구·창작·자격 공부처럼 깊이 파는 일에 쓰세요', '혼자 있는 시간과 사람 만나는 시간을 균형 있게 나누세요']
  ];
  var SS_TXT = SS_EV.map(function (x) { return [x[0] + '는 기운', x[1], x[2]]; });
  function sinsal(base, z) { return (z - [8, 5, 2, 11][base % 4] + 15) % 12; }
  var GUNG = { 년: '년주(조상·바깥 환경)', 월: '월주(부모·직장·사회)', 일: '일지(배우자·나의 자리)', 시: '시주(자녀·말년·결과)' };
  var DOM = { 년: '집안 어른이나 바깥 인간관계에서', 월: '직장·사회생활이나 부모와의 관계에서', 일: '나 자신과 배우자(연인) 관계에서', 시: '자녀·아랫사람, 그리고 일의 마무리에서' };
  var DOM_S = { 년: '집안·바깥 관계', 월: '직장·사회생활', 일: '나·배우자', 시: '자녀·일의 결과' };
  var PNM = { 년: '년지', 월: '월지', 일: '일지', 시: '시지' };
  function natalSinsal(a, c) {
    var cols = [['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1]; });
    return cols.map(function (x) {
      var z = x[1].z, k = sinsal(c.year.z, z), v = zval(a, x[1]), zk = '자축인묘진사오미신유술해'[z];
      return { pos: x[0], z: z, k: k, txt: '원국 ' + PNM[x[0]] + ' ' + ZHI[z] + ' · ' + SS[k] + '(' + SSH[k] + '): ' + DOM[x[0]] + ' ' + SS_EV[k][0] + '기 쉬운 구조입니다.\n' + ZHI[z] + pp(zk, '은', '는') + ' 태어난 해의 지지 ' + ZHI[c.year.z] + pp('자축인묘진사오미신유술해'[c.year.z], '을', '를') + ' 기준으로 ' + SS[k] + '에 해당하며, ' + (v > 0.1 ? '나에게 도움이 되는 글자라 이 기운이 기회로 작용하는 경우가 많습니다.\n운용: ' + SS_EV[k][1] + '.' : v < -0.1 ? '나와 결이 맞지 않는 글자라 이런 일이 실제로 신경 쓸 일로 이어지기 쉽습니다.\n대처: ' + DOM_S[x[0]] + ' 관련해서는 ' + SS_EV[k][2] + '.' : '좋고 나쁨이 크지 않은 글자라 쓰기 나름입니다.\n운용: ' + SS_EV[k][1] + '.') };
    });
  }
  /* ---------- 공망(空亡)·신살(神煞): 삼명통회·연해자평 원문과 통설. 풀이에만 쓰고 점수에는 넣지 않습니다 ---------- */
  var ZKO = '자축인묘진사오미신유술해';
  var COLS4 = function (c) { return [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1]; }); };
  function kongOf(p) { var s = (p.z - p.g + 12) % 12; return [(s + 10) % 12, (s + 11) % 12]; }
  var KONG_DOM = { 년: '집안과 조상의 덕', 월: '부모·형제와 직장', 일: '배우자 자리', 시: '자녀와 말년의 결실' };
  var KONG_E = ['木空則折(나무는 비면 꺾인다)', '火空則明(불은 비면 오히려 밝다)', '土空則崩(흙은 비면 무너진다)', '金空則響(쇠는 비면 소리가 난다)', '水空則清(물은 비면 맑다)'];
  // 원국의 공망: 일주 순중(자평 통설)과 년주 순중(삼명통회가 전하는 옛 법). 해공은 원국 안의 충·육합.
  function kongNatal(a, c) {
    var dk = kongOf(c.day), yk = kongOf(c.year), cols = COLS4(c), hits = [];
    cols.forEach(function (x) {
      var by = [];
      if (x[0] !== '일' && dk.indexOf(x[1].z) >= 0) by.push('일주');
      if (x[0] !== '년' && yk.indexOf(x[1].z) >= 0) by.push('년주');
      if (!by.length) return;
      var z = x[1].z, hae = [];
      cols.forEach(function (y) { if (y[0] === x[0]) return; if (Math.abs(y[1].z - z) === 6) hae.push(PNM[y[0]] + ' ' + ZHI[y[1].z] + ' 충'); else if ((y[1].z + z) % 12 === 1) hae.push(PNM[y[0]] + ' ' + ZHI[y[1].z] + ' 합'); });
      hits.push({ pos: x[0], p: x[1], z: z, by: by, hae: hae, v: zval(a, x[1]) });
    });
    return { dk: dk, yk: yk, hits: hits };
  }
  // 신살표. src=출처, base=기준
  var TIANDE = [['z', 5], ['g', 6], ['g', 3], ['z', 8], ['g', 8], ['g', 7], ['z', 11], ['g', 0], ['g', 9], ['z', 2], ['g', 2], ['g', 1]];
  var TAIJI = [[0, 6], [0, 6], [3, 9], [3, 9], [4, 10, 1, 7], [4, 10, 1, 7], [2, 11], [2, 11], [8, 5], [8, 5]];
  var HAKDANG = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3], MUNCHANG = [5, 6, 8, 9, 8, 9, 11, 0, 2, 3], GEUMYEO = [4, 5, 7, 8, 7, 8, 10, 11, 1, 2];
  var GOEGANG = ['庚辰', '庚戌', '壬辰', '戊戌'], ILDEOK = ['甲寅', '戊辰', '丙辰', '庚辰', '壬戌'], ILGWI = ['丁酉', '丁亥', '癸巳', '癸卯'], GEUMSIN = ['癸酉', '己巳', '乙丑'], BAEKHO = ['甲辰', '乙未', '丙戌', '丁丑', '戊辰', '壬戌', '癸丑'];
  var SHS = {
    천덕: { h: '天德貴人', e: '하늘이 돕는 덕', src: '삼명통회 「論天月德」(大統曆 天德合)', base: '월지', q: '凡命中帶凶煞，得此二德扶化，凶不為甚', m: '흉한 기운이 들어와도 크게 번지지 않고 풀려 가는 덕이 있습니다', u: '어려운 때일수록 바르게 처신하면 이 덕이 더 크게 작용합니다' },
    월덕: { h: '月德貴人', e: '달이 돕는 덕', src: '삼명통회 「論天月德」', base: '월지 삼합', q: '貴神在位，諸煞伏藏；二德扶持，眾凶解散', m: '위기에서 도움을 받아 큰 탈 없이 넘기는 덕이 있습니다', u: '베풀고 돕는 일을 할수록 돌아오는 복이 큽니다' },
    태극: { h: '太極貴人', e: '처음과 끝을 맺는 별', src: '삼명통회 「論太極貴」', base: '일간', q: '物有所歸曰極，造化始終相保', m: '시작한 일을 끝까지 맺고, 학문·연구·정신적인 일에서 이름을 얻기 쉽습니다(일명 科名星)', u: '한 분야를 오래 파고드는 공부나 연구에 쓰면 좋습니다' },
    학당: { h: '學堂貴人', e: '배움의 별', src: '삼명통회 「論學堂詞館」(子平云)', base: '일간 장생', q: '學堂者，天地陰陽清秀之氣，五行長生之神，乃甲見亥、乙見午等例', m: '배움이 빠르고 총명하며 글과 공부로 인정받기 쉽습니다', u: '자격·학위·글쓰기처럼 배운 것을 증명하는 일에 쓰세요' },
    문창: { h: '文昌貴人', e: '글과 지혜의 별', src: '통설(한국 명리 통용표)', base: '일간', q: '', m: '글솜씨와 이해력이 좋아 문서·학문·기획에서 재능이 드러납니다', u: '말보다 글로 정리해 보여 줄 때 실력이 잘 드러납니다' },
    금여: { h: '金輿', e: '황금 수레', src: '삼명통회 「論金輿」', base: '일간(녹 앞 두 자리)', q: '主人性柔貌愿，舉止溫克… 生日生時遇之為佳', m: '성품이 부드럽고 품위가 있으며, 배우자와 집안의 도움을 받기 쉽습니다', u: '좋은 사람을 곁에 두는 것이 곧 복이니 인연을 소중히 하세요' },
    양인: { h: '羊刃', e: '날 선 칼', src: '삼명통회 「論羊刃」·자평(양간만 취함)', base: '일간', q: '凡人有祿，必賜刃以衛之', m: '결단과 추진력이 강하고 위기에 강하니, 서두르지 않도록 속도만 조절하면 됩니다', u: '그 힘을 규칙과 책임(관살) 안에서 쓰면 큰 권위가 됩니다. 급할수록 한 박자 쉬어 가세요' },
    괴강: { h: '魁罡', e: '우두머리 별', src: '연해자평 「論魁罡」', base: '일주', q: '主人性格聰明，文章振發，臨事有斷… 運行身旺，發福百端；一見財官，禍患立至', m: '총명하고 결단이 빠르며 남을 이끄는 기질이 강합니다', u: '몸과 마음의 힘이 넉넉할 때 크게 펼치고, 재물·관직 욕심이 커지는 때에는 한 걸음 물러서 지키세요' },
    일덕: { h: '日德', e: '일주의 덕', src: '연해자평 「論日德」', base: '일주', q: '大抵日德，主人性格慈善… 忌刑沖破害', m: '마음이 어질고 너그러워 복을 오래 지키는 성품입니다', u: '일지를 충하는 운에는 덕이 흔들리니 그때는 무리하지 마세요' },
    일귀: { h: '日貴', e: '일주에 앉은 귀인', src: '연해자평 「論日貴」', base: '일주', q: '主人純粹，有仁德，有姿色，不傲物… 最怕刑沖破害', m: '맑고 반듯하며 남에게 호감을 사는 기품이 있습니다', u: '일지를 충·형하는 운에는 귀함이 흔들리니 처신을 조심하세요' },
    금신: { h: '金神', e: '쇠의 신', src: '연해자평 「論金神」', base: '시주', q: '金神乃破敗之神，要制伏，入火鄉為勝；如四柱中更帶七殺陽刃，真貴人也', m: '강하고 단단한 기운이라 다스려질 때 큰 힘이 됩니다', u: '火 기운이 들어오는 때에 이 기운이 쓸모 있게 다듬어집니다' },
    백호: { h: '白虎大殺', e: '흰 호랑이', src: '통설(삼명통회·연해자평에는 이 표가 없음)', base: '간지(干支)', q: '', m: '기세와 추진력이 크고, 몸의 안전과 수술·시술 같은 일을 한 번 더 살피라는 신살입니다', u: '운전·운동·시술 같은 일에서 안전을 한 번 더 챙기고, 강한 기세는 일의 추진력으로 돌리세요' }
  };
  function shinsalHits(a, c) {
    var dg = c.dayGan, mz = c.month.z, td = TIANDE[mz], wd = [8, 6, 2, 0][mz % 4], cols = COLS4(c), out = [];
    var add = function (k, list, basisTxt) { if (list.length) out.push({ k: k, pos: list, why: basisTxt }); };
    add('천덕', cols.filter(function (x) { return td[0] === 'g' ? x[1].g === td[1] : x[1].z === td[1]; }).map(function (x) { return PNM[x[0]].replace('지', td[0] === 'g' ? '간' : '지'); }), '월지 ' + ZHI[mz] + '의 천덕은 ' + (td[0] === 'g' ? GAN[td[1]] : ZHI[td[1]]));
    add('월덕', cols.filter(function (x) { return x[1].g === wd; }).map(function (x) { return PNM[x[0]].replace('지', '간'); }), '월지 ' + ZHI[mz] + '의 월덕은 ' + GAN[wd]);
    add('태극', cols.filter(function (x) { return TAIJI[dg].indexOf(x[1].z) >= 0; }).map(function (x) { return PNM[x[0]]; }), '일간 ' + GAN[dg] + '의 태극귀인은 ' + TAIJI[dg].map(function (z) { return ZHI[z]; }).join('·'));
    add('학당', cols.filter(function (x) { return x[1].z === HAKDANG[dg]; }).map(function (x) { return PNM[x[0]]; }), '일간 ' + GAN[dg] + '의 장생지 ' + ZHI[HAKDANG[dg]]);
    add('문창', cols.filter(function (x) { return x[1].z === MUNCHANG[dg]; }).map(function (x) { return PNM[x[0]]; }), '일간 ' + GAN[dg] + '의 문창은 ' + ZHI[MUNCHANG[dg]]);
    add('금여', cols.filter(function (x) { return x[1].z === GEUMYEO[dg]; }).map(function (x) { return PNM[x[0]]; }), '일간 ' + GAN[dg] + '의 녹 앞 두 자리 ' + ZHI[GEUMYEO[dg]]);
    if (YANGIN[dg] != null) add('양인', cols.filter(function (x) { return x[1].z === YANGIN[dg]; }).map(function (x) { return PNM[x[0]]; }), '일간 ' + GAN[dg] + '의 양인은 ' + ZHI[YANGIN[dg]]);
    if (GOEGANG.indexOf(c.day.gz) >= 0) add('괴강', ['일주'], '일주 ' + c.day.gz + '(괴강 네 날: 庚辰·庚戌·壬辰·戊戌)');
    if (ILDEOK.indexOf(c.day.gz) >= 0) add('일덕', ['일주'], '일주 ' + c.day.gz + '(일덕 다섯 날: 甲寅·戊辰·丙辰·庚辰·壬戌)');
    if (ILGWI.indexOf(c.day.gz) >= 0) add('일귀', ['일주'], '일주 ' + c.day.gz + '(일귀 네 날: 丁酉·丁亥·癸巳·癸卯)');
    if (c.time && GEUMSIN.indexOf(c.time.gz) >= 0) add('금신', ['시주'], '시주 ' + c.time.gz + '(금신 세 시: 癸酉·己巳·乙丑)');
    add('백호', cols.filter(function (x) { return BAEKHO.indexOf(x[1].gz) >= 0; }).map(function (x) { return x[0] + '주'; }), '백호 일곱 간지: ' + BAEKHO.join('·'));
    return out;
  }
  function shinsalNatal(a, c) {
    var K = kongNatal(a, c), L = [], dz = c.day.z, cols = COLS4(c);
    var dayHit = cols.some(function (y) { return y[0] !== '일' && (Math.abs(y[1].z - dz) === 6 || XING.some(function (q) { return q[0] === y[1].z && q[1] === dz; })); });
    var KJ = function (k) { return k.map(function (z) { return ZHI[z]; }).join(''); };
    L.push('공망(空亡·비어 있는 자리): ' + (K.dk[0] === K.yk[0] ? '일주 ' + c.day.gz + '·년주 ' + c.year.gz + ' 모두 ' + KJ(K.dk) : '일주 ' + c.day.gz + ' 기준 ' + KJ(K.dk) + ', 년주 ' + c.year.gz + ' 기준 ' + KJ(K.yk)) + pp(ZKO[K.yk[1]], '이', '가') + ' 비어 있는 자리입니다. ' + (K.hits.length ? '원국에서는 ' + K.hits.map(function (h) { return PNM[h.pos] + ' ' + ZHI[h.z]; }).join('·') + pp(ZKO[K.hits[K.hits.length - 1].z], '이', '가') + ' 여기에 걸립니다.' : '원국에 이 글자가 없어 공망에 걸린 자리는 없습니다.') + '\n삼명통회 「論空亡」: 「甲子旬遁至酉而十干足，所以無戌亥」. 열 천간이 열두 지지를 다 채우지 못해 남는 두 지지를 공망이라 합니다. 일주 기준은 자평의 통설, 년주 기준은 삼명통회가 전하는 옛 법이라 둘 다 봅니다.');
    K.hits.forEach(function (h) {
      var ze = ZHI_E[h.z], hz = h.hae.length, good = h.v > 0.1, bad = h.v < -0.1;
      L.push('공망 · ' + PNM[h.pos] + ' ' + ZHI[h.z] + '(' + h.p.tz + '): ' + (hz ? '공망에 걸렸지만 원국 안의 ' + h.hae.join('·') + '으로 풀려(解空) 비어 있는 느낌이 크지 않습니다.' : good ? KONG_DOM[h.pos] + '에서 바라는 만큼 채워지지 않는 아쉬움이 있기 쉽습니다.' : bad ? '꺼리는 글자가 비어 있어, ' + KONG_DOM[h.pos] + '에서 올 부담이 오히려 줄어듭니다.' : KONG_DOM[h.pos] + '의 일이 마음먹은 것보다 가볍게 지나가기 쉽습니다.') + '\n' + h.by.join('·') + ' 기준 공망입니다. ' + ZHI[h.z] + pp(ZKO[h.z], '은', '는') + ' 나에게 ' + h.p.tz + '이고 ' + (good ? '반가운 글자' : bad ? '꺼리는 글자' : '희기가 크지 않은 글자') + '입니다. 삼명통회는 「柱有惡神惡煞，全要空亡解之；祿馬財官福聚之氣，全怕空亡散之」라 하여 좋은 글자의 공망은 아쉽고 꺼리는 글자의 공망은 오히려 낫다고 봅니다. 오행으로 보면 이 글자는 삼명통회의 「金空則響，火空則明，水空則清，木空則折，土空則崩」 가운데 ' + KONG_E[ze] + '에 해당합니다.' + (h.pos === '일' ? ' 연해자평은 「日坐空亡，難為妻妾」이라 배우자 자리의 공망을 따로 짚습니다.' : h.pos === '시' ? ' 연해자평은 「時日空亡，難為妻子」라 자녀 자리의 공망을 따로 짚습니다.' : '') + (hz ? ' 「有空亡卻喜見合，合則不能空矣」, 「空亡遇沖必發」.' : '') + '\n' + (good && !hz ? '보완: 이 글자(' + ZHI[h.z] + ')나 이를 충·합하는 글자(' + ZHI[(h.z + 6) % 12] + '·' + ZHI[(13 - h.z) % 12] + ')가 운에서 올 때 비었던 자리가 채워지니, 그때 ' + KONG_DOM[h.pos] + '의 일을 매듭지으세요.' : bad && !hz ? '대처: 이 글자를 채우거나 깨우는 운(' + ZHI[h.z] + '·' + ZHI[(h.z + 6) % 12] + '·' + ZHI[(13 - h.z) % 12] + ')에는 잠잠하던 부담이 다시 움직일 수 있으니 미리 살피세요.' : '운용: 공망은 비어 있어 욕심보다 정신적인 일·연구·봉사에서 오히려 힘을 쓰기 쉬운 자리입니다.'));
    });
    var H = shinsalHits(a, c);
    L.push('신살(神煞) 일람: ' + (H.length ? H.map(function (x) { return x.k + '(' + x.pos.join('·') + ')'; }).join(', ') + pp(H[H.length - 1].k, '이', '가') + ' 있습니다.' : '아래 표의 신살 가운데 원국에 든 것은 없습니다.') + '\n신살은 사주의 큰 틀(조후·격국·강약)을 바꾸지 않고, 그 위에 얹히는 성향과 사건의 색깔로만 봅니다. 그래서 점수에는 넣지 않고 풀이에만 씁니다. 천을귀인과 12신살은 위 2절에 있습니다.');
    H.forEach(function (x) {
      var S = SHS[x.k], weak = (x.k === '일덕' || x.k === '일귀' || x.k === '괴강') && dayHit;
      var extra = x.k === '괴강' ? (a.str.lv >= 3 ? ' 일간의 힘이 넉넉해 괴강의 힘을 감당하는 편입니다.' : a.str.lv <= 1 ? ' 다만 일간의 힘이 약해 괴강의 센 기세가 부담으로 오기 쉬우니, 몸과 마음을 먼저 챙기세요.' : '') : x.k === '양인' ? (a.gs[3] / a.total >= 0.1 ? ' 원국에 관살이 있어 그 힘이 다스려집니다(羊刃駕殺).' : ' 원국에 관살이 약해 그 힘을 다스릴 틀을 스스로 세워야 합니다.') : x.k === '학당' && K.hits.some(function (h) { return HAKDANG[c.dayGan] === h.z; }) ? ' 다만 학당이 공망에 걸려(「學堂切不要犯空亡及沖破」) 배움이 결실로 이어지기까지 시간이 걸립니다.' : '';
      L.push(x.k + '(' + S.h + '·' + S.e + '): ' + x.pos.join('·') + '에 있어 ' + S.m + '.' + extra + (weak ? ' 원국에 일지를 충·형하는 글자가 있어 그 힘이 조금 줄어듭니다.' : '') + '\n' + x.why + '. 출처: ' + S.src + (S.q ? ' 「' + S.q + '」' : '') + '.\n운용: ' + S.u + '.');
    });
    return L;
  }
  // 운(대운·세운·월운·일진)에서 만나는 공망·신살
  function shinsalUn(a, c, p) {
    if (!p || p.z == null) return { n: [], t: [] };
    var dg = c.dayGan, K = kongNatal(a, c), n = [], t = [], zk = ZKO[p.z];
    var KU = kongU(a, p);
    if (KU.st === '진공') { n.push('공망'); t.push('지지 ' + ZHI[p.z] + pp(zk, '은', '는') + ' 일주 공망(' + K.dk.map(function (z) { return ZHI[z]; }).join('') + ')에 들고 원국에 이를 풀어 줄 충·합·형도 없어(眞空亡), 이 지지의 작용은 좋든 나쁘든 절반으로 봅니다. 큰 결정보다 준비와 점검에 쓰면 좋습니다.'); }
    else if (KU.st === '해공') { n.push('해공'); t.push('지지 ' + ZHI[p.z] + pp(zk, '은', '는') + ' 일주 공망(' + K.dk.map(function (z) { return ZHI[z]; }).join('') + ')에 들지만 원국 ' + KU.why.join('·') + pp(KU.why[KU.why.length - 1], '으로', '로') + ' ' + (KU.st === '전실' ? '채워져(填實)' : '풀려(解空)') + ' 제 힘을 그대로 씁니다.'); }
    K.hits.forEach(function (h) {
      if (h.z === p.z) { n.push('전실'); t.push('원국 ' + PNM[h.pos] + ' ' + ZHI[h.z] + '의 공망을 같은 글자가 와서 채웁니다(填實). 비어 있던 ' + KONG_DOM[h.pos] + '의 일이 실제로 움직입니다' + (h.v > 0.1 ? '. 반가운 글자라 기다리던 일이 이루어지기 쉽습니다.' : h.v < -0.1 ? '. 꺼리는 글자라 잠잠하던 부담이 드러날 수 있으니 살피세요.' : '.')); }
      else if (Math.abs(h.z - p.z) === 6 || (h.z + p.z) % 12 === 1) { n.push('해공'); t.push('원국 ' + PNM[h.pos] + ' ' + ZHI[h.z] + '의 공망을 ' + (Math.abs(h.z - p.z) === 6 ? '충으로 깨워' : '합으로 묶어') + ' 풉니다(解空). ' + KONG_DOM[h.pos] + '의 일이 살아납니다' + (h.v > 0.1 ? '.' : h.v < -0.1 ? '. 꺼리는 글자가 깨어나니 그 자리를 살피세요.' : '.')); }
    });
    var mz = c.month.z, td = TIANDE[mz], wd = [8, 6, 2, 0][mz % 4];
    if ((td[0] === 'g' && p.g === td[1]) || (td[0] === 'z' && p.z === td[1])) { n.push('천덕'); t.push('천덕귀인(' + (td[0] === 'g' ? GAN[td[1]] : ZHI[td[1]]) + ')이 들어와 어려운 일이 풀려 가기 쉽습니다.'); }
    if (p.g === wd) { n.push('월덕'); t.push('월덕귀인(' + GAN[wd] + ')이 들어와 위기에서 도움을 받기 쉽습니다.'); }
    if (TAIJI[dg].indexOf(p.z) >= 0) { n.push('태극'); t.push('태극귀인(' + ZHI[p.z] + ')이 들어와 시작한 일을 매듭짓고 공부·연구에서 이름을 얻기 쉽습니다.'); }
    if (HAKDANG[dg] === p.z) { n.push('학당'); t.push('학당귀인(' + ZHI[p.z] + ')이 들어와 배움과 시험에 힘이 붙습니다.'); }
    if (MUNCHANG[dg] === p.z) { n.push('문창'); t.push('문창귀인(' + ZHI[p.z] + ', 통설)이 들어와 글과 문서 일이 잘 풀립니다.'); }
    if (GEUMYEO[dg] === p.z) { n.push('금여'); t.push('금여(' + ZHI[p.z] + ')가 들어와 좋은 사람과 인연이 닿고 생활이 넉넉해지기 쉽습니다.'); }
    if (YANGIN[dg] === p.z) { n.push('양인'); t.push('양인(' + ZHI[p.z] + ')이 들어와 기세가 강해지니, 결단은 빠르게 하되 말과 몸가짐을 한 번 더 살피세요.'); }
    if (GOEGANG.indexOf(p.gz) >= 0) { n.push('괴강'); t.push(p.gz + pp(ZKO[p.z], '은', '는') + ' 괴강이라 기세가 강해집니다. 힘이 넉넉하면 크게 펼치고, 재물·자리 욕심은 한 번 더 살피세요.'); }
    if (BAEKHO.indexOf(p.gz) >= 0) { n.push('백호'); t.push(p.gz + pp(ZKO[p.z], '은', '는') + ' 백호(통설)라 몸을 쓰는 일과 운전·시술에서 안전을 한 번 더 챙기세요.'); }
    return { n: n.filter(function (x, i) { return n.indexOf(x) === i; }), t: t };
  }
  /* ---------- 적천수(滴天髓)로 본 짜임: 풀이에만 쓰고 점수에는 넣지 않습니다 ---------- */
  var EHJ = '木火土金水';
  function jcsStruct(a, c) {
    var dg = c.dayGan, dE = el(dg), T = a.total, pct = a.es.map(function (v) { return v / T; }), L = [];
    var R = function (e) { return a.role[grp(dg, e)]; }, NM = function (e) { return EHJ[e] + '(' + E_KO[e] + '·' + G_TH[grp(dg, e)].slice(0, 2) + ')'; };
    var cols = COLS4(c), stems = cols.filter(function (x) { return x[0] !== '일'; });
    var where = function (e) { return cols.filter(function (x) { return (x[0] !== '일' && el(x[1].g) === e) || ZHI_E[x[1].z] === e; }).map(function (x) { return x[0]; }).filter(function (v, i, s) { return s.indexOf(v) === i; }); };
    // 1. 원류(源流): 가장 왕한 기운에서 상생으로 어디까지 흘러 어디서 머무는가. 있다고 보는 기준 5%는 정한 값
    var src = pct.indexOf(Math.max.apply(null, pct)), path = [src], e = src;
    while (path.length < 5 && pct[(e + 1) % 5] >= 0.05) { e = (e + 1) % 5; path.push(e); }
    var stop = path[path.length - 1], full = path.length === 5, blk = (stop + 1) % 5, wz = where(stop);
    var late = wz.some(function (p) { return p === '일' || p === '시'; }), early = wz.some(function (p) { return p === '년' || p === '월'; });
    L.push('원류(源流·기운이 흘러가는 길): ' + (full ? '가장 큰 기운에서 시작해 다섯 기운을 끊김 없이 돌아 흐릅니다.' : R(stop) > 0 ? '기운이 흘러가 반가운 곳에 머무르는(好歸路) 사주입니다.' : R(stop) < 0 ? '기운이 흘러가다 꺼리는 곳에서 머무르는 사주라, 흐름을 반가운 쪽으로 돌려 주는 운이 중요합니다.' : '기운이 흘러가 무난한 곳에 머무릅니다.') + '\n원류의 머리(源頭)는 가장 왕한 ' + NM(src) + '이고, 상생으로 ' + path.map(function (x) { return EHJ[x]; }).join('→') + (full ? '까지 한 바퀴 이어집니다.' : '에서 멈춥니다. 다음 고리인 ' + NM(blk) + pp(E_KO[blk], '이', '가') + ' 원국에 거의 없어(5% 미만) 흐름이 여기서 막힙니다.') + (full ? '' : ' 머무는 곳 ' + EHJ[stop] + pp(E_KO[stop], '은', '는') + ' ' + (wz.length ? wz.join('·') + '주에 있어 ' + (late && !early ? '스스로 일군 자리와 자녀 쪽(일·시)에서' : early && !late ? '집안과 부모 쪽(년·월)에서' : '삶 전반에서') + ' 그 결실이 드러나기 쉽습니다.' : '지장간 속에만 있습니다.')) + '\n적천수 「源流」: 「何處起根源？流到何方住？機括此中求，知來亦知去。」 원주: 「只論取最多最旺，而可以為滿局之祖宗者，為源頭也」. 임철초: 「總要流通生化，收局得美為佳」.\n' + (full ? '운용: 흐름이 막힘없으니 한쪽이 지나치게 커지는 운만 살피면 됩니다.' : R(blk) > 0 ? '보완: 막힌 고리인 ' + EHJ[blk] + pp(E_KO[blk], '이', '가') + ' 반가운 기운이라, 이 기운이 운에서 올 때 흐름이 뚫려 크게 움직입니다.' : R(blk) < 0 ? '대처: 막힌 고리인 ' + EHJ[blk] + pp(E_KO[blk], '은', '는') + ' 꺼리는 기운이라, 흐름이 지금 자리에 머무는 편이 오히려 낫습니다. 이 기운이 크게 올 때는 무리하지 마세요.' : '운용: 막힌 고리인 ' + EHJ[blk] + pp(E_KO[blk], '이', '가') + ' 운에서 오면 흐름이 한 단계 더 이어집니다.'));
    // 2. 통관(通關): 맞서는 두 큰 세력 사이에 다리가 있는가. 큰 세력 25% 이상, 다리 5% 이상은 정한 값
    var pairs = [];
    for (var i = 0; i < 5; i++) { var j = (i + 2) % 5; if (pct[i] >= 0.25 && pct[j] >= 0.25) pairs.push([i, j, (i + 1) % 5]); }
    if (pairs.length) pairs.forEach(function (q) {
      var ok = pct[q[2]] >= 0.05;
      L.push('통관(通關·맞선 두 세력의 다리): ' + EHJ[q[0]] + pp(E_KO[q[0]], '과', '와') + ' ' + EHJ[q[1]] + pp(E_KO[q[1]], '이', '가') + ' 둘 다 커서 서로 맞서는 사주입니다. ' + (ok ? '다행히 둘을 이어 주는 ' + EHJ[q[2]] + pp(E_KO[q[2]], '이', '가') + ' 있어 다툼이 흐름으로 바뀝니다.' : '둘을 이어 줄 ' + EHJ[q[2]] + pp(E_KO[q[2]], '이', '가') + ' 원국에 거의 없어 그 사이가 막혀 있습니다.') + '\n' + NM(q[0]) + ' ' + Math.round(pct[q[0]] * 100) + '%가 ' + NM(q[1]) + ' ' + Math.round(pct[q[1]] * 100) + '%를 극하는 자리이고, 다리 ' + NM(q[2]) + pp(E_KO[q[2]], '은', '는') + ' ' + Math.round(pct[q[2]] * 100) + '%입니다. 적천수 「通關」 원주: 「木土而要火，火金而要土，土水而要金」. 임철초: 「倘原局無印，必須歲運逢印，向而通之」.\n' + (ok ? '운용: ' + EHJ[q[2]] + ' 기운이 더해지는 운에 두 세력이 함께 쓰여 일이 크게 풀립니다.' : '보완: ' + EHJ[q[2]] + ' 기운이 운에서 올 때 막힌 관이 열려(此關若通) 오래 엇갈리던 일이 풀립니다. 평소에는 두 영역(' + G_EASY[grp(dg, q[0])] + '·' + G_EASY[grp(dg, q[1])] + ') 사이에서 한쪽을 무리하게 밀지 마세요.'));
    });
    else L.push('통관(通關·맞선 두 세력의 다리): 서로 맞서는 두 큰 세력(각 25% 이상)이 없어 따로 다리가 필요한 짜임은 아닙니다.\n적천수 「通關」: 「關內有織女，關外有牛郎，此關若通也，相邀入洞戶」.');
    // 3. 진신·가신(眞神·假神): 용신이 월령을 얻고 천간에 드러났는가, 꺼리는 글자가 곁에서 어지럽히는가
    var yS = a.yStem, yE = el(yS), mE = ZHI_E[c.month.z], sE = a.sary ? el(GAN.indexOf(a.sary.stem)) : mE;
    var deuk = mE === yE || sE === yE, hidM = HIDE[c.month.z].split('').some(function (ch) { return el(GAN.indexOf(ch)) === yE; });
    var yCols = stems.filter(function (x) { return el(x[1].g) === yE; }), tou = yCols.length > 0;
    var gE = a.gi >= 0 ? (dE + a.gi) % 5 : -1, badE = [gE].concat(a.bing.map(function (g) { return (dE + g) % 5; })).filter(function (v, i, s) { return v >= 0 && v !== yE && s.indexOf(v) === i; });
    var ord = { 년: 0, 월: 1, 일: 2, 시: 3 }, gCols = stems.filter(function (x) { return badE.indexOf(el(x[1].g)) >= 0; });
    var touch = [];
    yCols.forEach(function (y) { gCols.forEach(function (g) { if (Math.abs(ord[y[0]] - ord[g[0]]) === 1 && (el(g[1].g) + 2) % 5 === yE) touch.push(g[0] + '간 ' + GAN[g[1].g] + pp(GK[g[1].g], '이', '가') + ' ' + y[0] + '간 ' + GAN[y[1].g] + pp(GK[y[1].g], '을', '를') + ' 바로 곁에서 극'); else if (Math.abs(ord[y[0]] - ord[g[0]]) === 1 && Math.abs(y[1].g - g[1].g) === 6) touch.push(g[0] + '간 ' + GAN[g[1].g] + pp(GK[g[1].g], '이', '가') + ' ' + y[0] + '간 ' + GAN[y[1].g] + pp(GK[y[1].g], '을', '를') + ' 바로 곁에서 충'); }); });
    var nearMe = gCols.filter(function (g) { return g[0] === '월' || g[0] === '시'; });
    L.push('진신·가신(眞神·假神·용신이 제때 제자리에 섰는가): ' + (deuk && tou ? '용신이 태어난 달의 힘을 얻고 천간에도 드러나 「聚得真」, 곧 참된 용신을 얻은 사주입니다.' : tou ? '용신이 천간에 드러났지만 태어난 달의 힘은 받지 못해, 운에서 힘을 보태 줄 때 제대로 쓰입니다.' : deuk ? '용신이 태어난 달의 힘은 얻었지만 천간에 드러나지 않아, 운에서 드러날 때 크게 쓰입니다.' : hidM ? '용신이 월지 속에 숨어 있어 「暗處尋真」, 드러나는 운을 기다리는 사주입니다.' : '용신이 월령에도 천간에도 없어, 운에서 와야 비로소 쓰이는 사주입니다.') + (touch.length ? ' 다만 꺼리는 글자가 용신 바로 곁에 붙어 있어 맑음이 흐려지기 쉽습니다(假神亂真).' : gCols.length ? ' 꺼리는 글자가 있지만 용신과 떨어져 있어 크게 어지럽히지 않습니다.' : ' 꺼리는 글자가 천간에 드러나지 않아 맑습니다.') + '\n용신 ' + GAN[yS] + '(' + EHJ[yE] + '): 월령 ' + ZHI[c.month.z] + '(본기 ' + EHJ[mE] + (a.sary ? ', 사령 ' + a.sary.stem : '') + ') ' + (deuk ? '○' : '×') + ' · 천간 투출 ' + (tou ? yCols.map(function (x) { return x[0] + '간 ' + GAN[x[1].g]; }).join('·') : '없음') + (touch.length ? ' · ' + touch.join(', ') : '') + (gCols.length && !touch.length ? ' · 꺼리는 글자 ' + gCols.map(function (x) { return x[0] + '간 ' + GAN[x[1].g]; }).join('·') : '') + '. 적천수 「真神」: 「令上尋其聚得真，假神休要亂真神」. 임철초: 「日主所用之神，在提綱司令，又透出天干，謂聚得真… 縱有假神，安頓得好，不與真神緊貼… 亦無害也」.\n' + (touch.length ? '대처: 곁에 붙은 꺼리는 글자를 누르거나 묶어 주는 운이 오면 용신이 맑아집니다. 그 전에는 용신의 일을 한꺼번에 크게 걸지 마세요.' : '운용: ' + (tou ? '드러난 용신이 곧 이 사주의 쓰임이니, 그 기운의 일(' + G_EASY[grp(dg, yE)] + ')을 꾸준히 키우세요.' : '용신 ' + EHJ[yE] + '이 천간으로 오는 운을 기회로 삼으세요.')));
    // 4. 유정·유력(有情·有力): 용신이 뿌리와 도움을 갖추고 일간 곁에 있는가
    var rootY = cols.some(function (x) { return HIDE[x[1].z].split('').some(function (ch) { return el(GAN.indexOf(ch)) === yE; }); });
    var heE = (yE + 4) % 5, help = pct[heE] >= 0.05;
    var ryoku = rootY && (help || pct[yE] >= 0.15), jeong = yCols.some(function (x) { return x[0] === '월' || x[0] === '시'; }) || ZHI_E[c.day.z] === yE;
    L.push('유정·유력(有情·有力·용신의 힘과 거리): ' + (ryoku && jeong ? '용신이 힘도 있고 나와 가까이 붙어 있어, 타고난 쓰임을 바로 꺼내 쓸 수 있는 사주입니다.' : ryoku ? '용신은 힘이 있지만 나와 조금 떨어져 있어, 쓰려면 의식해서 가까이 두어야 합니다.' : jeong ? '용신이 나와 가까이 있지만 뿌리나 도움이 약해, 운에서 힘을 받을 때 제대로 쓰입니다.' : '용신이 힘도 약하고 멀리 있어 「清枯」에 가까우니, 운에서 용신이 올 때를 잘 잡아야 합니다.') + (nearMe.length ? ' 꺼리는 글자가 일간 바로 곁(' + nearMe.map(function (x) { return x[0] + '간 ' + GAN[x[1].g]; }).join('·') + ')에 있어 그 영향을 먼저 받기 쉽습니다.' : '') + '\n뿌리(지지 속 ' + EHJ[yE] + ') ' + (rootY ? '○' : '×') + ' · 생해 주는 ' + EHJ[heE] + ' ' + Math.round(pct[heE] * 100) + '% · 일간 곁(월간·시간·일지) ' + (jeong ? '○' : '×') + '. 적천수 「清氣」 임철초: 「喜神宜得地逢生，與日主緊貼者佳；忌神宜失勢臨絕，與日主遠隔者美」, 「濁氣」: 「清枯者，不特日主無根之謂也，即日主有氣，而用神無氣者，亦是也」.\n' + (ryoku && jeong ? '운용: 용신의 일을 생활의 중심에 두면 힘이 오래 갑니다.' : '보완: ' + (!rootY ? '용신의 뿌리가 되는 지지(' + ZHI.split('').filter(function (z, k) { return HIDE[k].split('').some(function (ch) { return el(GAN.indexOf(ch)) === yE; }); }).join('·') + ')가 오는 운에 힘이 붙습니다. ' : '') + (!jeong ? '용신 ' + EHJ[yE] + '의 일(' + G_EASY[grp(dg, yE)] + ')을 가까이 두는 생활 습관이 도움이 됩니다.' : '용신을 생해 주는 ' + EHJ[heE] + ' 기운의 일을 함께 키우세요.')));
    return L;
  }
  var NJ = [
    ['형제·동료·경쟁', '동업자나 친구와의 일, 지출과 경쟁'],
    ['표현·활동·' + '자녀', '말과 기획, 새로 만들어 내는 일'],
    ['재물·거래', '돈과 거래, 실속을 따지는 일'],
    ['직장·명예·관청', '조직과 규칙, 평판이 걸린 일'],
    ['문서·학업·계약', '서류·계약·공부, 윗사람의 도움']
  ];
  var XING = [[2, 5], [5, 8], [8, 2], [1, 10], [10, 7], [7, 1], [0, 3], [3, 0]];
  function naejeong(a, c, il, o) {
    var g1 = groupOf(il.tg), g2 = groupOf(il.tz), out = [];
    var who = function (g) { return g === 2 ? (c.gender ? '·아내와 부친' : '·부친') : g === 3 ? (c.gender ? '·자녀' : '·남편') : g === 4 ? '·모친' : g === 1 ? (c.gender ? '' : '·자녀') : ''; };
    out.push('오늘의 주제(일진내정): ' + NJ[g1][0] + who(g1) + (g2 !== g1 ? ', ' + NJ[g2][0] + who(g2) : '') + '에 관한 일이 드러나는 날입니다.\n일진 ' + il.gz + pp(il.ko, '은', '는') + ' 일간 ' + GAN[c.dayGan] + '에게 천간 ' + il.tg + '(' + TGH[il.tg] + '), 지지 ' + il.tz + '(' + TGH[il.tz] + ')입니다. ' + (g1 === g2 ? '천간과 지지가 같은 십성이라 ' + NJ[g1][1] + pp(NJ[g1][1], '이', '가') + ' 겉과 속 모두에서 뚜렷하게 움직입니다.' : '겉으로는 ' + NJ[g1][1] + ', 속으로는 ' + NJ[g2][1] + pp(NJ[g2][1], '이', '가') + ' 움직입니다.'));
    var cols = [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1]; });
    cols.forEach(function (x) {
      var z = x[1].z, w = null;
      var D = DOM[x[0]];
      if (z === il.z) w = ['복음(伏吟)', D + ' 예전에 있었던 일이 되풀이되거나 다시 불거지기 쉽습니다.\n대처: 지난번과 같은 실수를 하지 않도록 그때 기록을 한 번 살펴보세요.'];
      else if (Math.abs(z - il.z) === 6) w = ['충(沖)', D + ' 변화가 생기거나 일정·계획을 바꿀 일이 생기기 쉽습니다.\n대처: 중요한 약속은 한 번 더 확인하고, 말은 부드럽게 하세요.'];
      else if ((z + il.z) % 12 === 1) w = ['육합(六合)' + hapR(yukE(z, il.z), c.dayGan), D + ' 사람과 손잡고 협력할 일이 생깁니다.\n운용: 먼저 연락하고 함께할 일을 제안해 보세요.'];
      else if (XING.some(function (p) { return p[0] === il.z && p[1] === z; })) w = ['형(刑)', D + ' 의견이 엇갈려 조율할 일이 생기기 쉽습니다.\n대처: 결론을 서두르지 말고 상대 입장을 한 번 듣고 정하세요.'];
      else if ((z + il.z) % 12 === 7) w = ['해(害)', D + ' 작은 서운함이나 오해가 생기기 쉽습니다.\n대처: 섭섭한 일은 쌓아 두지 말고 가볍게 먼저 말하세요.'];
      else if (isPa(z, il.z)) w = ['파(破)', D + ' 약속이나 계획이 바뀌기 쉽습니다.\n대처: 일정과 약속을 한 번 더 확인해 두세요.'];
      if (w) out.push('원국 ' + PNM[x[0]] + ' ' + ZHI[z] + ' ↔ 오늘 ' + ZHI[il.z] + ' · ' + w[0] + ': ' + w[1]);
    });
    if (GUIN[c.dayGan].indexOf(il.z) >= 0) out.push('천을귀인(天乙貴人): 오늘 지지 ' + ZHI[il.z] + pp('자축인묘진사오미신유술해'[il.z], '은', '는') + ' 일간의 귀인입니다. 도움을 청하거나 윗사람을 만나기 좋은 날입니다.');
    var shU = shinsalUn(a, c, il); if (shU.t.length) out.push('오늘의 신살·공망 · ' + shU.n.join('·') + ': ' + shU.t[0] + (shU.t.length > 1 ? '\n' + shU.t.slice(1).join(' ') : '') + '\n출처는 원국 분석의 「공망과 신살」 항목에 밝혀 두었습니다. 점수에는 넣지 않습니다.');
    [['대운', o.dae], ['세운', o.se]].forEach(function (x) {
      var q = x[1]; if (!q) return;
      var g = groupOf(q.tg), gg = a.gy.good.indexOf(q.tg) >= 0, gb = a.gy.bad.indexOf(q.tg) >= 0;
      if (gg || gb) out.push('격국과 운: ' + x[0] + ' 천간 ' + q.gz[0] + '(' + q.tg + ')' + pp(q.tg, '은', '는') + ' ' + a.gyeok + (gg ? '의 상신(相神)을 이루는 운이라 격이 제 기능을 합니다. 오늘의 일도 ' + G_TH[g].slice(0, 2) + '의 방식으로 풀면 힘을 받습니다.' : '을 흔드는 운이라 격의 짜임이 느슨해집니다. 오늘은 ' + G_TH[g].slice(0, 2) + '의 일을 과하게 벌이지 마세요.'));
    });
    var k = sinsal(c.year.z, il.z);
    out.push('오늘의 12신살 · ' + SS[k] + '(' + SSH[k] + '): 오늘은 ' + SS_EV[k][0] + '기 쉬운 날입니다.\n오늘 일진의 지지 ' + ZHI[il.z] + pp('자축인묘진사오미신유술해'[il.z], '은', '는') + ' 태어난 해의 지지 ' + ZHI[c.year.z] + pp('자축인묘진사오미신유술해'[c.year.z], '을', '를') + ' 기준으로 ' + SS[k] + '에 해당합니다.\n' + (pval(a, il) > 0.1 ? '운용: ' + SS_EV[k][1] : '대처: ' + SS_EV[k][2]) + '.');
    return out;
  }
  /* ---------- 원국 풀이 (5개 항목) ---------- */
  var DM = [
    ['곧게 뻗어 오르는 큰 나무', '곧고 정직하며 앞장서서 길을 여는 힘이 있습니다. 한번 정한 목표는 끝까지 밀고 나가는 추진력과 리더십이 장점입니다.', '나무가 쉽게 휘지 않듯 고집이 세고 융통성이 부족해 보일 수 있습니다.'],
    ['바람에 휘어도 꺾이지 않는 화초와 덩굴', '부드럽고 친화력이 좋아 어디서든 뿌리를 내립니다. 적응력과 생활력이 강하고 사람 사이를 잘 엮어 줍니다.', '남의 눈치를 많이 보거나 속으로 끙끙 앓기 쉽습니다.'],
    ['온 세상을 비추는 한낮의 태양', '밝고 열정적이며 숨김이 없습니다. 사람들에게 에너지를 나눠 주고 분위기를 이끄는 힘이 있습니다.', '성급하고 기분에 따라 움직이며, 시작에 비해 마무리가 약할 수 있습니다.'],
    ['어둠을 밝히는 촛불과 등불', '섬세하고 따뜻하며 한 곳에 집중하는 힘이 큽니다. 가까운 사람을 끝까지 챙기는 헌신이 있습니다.', '예민해서 걱정과 속앓이가 많을 수 있습니다.'],
    ['묵직하게 버티는 큰 산', '믿음직하고 포용력이 있어 사람들이 기대어 쉬어 갑니다. 중재와 조율에 능합니다.', '변화에 느리고 한번 굳힌 생각을 잘 바꾸지 않습니다.'],
    ['곡식을 길러 내는 논밭의 흙', '꼼꼼하고 실속을 챙기며 사람과 일을 길러 내는 재주가 있습니다. 어머니 같은 보살핌이 있습니다.', '생각이 많고 의심이 깊으며 속마음 표현이 서툴 수 있습니다.'],
    ['단단한 바위와 무쇠', '의리 있고 결단이 빠르며 맺고 끊음이 분명합니다. 어려운 일을 정면으로 돌파하는 힘이 있습니다.', '말과 행동이 직설적이라 거칠게 느껴질 수 있고 타협에 시간이 걸립니다.'],
    ['잘 다듬어진 보석과 날 선 칼', '섬세하고 완벽을 추구하며 미적 감각과 자존심이 높습니다. 정확하고 깔끔한 일 처리가 돋보입니다.', '예민해서 마음에 오래 담아 두기 쉽고 까다롭다는 말을 들을 수 있습니다.'],
    ['큰 강과 바다', '지혜롭고 스케일이 크며 다양한 사람과 생각을 품습니다. 자유롭고 흐름을 읽는 눈이 있습니다.', '변덕스럽거나 한곳에 머물기 어려우며, 속을 잘 드러내지 않습니다.'],
    ['땅을 적시는 비와 이슬', '총명하고 감수성이 풍부하며 조용히 스며들어 주변을 살립니다. 배려심과 직관이 뛰어납니다.', '걱정이 많고 결정을 망설이는 편입니다.']
  ];
  var EM = [
    ['목', '생장(生長)·기획·인(仁)', '일을 벌이기만 하고 고집이 세질 수 있습니다', '새로 시작하는 동력과 계획성이 약해지기 쉽습니다'],
    ['화', '발산(發散)·표현·예(禮)', '성급하고 감정 기복이 커질 수 있습니다', '자신을 드러내고 활기를 내는 힘이 부족해지기 쉽습니다'],
    ['토', '중화(中和)·신용·신(信)', '답답하고 걱정이 많아지며 변화를 꺼릴 수 있습니다', '중심을 잡고 꾸준히 쌓는 기반이 약해지기 쉽습니다'],
    ['금', '숙살(肅殺)·결단·의(義)', '맺고 끊음이 분명해 주변에 차갑게 비칠 수 있습니다', '맺고 끊음과 마무리가 약해지기 쉽습니다'],
    ['수', '수장(收藏)·지혜·지(智)', '생각이 너무 많아 불안하거나 가라앉기 쉽습니다', '유연하게 돌아가는 지혜와 쉬는 힘이 부족해지기 쉽습니다']
  ];
  var GM = [
    ['비겁', '나와 같은 기운(형제·동료)', '자존감과 독립심이 강하고 내 방식대로 하려는 마음이 큽니다'],
    ['식상', '내가 낳는 기운(표현·재능)', '말과 재주로 자신을 표현하고 무언가를 만들어 내는 것을 좋아합니다'],
    ['재성', '내가 다스리는 기운(재물·현실)', '현실 감각이 뛰어나고 결과와 실속을 중시합니다'],
    ['관성', '나를 다스리는 기운(조직·규칙·명예)', '책임감이 강하고 규칙과 체면을 중요하게 여깁니다'],
    ['인성', '나를 돕는 기운(학문·보호)', '배우고 생각하는 것을 좋아하고 윗사람의 도움을 잘 받습니다']
  ];
  var JOB_G = ['독립 자영업, 영업, 스포츠, 팀을 이끄는 현장 리더', '창작, 콘텐츠, 강의와 교육, 요리·기술 같은 손재주 분야', '사업, 금융·투자, 유통과 무역, 회계·재무', '공직, 대기업 관리직, 법·행정, 군경', '연구, 교육, 의료·상담, 자격증 기반 전문직'];
  var JOB_E = ['교육·출판·디자인·의류·목재·복지', '미디어·IT·전기전자·예술·뷰티·광고', '부동산·건설·중개·컨설팅·농업·보험', '금융·법률·기계·금속·의료기기·자동차', '무역·물류·유통·연구·수산·음료·여행'];
  var YONG_ADV = ['배움과 새 시작이 힘이 됩니다. 아침 시간을 쓰고, 초록과 나무가 있는 곳, 계획 세우기가 도움이 됩니다.', '자신을 드러내는 것이 힘이 됩니다. 사람 앞에 서고, 햇볕을 쬐고, 몸을 움직이는 것이 도움이 됩니다.', '신용과 꾸준함이 힘이 됩니다. 한곳에 뿌리를 내리고 약속을 지키며 차곡차곡 쌓는 것이 도움이 됩니다.', '정리와 결단이 힘이 됩니다. 원칙을 세우고 불필요한 것을 덜어 내며 맺고 끊는 것이 도움이 됩니다.', '공부와 휴식이 힘이 됩니다. 유연하게 생각하고 충분히 쉬며 깊이 사색하는 시간이 도움이 됩니다.'];
  var PALACE = {
    비견: '배우자 자리에 나와 같은 기운이 있어 친구 같은 대등한 관계를 원합니다. 다만 서로 주도권을 다투지 않도록 역할을 나누는 것이 좋습니다.',
    겁재: '배우자 자리에 경쟁의 기운이 있어 열정적이지만 주도권이나 돈 관리에서 의견이 갈리기 쉽습니다. 돈 관리는 분명히 해 두세요.',
    식신: '배우자 자리에 식신이 있어 편안하고 다정한 관계를 만듭니다. 서로 챙겨 주며 함께 먹고 즐기는 데서 정이 쌓입니다.',
    상관: '배우자 자리에 상관이 있어 감정 표현이 풍부하고 재미있는 관계지만, 말이 세지면 서운함이 커지기 쉬우니 한 번 숨을 고르고 말하세요.',
    편재: '배우자 자리에 편재가 있어 활동적이고 즐거운 연애를 합니다. 인기가 있지만 마음이 여러 곳으로 흩어지지 않게 해야 합니다.',
    정재: '배우자 자리에 정재가 있어 현실적이고 안정적인 관계를 원합니다. 성실한 상대와 차근차근 살림을 일구는 인연입니다.',
    편관: '배우자 자리에 편관이 있어 강하게 끌리고 긴장감 있는 관계가 많습니다. 상대에게 끌려가지 않도록 나의 기준을 지키세요.',
    정관: '배우자 자리에 정관이 있어 예의와 책임이 있는 관계를 만듭니다. 서로 존중하는 반듯한 인연입니다.',
    편인: '배우자 자리에 편인이 있어 정신적 교감을 중시합니다. 다만 혼자만의 시간이 길어지면 거리감이 생기기 쉽습니다.',
    정인: '배우자 자리에 정인이 있어 서로 보살피는 따뜻한 관계입니다. 한쪽이 지나치게 기대지 않도록 균형을 잡으면 좋습니다.'
  };

  var DM_DO = [
    ['큰 목표를 세우고 사람들을 이끄는 자리에 서 보세요', '결정하기 전에 다른 의견을 한 번 더 들어 보세요'],
    ['사람과 사람을 잇는 조율과 네트워크 역할을 맡아 보세요', '싫은 것은 작게라도 바로 말로 표현해 보세요'],
    ['앞에 나서 분위기를 이끄는 일을 맡아 보세요', '시작한 일은 마감 날짜를 정해 끝까지 가져가세요'],
    ['한 분야를 깊이 파고드는 전문성을 쌓아 보세요', '걱정은 적어 두고 하루 한 번만 꺼내 보세요'],
    ['사람들이 기대는 중재자이자 버팀목 역할을 맡아 보세요', '작은 변화부터 하나씩 시도해 보세요'],
    ['사람과 일을 길러 내는 관리와 교육에서 힘을 써 보세요', '생각을 오래 묵히지 말고 바로 말로 꺼내 보세요'],
    ['어려운 일을 정면으로 풀어내는 해결사 역할을 맡아 보세요', '말하기 전에 부드러운 표현을 한 번 골라 보세요'],
    ['정교함이 필요한 일에서 실력을 보여 주세요', '완벽보다 완성을 목표로 하고, 지적은 일에 대한 말로 받아들이세요'],
    ['큰 그림을 그리고 흐름을 읽는 기획을 맡아 보세요', '한 가지는 끝까지 붙들고 가는 습관을 들이세요'],
    ['섬세한 관찰과 직관을 살리는 일을 해 보세요', '결정에 기한을 정해 두고 망설임을 줄이세요']
  ];
  var EM_FIX = [
    ['벌인 일은 하나씩 마무리하고, 끝낸 일을 목록에서 지우는 습관을 들이세요', '새 계획을 세우고, 아침 산책이나 배움을 시작해 보세요'],
    ['말하기 전에 한 박자 쉬고, 잠과 물을 충분히 챙기세요', '햇볕을 쬐고 몸을 움직이며, 사람을 만나 마음을 표현해 보세요'],
    ['걱정은 적어서 할 수 있는 것만 남기고, 가볍게 움직이며 변화를 시도하세요', '생활 리듬을 일정하게 하고, 약속과 저축처럼 꾸준히 쌓는 습관을 들이세요'],
    ['결론보다 공감을 먼저 말하고, 말투를 한 번 부드럽게 다듬으세요', '기한을 정하고, 버릴 것을 정리하며, 나만의 원칙 하나를 세우세요'],
    ['생각은 글로 꺼내고, 햇볕과 운동으로 몸을 데우세요', '충분히 쉬고 자며, 책을 읽고 생각을 정리하는 시간을 가지세요']
  ];

  // 적천수 천간론(滴天髓 天干論)
  var JCS = [
    ['甲木參天 脫胎要火', '하늘로 치솟는 큰 나무라 화(火)로 기운을 빼내야 쓸모가 생기며, 봄에는 금을, 가을에는 토를 꺼린다'],
    ['乙木雖柔 刲羊解牛', '여리지만 未·丑의 토를 뚫고 뿌리내리며, 丙丁을 품으면 申酉 금 위에서도 버틴다'],
    ['丙火猛烈 欺霜侮雪', '서리와 눈을 업신여기는 맹렬한 불이라 庚金을 단련하지만 辛金을 만나면 합하여 오히려 겁을 낸다'],
    ['丁火柔中 內性昭融', '부드러우나 속이 밝게 통하며, 乙木을 품으면 효(孝)하고 壬水와 합하면 충(忠)하여, 기댈 뿌리가 있으면 가을·겨울도 견딘다'],
    ['戊土固重 旣中且正', '두텁고 무거워 중정(中正)을 지키며, 물이 적시면 만물이 살고 불이 말리면 만물이 병든다'],
    ['己土卑濕 中正蓄藏', '낮고 촉촉하여 바르게 모아 저장하며, 목이 성해도 물이 넘쳐도 두려워하지 않는다'],
    ['庚金帶煞 剛健爲最', '살기(煞氣)를 띤 가장 굳센 쇠라, 물을 얻으면 맑아지고 불을 얻으면 날카로워진다'],
    ['辛金軟弱 溫潤而清', '연하고 따뜻하며 맑은 보석이라, 겹친 흙에 묻히기를 꺼리고 물로 씻기기를 즐기며, 추우면 丁火를 반긴다'],
    ['壬水通河 能洩金氣', '은하로 통하는 큰 물이라 금의 기운을 빼내고, 굳센 가운데 덕이 있어 막힘없이 두루 흐른다'],
    ['癸水至弱 達於天津', '지극히 약하나 하늘 끝까지 닿는 물이라, 辰을 얻으면 변화가 신묘해지고 화토를 근심하지 않는다']
  ];
  // 천을귀인(天乙貴人)
  var GUIN = [[1, 7], [0, 8], [11, 9], [11, 9], [1, 7], [0, 8], [1, 7], [2, 6], [5, 3], [5, 3]];
  var G_TH = ['비겁(比劫)', '식상(食傷)', '재성(財星)', '관성(官星)', '인성(印星)'];
  var G_UN = [
    ['자기 힘이 커지며 동료·형제와 함께 움직이는', '경쟁과 지출이 늘고 재물을 나누게 되는'],
    ['재능과 표현이 터져 나오고 새 일을 만드는', '말이 앞서고 규칙·윗사람과 마찰하는'],
    ['기회와 수입이 늘고 현실 성과가 나는', '욕심이 앞서기 쉽고 문서·학업에 손이 덜 가는'],
    ['직위와 명예가 오르고 책임이 커지는', '책임과 긴장이 커져 법적인 일과 건강을 더 챙겨야 하는'],
    ['도움과 문서운이 들고 배움이 깊어지는', '생각만 많아지고 의존하며 실행이 늦어지는']
  ];
  function roleTag(r) { return r >= 0.6 ? '희용(喜用)' : r > 0 ? '한신 중 길' : r <= -1 ? '기신(忌神)' : r < 0 ? '구신(仇神)' : '한신(閑神)'; }
  function stemsOf(dg, g) { var e = (el(dg) + g) % 5; return GAN[e * 2] + GAN[e * 2 + 1] + '木火土金水'[e]; }
  function careerTxt(a, c) {
    var dE = el(c.dayGan), yE = (dE + a.yong) % 5, hE = (dE + a.hee) % 5;
    var top = [0, 1, 2, 3, 4].sort(function (x, y) { return a.gs[y] - a.gs[x]; })[0];
    var o = [];
    o.push('타고난 적성: ' + a.gyeok + '은 ' + G_TH[groupOf(a.gyeok.replace(/격$/, '')) >= 0 ? groupOf(a.gyeok.replace(/격$/, '')) : (a.gyeok === '칠살격' ? 3 : 0)] + '의 구조로, ' + JOB_G[groupOf(a.gyeok.replace(/격$/, '')) >= 0 ? groupOf(a.gyeok.replace(/격$/, '')) : (a.gyeok === '칠살격' ? 3 : 0)] + ' 계열에 기질이 맞습니다.\n적성(適性)은 격국의 구조와 용신을 함께 봅니다.');
    o.push('운이 붙는 분야: 용신 ' + '木火土金水'[yE] + ', 곧 ' + G_TH[a.yong] + pp(G_TH[a.yong].slice(0, 2), '을', '를') + ' 쓰는 일에서 운이 붙습니다. ' + JOB_G[a.yong] + '.\n업종으로는 ' + JOB_E[yE] + ' 쪽이 이롭고, 희신 ' + '木火土金水'[hE] + '의 ' + JOB_E[hE] + '도 보조가 됩니다.');
    if (a.role[top] < 0) o.push('주의: 원국에서 가장 왕한 ' + G_TH[top] + '은 기신·병에 해당하므로, 이 성향을 주업으로 삼기보다 용신 쪽 분야에 두고 보조로 쓰는 것이 안정적입니다.');
    else if (a.role[top] > 0) o.push('강점: 원국에서 가장 왕한 ' + G_TH[top] + '이 희용에 해당하여, 타고난 성향 그대로 직업화할 때 성과가 큽니다.');
    return o;
  }
  // 격국 해설(자평진전 기준). 모든 명식에 같은 표를 씁니다.
  var GY_DESC = {
    정관격: {
      mean: '정관(正官)은 나를 반듯하게 다스려 주는 기운으로, 규칙·조직·명예·신뢰를 뜻합니다. 남자에게는 자녀, 여자에게는 남편의 자리이기도 합니다.',
      plus: '약속을 지키고 책임을 다하는 성품이라 주변에서 믿고 일을 맡깁니다. 조직 안에서 차근차근 올라가는 힘이 있고, 체면과 예의를 아는 사람으로 인정받습니다.',
      minus: '바르게 하려는 마음이 크다 보니 융통성이 부족해 보이거나, 남의 눈을 의식해 스스로를 묶을 때가 있습니다. 가끔은 틀 밖에서 쉬어 가는 여유가 필요합니다.',
      job: '공직·공기업·대기업 같은 조직, 행정·법무·관리·인사, 교육 행정, 금융처럼 신뢰가 중요한 분야가 잘 맞습니다.'
    },
    칠살격: {
      mean: '칠살(七殺), 곧 편관(偏官)은 나를 세게 몰아붙이는 기운으로, 도전·결단·권위·위기 관리를 뜻합니다. 다스려지면 큰 힘이 되는 기운이라 예부터 "살(殺)을 잘 쓰면 귀하게 된다"고 했습니다.',
      plus: '어려운 상황에서 오히려 강해지고, 결단이 빠르며 책임을 피하지 않습니다. 남들이 꺼리는 일을 맡아 해내는 돌파력이 있어 위기 때 빛납니다.',
      minus: '스스로를 너무 몰아붙여 지치기 쉽고, 긴장과 스트레스가 몸으로 오기 쉽습니다. 성급한 결정이나 강한 말투는 한 번 숨을 고르고 다듬으면 좋습니다.',
      job: '군·경찰·소방·법조, 의료(특히 외과·응급), 감사·보안, 건설·현장 관리, 경영자나 위기 관리 역할처럼 결단과 책임이 큰 분야가 잘 맞습니다.'
    },
    정재격: {
      mean: '정재(正財)는 내가 다스려 얻는 성실한 재물로, 꾸준한 수입·살림·정리·신용을 뜻합니다. 남자에게는 아내의 자리이기도 합니다.',
      plus: '알뜰하고 계획적이며, 한 번 맡은 일은 끝까지 챙기는 성실함이 있습니다. 돈을 모으고 관리하는 감각이 좋아 살림과 재정이 안정됩니다.',
      minus: '안정을 중시하다 보니 새로운 기회 앞에서 망설이거나, 작은 손해에 마음을 많이 쓰기도 합니다. 필요한 곳에는 시원하게 쓰는 것이 오히려 복을 부릅니다.',
      job: '회계·재무·세무, 은행·보험, 유통·무역, 부동산 관리, 사무·관리직처럼 숫자와 꼼꼼함이 필요한 분야가 잘 맞습니다.'
    },
    편재격: {
      mean: '편재(偏財)는 크게 움직이는 재물로, 사업·투자·유통·사람을 넓게 사귀는 활동성을 뜻합니다. 남자에게는 아버지와 이성의 자리이기도 합니다.',
      plus: '시야가 넓고 사람을 잘 사귀며 기회를 알아보는 눈이 있습니다. 통이 크고 시원시원해 주변에 사람이 모이고, 일을 크게 벌여 키우는 힘이 있습니다.',
      minus: '여러 일을 한꺼번에 벌이다 힘이 흩어지거나, 씀씀이가 커지기 쉽습니다. 벌인 일의 범위를 정하고 마무리까지 챙기면 큰 재물로 이어집니다.',
      job: '사업·영업·무역·유통, 투자·금융, 부동산, 마케팅·홍보, 여행·서비스처럼 사람과 돈이 크게 오가는 분야가 잘 맞습니다.'
    },
    정인격: {
      mean: '정인(正印)은 나를 낳고 길러 주는 기운으로, 배움·학문·문서·어머니·보살핌을 뜻합니다.',
      plus: '배우기를 좋아하고 생각이 깊으며 마음이 따뜻합니다. 윗사람과 스승의 도움을 잘 받고, 자격과 문서로 자리를 얻는 힘이 있습니다.',
      minus: '받는 데 익숙해 스스로 나서는 힘이 약해지거나, 생각이 많아 실행이 늦어질 수 있습니다. 배운 것을 행동으로 옮기는 습관을 들이면 좋습니다.',
      job: '교육·연구·학계, 출판·언론, 상담·복지, 의료·약학, 공공기관의 문서·인허가 업무처럼 지식과 돌봄이 중심인 분야가 잘 맞습니다.'
    },
    편인격: {
      mean: '편인(偏印)은 나를 돕되 남다른 방식으로 돕는 기운으로, 직관·기획·연구·전문 기술·종교와 철학을 뜻합니다. 효신(梟神)이라고도 부릅니다.',
      plus: '눈치가 빠르고 직관이 뛰어나며, 남들이 보지 못한 것을 먼저 알아챕니다. 한 분야를 깊이 파고드는 집중력이 있어 전문가로 크기 좋습니다.',
      minus: '생각이 많고 의심이 앞서 결정을 미루거나, 혼자 고민을 키울 때가 있습니다. 시작한 일을 끝까지 맺는 습관과 마음을 나눌 사람이 있으면 큰 힘이 됩니다.',
      job: '연구·개발, 기획·전략, IT·디자인 같은 전문 기술, 의료·한의학·심리, 종교·철학·명리, 예술처럼 남다른 시각과 깊이가 필요한 분야가 잘 맞습니다.'
    },
    식신격: {
      mean: '식신(食神)은 내가 낳는 기운으로, 먹고 즐기는 복·표현·만드는 재주·여유를 뜻합니다. 여자에게는 자녀의 자리이기도 합니다.',
      plus: '마음이 넉넉하고 낙천적이며, 한 가지를 꾸준히 만들어 내는 장인의 기질이 있습니다. 말과 음식, 손재주로 사람을 즐겁게 하는 힘이 있어 의식주의 복이 따릅니다.',
      minus: '편안함을 좋아해 늘어지기 쉽고, 좋아하는 일만 하려 할 때가 있습니다. 작은 목표를 정해 꾸준히 이어 가면 재능이 재물로 바뀝니다.',
      job: '요리·식품·외식, 교육·강의, 예술·공예·콘텐츠 제작, 연구·기술 개발, 복지·서비스처럼 만들고 나누는 분야가 잘 맞습니다.'
    },
    상관격: {
      mean: '상관(傷官)은 틀을 깨고 드러내는 기운으로, 재능·말솜씨·창의·변화·개성을 뜻합니다. 정관을 상하게 한다고 해서 상관이라 부릅니다.',
      plus: '머리 회전이 빠르고 말과 글, 재주가 뛰어납니다. 기존 방식에 머물지 않고 새로운 것을 만들어 내며, 무대에 서면 빛나는 표현력이 있습니다.',
      minus: '옳다고 생각하면 바로 말하는 성격이라 윗사람이나 규칙과 부딪치기 쉽습니다. 하고 싶은 말을 한 번 걸러서 하면 재능이 더 크게 인정받습니다.',
      job: '방송·연예·예술, 강연·작가·기자, 변호·컨설팅, 디자인·광고, 창업·프리랜서처럼 재능과 말로 승부하는 분야가 잘 맞습니다.'
    },
    건록격: {
      mean: '건록(建祿)은 월지에 일간의 녹(祿), 곧 자기 기운이 제대로 자리 잡은 격입니다. 스스로 일어서는 힘과 자립심을 뜻합니다.',
      plus: '남에게 기대지 않고 제 힘으로 길을 여는 사람입니다. 몸과 마음이 튼튼하고 성실해, 자수성가하는 경우가 많습니다.',
      minus: '혼자 다 하려다 지치거나, 고집이 세다는 말을 듣기 쉽습니다. 녹은 그 자체로는 쓰임이 없어 재·관·식상을 찾아 써야 하니, 일과 사람을 함께 키우는 쪽이 좋습니다.',
      job: '전문직·기술직, 자영업·창업, 관리직, 운동·체육처럼 제 실력으로 서는 분야가 잘 맞습니다.'
    },
    월겁격: {
      mean: '월겁(月劫)은 월지에 겁재가 자리한 격으로, 경쟁심·추진력·승부욕·동료와의 관계를 뜻합니다.',
      plus: '지기 싫어하는 마음이 큰 추진력이 되어 남보다 한 걸음 먼저 움직입니다. 의리가 있고 동료를 잘 챙겨 사람이 따릅니다.',
      minus: '경쟁이 지나치면 돈과 사람이 함께 나가기 쉽습니다. 보증이나 큰 돈거래는 아끼고, 넘치는 힘은 관살로 다스리거나 식상으로 흘려보내면 좋습니다.',
      job: '영업·스포츠·경쟁이 있는 분야, 창업·동업, 현장 지휘, 기술직처럼 힘과 추진력이 필요한 분야가 잘 맞습니다.'
    },
    양인격: {
      mean: '양인(羊刃)은 월지에 일간의 기운이 지나치게 왕성한 격으로, 칼날처럼 날카로운 힘·결단·용기를 뜻합니다.',
      plus: '어떤 일 앞에서도 물러서지 않는 용기와 강한 실행력이 있습니다. 위기 때 앞장서서 판을 바꾸는 힘이 있습니다.',
      minus: '힘이 넘쳐 다치거나 다투기 쉽고, 한 번 정하면 굽히지 않아 마찰이 생기기도 합니다. 관살로 다스려질 때(양인가살) 그 힘이 큰 권위로 바뀝니다.',
      job: '군·경찰·법조, 외과 의사, 운동선수, 현장 지휘관, 위기 관리처럼 강한 결단이 필요한 분야가 잘 맞습니다.'
    }
  };
  function gyeokStory(a, c) {
    var dg = c.dayGan, gy = a.gyeok, D = GY_DESC[gy], G = GYEOK[gy];
    if (!D || !G) return null;
    var mz = c.month.z, hm = c.hide.month, cols = [['년간', c.year], ['월간', c.month], ['시간', c.time]].filter(function (x) { return x[1]; });
    var mzk = '자축인묘진사오미신유술해'[mz], how;
    if (gy === '건록격' || gy === '양인격') how = '태어난 달의 지지(월지) ' + ZHI[mz] + pp(mzk, '이', '가') + ' 일간 ' + GAN[dg] + '의 ' + (gy === '건록격' ? '녹(祿), 곧 일간과 같은 기운이 바로 서는 자리' : '양인(羊刃), 곧 일간의 기운이 가장 왕성한 자리') + '라 ' + gy + '이 됩니다.';
    else {
      var H = a.gyHow, tg0 = H.stem, gt = tenGod(dg, GAN.indexOf(tg0));
      how = '태어난 달의 지지(월지) ' + ZHI[mz] + (hm.length > 1 ? ' 속에는 ' + hm.join('·') + pp(GK[GAN.indexOf(hm[hm.length - 1])], '이', '가') + ' 숨어 있습니다(지장간). ' : '는 ' + hm[0] + ' 한 기운만 담은 왕지(旺地)입니다. ');
      if (H.type === 'pure') how += '자평진전은 子午卯酉월은 섞인 기운이 없다고 보아 본기 ' + tg0 + pp(GK[GAN.indexOf(tg0)], '을', '를') + ' 그대로 격으로 잡습니다. ';
      else if (H.type === 'tou') how += tg0 + pp(GK[GAN.indexOf(tg0)], '이', '가') + ' ' + H.at + '에 드러나 있어(투출) 이 글자를 격으로 잡습니다' + ([1, 4, 7, 10].indexOf(mz) >= 0 ? '(論雜氣 "透干會支，取其清者用之")' : '') + '. ';
      else if (H.type === 'guk') how += '본기가 드러나지 않았고 월지가 ' + H.guk.slice(0, 3).map(zs).join('') + ' 삼합에 들어 ' + '木火土金水'[H.guk[3]] + '국으로 변하므로, 그 국을 격으로 봅니다(論用神變化 "會午會戌，則化爲劫"의 이치). ';
      else how += '천간에 드러난 장간도, 월지가 이루는 삼합도 없어 본기(本氣) ' + tg0 + pp(GK[GAN.indexOf(tg0)], '을', '를') + ' 격으로 잡습니다. ';
      how += (H.type === 'guk' ? '木火土金水'[H.guk[3]] + '국은 일간 ' + GAN[dg] + '에게 ' + gy.replace(/격$/, '') : tg0 + pp(GK[GAN.indexOf(tg0)], '은', '는') + ' 일간 ' + GAN[dg] + '에게 ' + gt) + '이라 ' + gy + '이 됩니다.';
    }
    // 원국에 상신·기신 십성이 있는지
    var stems = cols.map(function (x) { return { k: x[0], t: tenGod(dg, x[1].g), ch: x[1].gz[0] }; });
    var brs = [['년지', c.year], ['월지', c.month], ['일지', c.day], ['시지', c.time]].filter(function (x) { return x[1]; }).map(function (x) { return { k: x[0], t: x[1].tz, ch: x[1].gz[1] }; });
    var found = function (list) { var r = []; list.forEach(function (t) { stems.concat(brs).forEach(function (x) { if (x.t === t) r.push(x.k + ' ' + x.ch + '(' + t + ')'); }); }); return r; };
    var gd = found(G.good), bd = found(G.bad).filter(function (x) { return !(/^월지/.test(x) && /건록|월겁|양인/.test(gy)); });
    var badG = G.bad.map(groupOf).filter(function (g, i, s) { return s.indexOf(g) === i; });
    var rescue = [];
    badG.forEach(function (bg) { var ctl = (bg + 3) % 5; stems.concat(brs).forEach(function (x) { if (groupOf(x.t) === ctl && rescue.indexOf(x.k + ' ' + x.ch + '(' + x.t + ')') < 0) rescue.push(x.k + ' ' + x.ch + '(' + x.t + ')'); }); });
    var mine = (gd.length ? '이 원국에는 ' + gy + '을 살려 주는 글자로 ' + gd.slice(0, 4).join(', ') + pp(gd[Math.min(3, gd.length - 1)].slice(-3, -1), '이', '가') + ' 있어 틀이 제 기능을 하기 좋습니다. ' : '이 원국에는 ' + gy + '을 살려 주는 글자(' + G.good.join('·') + ')가 뚜렷하지 않아, 그 기운이 운에서 들어올 때 틀이 제대로 살아납니다. ')
      + (bd.length ? '꺼리는 글자로는 ' + bd.slice(0, 4).join(', ') + pp(bd[Math.min(3, bd.length - 1)].slice(-3, -1), '이', '가') + ' 있으니 ' + (rescue.length ? '다행히 ' + rescue.slice(0, 2).join(', ') + pp(rescue[Math.min(1, rescue.length - 1)].slice(-3, -1), '이', '가') + ' 그 기운을 다스려 주어(救應) 크게 흔들리지 않습니다.' : '그 기운이 겹쳐 들어오는 운에서는 한 번 더 살피면 좋습니다.') : '꺼리는 글자(' + G.bad.join('·') + ')는 원국에 드러나 있지 않아 틀이 깨끗한 편입니다.');
    var SB = a.gySB, verdict = '자평진전의 성패(成敗)로 보면 ' + SB.res + '입니다. ' + (SB.ok.length ? '이루는 조건: ' + SB.ok.join(', ') + '. ' : '') + (SB.bad.length ? '흠이 되는 조건: ' + SB.bad.join(', ') + '. ' : '') + (SB.save.length ? '구응(救應): ' + SB.save.join(', ') + '. ' : '') + (SB.res === '평격(平格)' ? '격을 이루는 짝도 깨는 글자도 뚜렷하지 않아, 운에서 짝이 들어올 때 격이 살아납니다.' : '') + (SB.src ? '\n원문: 「' + SB.src[0] + '」 「' + SB.src[1] + '」' + (SB.save.length ? ' 「' + SB.src[2] + '」' : '') : '');
    return {
      h: '격국(格局) · ' + gy,
      lead: '격국은 사주의 기본 틀, 곧 "이 사람이 세상에서 어떤 방식으로 쓰이는가"를 보는 기준입니다. 자평진전(子平眞詮)에서는 태어난 달의 지지(월지)를 사회에 나아가는 자리로 보고, 그 속에 숨은 글자 가운데 천간에 드러난 것으로 격을 정합니다.',
      stages: [
        { h: '어떻게 정해졌나', t: how },
        { h: gy + '이 뜻하는 것', t: D.mean },
        { h: '강점', t: D.plus },
        { h: '살필 점', t: D.minus },
        { h: '어울리는 분야', t: D.job },
        { h: '잘 풀리는 조건과 꺼리는 것', t: G.txt + ' 그래서 ' + G.good.join('·') + pp(G.good[G.good.length - 1], '은', '는') + ' 이 격을 살려 주는 상신(相神)이고, ' + G.bad.join('·') + pp(G.bad[G.bad.length - 1], '은', '는') + ' 틀을 흔드는 기운입니다.' },
        { h: '내 원국에서는', t: mine + ' ' + verdict }
      ],
      t: ''
    };
  }
  var GY_EASY = { 정관격: '반듯하게 조직 안에서 인정받는 틀', 칠살격: '어려움을 이겨 내며 크는 돌파형 틀', 정재격: '성실하게 쌓아 가는 살림형 틀', 편재격: '기회를 잡아 키우는 사업형 틀', 정인격: '배우고 돌보며 인정받는 학자형 틀', 편인격: '직관과 아이디어로 길을 여는 기획형 틀', 식신격: '꾸준히 만들어 내는 장인형 틀', 상관격: '재주와 말솜씨로 드러나는 표현형 틀', 건록격: '제 힘으로 일어서는 자립형 틀', 월겁격: '경쟁 속에서 크는 승부형 틀', 양인격: '강한 힘을 다스려 쓰는 장수형 틀' };
  var G_EASY = ['동료·형제', '표현·재능', '돈·현실', '직장·규칙', '배움·도움'];
  function relEasy(t) {
    var m = t.match(/^([^:]{2,40}): ([\s\S]*)$/); if (!m || /지 .* ↔ .*지 /.test(m[1])) return t;
    var L = m[1], e = /삼합|방합/.test(L) ? '같은 기운의 글자 셋이 한 팀으로 뭉쳤습니다.' : /반합/.test(L) ? '같은 기운의 글자 둘이 손잡아 그 기운이 커졌습니다.' : /육합/.test(L) ? '두 자리가 서로 끌어당기는 사이입니다.' : /天干沖/.test(L) ? '겉으로 드러난 두 글자(천간)가 서로 맞섭니다.' : / 충\(/.test(L) ? '두 자리가 서로 맞서는 관계입니다.' : / 해\(/.test(L) ? '서로 서운함이 쌓이기 쉬운 사이입니다.' : / 파\(/.test(L) ? '맺은 일이 계획과 달라지기 쉬운 사이입니다.' : /형/.test(L) ? '마찰과 조정이 생기기 쉬운 구조입니다.' : /天干合/.test(L) ? '두 글자가 서로 묶여 마음이 한쪽으로 쏠립니다.' : '';
    return e ? L + ': ' + e + '\n' + m[2] : t;
  }
  var REL_NM = { self: '본인', spouse: '배우자·연인', child: '자녀', parent: '부모', sib: '형제자매', kin: '친척', friend: '친구', work: '동료·사업 파트너', etc: '기타' };
  var ENV = ['숲과 나무, 새로운 배움을 자주 접하는 환경', '햇볕 아래 몸을 쓰고 마음껏 표현하는 환경', '규칙적인 식사와 잠처럼 안정된 생활 리듬', '정리된 공간과 분명한 규칙이 있는 환경', '충분한 휴식과 독서, 혼자 생각할 시간'];

  // 배지를 누르면 보여 줄 짧은 용어 풀이
  function glossary(a) {
    var LVT = {
      태약: '태약(太弱)은 일간, 곧 나를 뜻하는 글자의 힘이 아주 약한 사주입니다. 주변의 기운이 강해 그 흐름을 따라가며 사는 힘이 크고, 나를 도와주는 사람·배움(인성)과 동료(비겁)가 큰 버팀목이 됩니다.',
      신약: '신약(身弱)은 나를 뜻하는 일간의 힘이 주변보다 조금 약한 사주입니다. 약하다는 것은 나쁘다는 뜻이 아니라, 혼자보다 사람과 배움의 도움을 받을 때 더 잘 풀린다는 뜻입니다.',
      중화: '중화(中和)는 나를 뜻하는 일간과 주변 기운이 고르게 맞선 사주입니다. 어느 한쪽으로 치우치지 않아 운의 기복을 비교적 덜 타는 편입니다.',
      신강: '신강(身强)은 나를 뜻하는 일간의 힘이 주변보다 강한 사주입니다. 주관이 뚜렷하고 버티는 힘이 좋으며, 그 힘을 일·재물·표현으로 풀어 쓸 때 잘 풀립니다.',
      태강: '태강(太强)은 나를 뜻하는 일간의 힘이 아주 강한 사주입니다. 추진력과 자존심이 크고, 넘치는 힘을 밖으로 흘려보낼 곳(표현·일·재물)이 있을 때 빛납니다.'
    };
    var lv = a.str.name.slice(0, 2);
    var o = {};
    o.str = LVT[lv] + ' 강약은 계절의 힘(득령), 앉은 자리의 힘(득지), 천간의 도움(득세), 지지의 뿌리(통근)를 함께 보고 다섯 단계(태약·신약·중화·신강·태강)로 나눕니다.';
    o.gyeok = '격국(格局)은 사주의 기본 틀로, 이 사람이 세상에서 어떤 방식으로 쓰이는지를 봅니다. ' + a.gyeok + pp(a.gyeok, '은', '는') + ' ' + (GY_EASY[a.gyeok] || '') + '입니다. 자세한 풀이는 원국 분석의 "격국" 항목에 있습니다.';
    o.yong = a.mode !== '조후' && a.mode !== '직접 지정' ? '용신(用神)은 사주의 균형을 잡아 주는 열쇠 기운입니다. 서락오 자평진전평주의 다섯 법(억부·병약·조후·전왕·통관)으로 잡으며, 이 사주는 ' + a.mode + pp(a.mode, '으로', '로') + ' 보아 열쇠가 ' + '木火土金水'['목화토금수'.indexOf(a.yongE)] + '(' + a.yongE + ')입니다.' : a.mode === '조후' ? '조후용신(調候用神)은 사주의 온도와 습도를 맞춰 주는 열쇠 기운입니다. 추운 겨울생은 따뜻한 기운이, 더운 여름생은 시원한 기운이 필요하듯, 일간과 태어난 달로 궁통보감(窮通寶鑑)의 표에서 정합니다. 이 사주의 열쇠는 ' + a.yongE + '입니다.' : '용신(用神)은 사주의 균형을 잡아 주는 열쇠 기운입니다. 지금은 직접 지정한 ' + a.yongE + pp(a.yongE, '을', '를') + ' 용신으로 보고 있습니다.';
    o.hee = '희신(喜神)은 용신을 돕는 기운입니다. 용신 다음으로 반가운 기운이라, 운에서 들어오면 용신이 힘을 얻습니다.';
    o.gi = '기신(忌神)은 용신을 누르는 기운입니다. 운에서 겹쳐 들어오면 일이 더디거나 마음이 무거워지기 쉬우니, 그 시기에는 확장보다 지키는 쪽이 좋습니다.';
    o.bing = '병(病)은 원국에 이미 넘쳐 균형을 흐트러뜨리는 기운입니다(병약론). 넘치는 기운이 더 들어오면 부담이 되고, 그것을 덜어 주는 기운(약)이 들어오면 오히려 크게 좋아집니다.';
    o.gg = '군겁쟁재(群劫爭財)는 나와 같은 기운(비겁)이 많아 적은 재물(재성)을 여럿이 나누려는 구조입니다. 동업·보증·돈 거래에서 몫이 나뉘기 쉬우니 선을 분명히 하면 좋고, 표현·재능(식상)이나 규칙·책임(관성)이 있으면 그 흐름이 부드러워집니다.';
    return o;
  }
  function natal(a, c, now, rel) {
    var dg = c.dayGan, d = DM[dg], dE = el(dg), T = a.total, pct = a.es.map(function (v) { return v / T; });
    var gp = a.gs.map(function (v) { return v / T; });
    var out = {}, yE = (dE + a.yong) % 5, hE = (dE + a.hee) % 5, gE = a.gi >= 0 ? (dE + a.gi) % 5 : -1, bE = a.bing.map(function (g) { return (dE + g) % 5; });
    var badTxt = (gE >= 0 ? '기신 ' + E_KO[gE] + pp(E_KO[gE], '은', '는') + ' 용신과 희신을 누르는 기운' : '') + (gE >= 0 && bE.length ? ', ' : '') + (bE.length ? bE.map(function (e) { return E_KO[e]; }).join('·') + pp(E_KO[bE[bE.length - 1]], '은', '는') + ' 원국에 이미 넘쳐 병이 된 기운(병약론)이라 더 들어오면 기신처럼 부담' : '');
    var EH = '木火土金水', EN2 = function (e) { return E_KO[e] + '(' + EH[e] + ')'; };
    var GH = ['비겁(比劫)', '식상(食傷)', '재성(財星)', '관성(官星)', '인성(印星)'];
    // 一. 원국 오행과 조후
    var over = [], lack = [], o1 = [];
    pct.forEach(function (v, i) { if (v >= 0.3) over.push(i); else if (v < 0.08) lack.push(i); });
    var hiE = pct.indexOf(Math.max.apply(null, pct)), loE = pct.indexOf(Math.min.apply(null, pct));
    o1.push('오행 분포: ' + EH[hiE] + '(' + E_KO[hiE] + ') 기운이 가장 많고, ' + EH[loE] + '(' + E_KO[loE] + ') 기운이 가장 적습니다.\n' + pct.map(function (v, i) { return EH[i] + ' ' + Math.round(v * 100) + '%'; }).join(' · '));
    over.forEach(function (i) { o1.push(EH[i] + ' 태과(太過·지나치게 많음): ' + E_KO[i] + ' 기운이 너무 많아 ' + EM[i][2] + '.\n' + EH[i] + pp(E_KO[i], '은', '는') + ' ' + EM[i][1] + '의 기운을 주관합니다.\n운용: ' + EM_FIX[i][0] + '.'); });
    lack.forEach(function (i) { o1.push(EH[i] + ' 불급(不及·부족함): ' + E_KO[i] + ' 기운이 모자라 ' + EM[i][3] + '.\n' + EH[i] + pp(E_KO[i], '은', '는') + ' ' + EM[i][1] + '의 기운을 주관합니다.\n보완: ' + EM_FIX[i][1] + '.'); });
    if (!over.length && !lack.length) o1.push('어느 오행도 태과하거나 불급하지 않아 오행이 고르게 유통되는 구조입니다.');
    a.rel.list.forEach(function (t) { o1.push(relEasy(t)); });
    a.rel.gchong.forEach(function (q) {
      var ae = el(q.atk), ve = el(q.vic), rv = a.role[grp(dg, ve)], win = a.es[ve] > a.es[ae] * 1.2;
      o1.push('천간충의 승패: ' + (win ? '원국에서 ' + EH[ve] + ' 세력이 더 커서 ' + GAN[q.vic] + pp(GK[q.vic], '이', '가') + ' 충을 버텨 냅니다(反剋).\n' : GAN[q.atk] + pp(GK[q.atk], '이', '가') + ' 이겨 ' + GAN[q.vic] + pp(GK[q.vic], '이', '가') + ' 힘이 약해집니다.\n') + (rv > 0 ? GAN[q.vic] + pp(GK[q.vic], '은', '는') + ' 희용 쪽 글자이므로, 운에서 같은 ' + EH[ve] + pp(E_KO[ve], '이', '가') + ' 더해져 ' + GAN[q.atk] + pp(GK[q.atk], '을', '를') + ' 이기는 해에 막힌 일이 풀리고, ' + EH[ae] + pp(E_KO[ae], '이', '가') + ' 더해지는 해에는 그 힘이 더 약해집니다.' : rv < 0 ? GAN[q.vic] + pp(GK[q.vic], '은', '는') + ' 기신 쪽 글자이므로 이 충은 오히려 기신을 눌러 주는 작용을 합니다. 운에서 ' + EH[ve] + pp(E_KO[ve], '이', '가') + ' 더해져 충을 되받아칠 때는 한 번 더 살피십시오.' : '운에서 어느 쪽이 더해지느냐에 따라 두 천간이 맡은 십성의 일이 번갈아 출렁입니다.'));
    });
    var stemCols = [['년간', c.year], ['월간', c.month], ['일간', c.day], ['시간', c.time]].filter(function (x) { return x[1]; }), sg = [];
    for (var si = 0; si + 1 < stemCols.length; si++) {
      var p1 = stemCols[si], p2 = stemCols[si + 1], e1 = el(p1[1].g), e2 = el(p2[1].g);
      if (Math.abs(p1[1].g - p2[1].g) === 5 || Math.abs(p1[1].g - p2[1].g) === 6) continue;
      if ((e1 + 1) % 5 === e2) sg.push(p1[0] + ' ' + GAN[p1[1].g] + pp(GK[p1[1].g], '이', '가') + ' ' + p2[0] + ' ' + GAN[p2[1].g] + pp(GK[p2[1].g], '을', '를') + ' 생(生)');
      else if ((e2 + 1) % 5 === e1) sg.push(p2[0] + ' ' + GAN[p2[1].g] + pp(GK[p2[1].g], '이', '가') + ' ' + p1[0] + ' ' + GAN[p1[1].g] + pp(GK[p1[1].g], '을', '를') + ' 생(生)');
      else if ((e1 + 2) % 5 === e2) sg.push(p1[0] + ' ' + GAN[p1[1].g] + pp(GK[p1[1].g], '이', '가') + ' ' + p2[0] + ' ' + GAN[p2[1].g] + pp(GK[p2[1].g], '을', '를') + ' 극(剋)');
      else if ((e2 + 2) % 5 === e1) sg.push(p2[0] + ' ' + GAN[p2[1].g] + pp(GK[p2[1].g], '이', '가') + ' ' + p1[0] + ' ' + GAN[p1[1].g] + pp(GK[p1[1].g], '을', '를') + ' 극(剋)');
    }
    if (sg.length) { var hitMe = sg.some(function (t) { return t.indexOf('일간 ' + GAN[dg] + pp(GK[dg], '을', '를') + ' 극') >= 0; }), helpMe = sg.some(function (t) { return t.indexOf('일간 ' + GAN[dg] + pp(GK[dg], '을', '를') + ' 생') >= 0; });
      o1.push('천간의 생극제화(生剋制化·서로 돕고 누르는 관계): ' + (hitMe ? '나를 누르는 글자가 바로 곁에 있어 긴장을 느끼기 쉽습니다.' : helpMe ? '바로 곁에서 나를 도와주는 글자가 있습니다.' : '윗자리 글자들이 무난하게 이어집니다.') + '\n' + sg.join('하고, ') + '합니다.' + (hitMe ? ' 인성이나 식상으로 제화(制化)하는 운을 반깁니다.' : '')); }
    var zc = [['년지', c.year], ['월지', c.month], ['일지', c.day], ['시지', c.time]].filter(function (x) { return x[1]; });
    var root = zc.filter(function (x) { return STG_W[stg(dg, x[1].z)] >= 0.4; });
    var dok = a.str.deukR;
    o1.push('일간의 12운성(十二運星·자리별 힘의 세기): ' + (dok ? '태어난 계절에 힘을 얻은 편입니다' : '태어난 계절에는 힘을 얻지 못했') + (dok ? (root.length ? '. 기댈 뿌리도 있어 든든합니다.' : '. 다만 기댈 뿌리는 약합니다.') : (root.length ? '지만 기댈 뿌리가 있어 버팁니다.' : '고 기댈 뿌리도 약해 주변의 도움이 필요합니다.')) + '\n' + zc.map(function (x) { return x[0] + ' ' + ZHI[x[1].z] + ' ' + stg(dg, x[1].z); }).join(', ') + '. 월령에서 ' + stg(dg, c.month.z) + '에 놓이고 월지 본기가 ' + (dok ? '나를 돕는 글자라 득령(得令)하여 계절의 기운을 얻었습니다' : '나를 돕지 않는 글자라 실령(失令)하여 계절의 기운을 얻지 못했습니다') + (root.length ? '. ' + root.map(function (x) { return x[0]; }).join('·') + '에 뿌리를 두어(通根) 버티는 힘이 있습니다.' : '. 지지에 강한 뿌리가 없어 운에서 비겁·인성이 올 때 힘을 얻습니다.'));
    var S = a.str, LVE = ['나를 받치는 힘이 아주 약해 주변 기운의 영향을 크게 받는 사주', '나보다 주변 기운이 커서 혼자보다 도움과 협력 속에서 힘을 내는 사주', '나와 주변 기운이 균형을 이뤄 어느 운에도 크게 흔들리지 않는 사주', '내 힘이 넉넉해 스스로 밀고 나가는 사주', '내 힘이 넘쳐 그 힘을 나눠 쓰는 법이 중요한 사주'];
    var jongTxt = function (j) { return j ? '\n' + j.name + ' 여부: ' + (j.ok ? '성립합니다. 일간이 힘을 버리고 강한 세력을 따르는 구조라, 그 세력을 돕는 운이 오히려 길합니다.' : '얼핏 그렇게 보이지만 성립하지 않습니다. ' + j.why.join(', ') + '이라 일간이 기운을 버리지 않습니다.') : ''; };
    if (a.sary) { var SY = a.sary, sg2 = tenGod(dg, GAN.indexOf(SY.stem)); o1.push('월령 사령(司令·이달의 주인 기운): 절입 후 ' + SY.day + '일째에 태어나 월지 ' + ZHI[c.month.z] + ' 속 ' + SY.stem + '(' + sg2 + ')' + pp(sg2, '이', '가') + ' 일을 맡은 때입니다. 계절의 기운이 그 글자의 모습으로 이 사주에 들어왔습니다.\n삼명통회 「論人元司事」: ' + ZHI[c.month.z] + ' = ' + SY.tbl.map(function (x) { return x[0] + ' ' + x[1] + '일'; }).join(' → ') + '. 월지의 오행 비중도 이 날수대로 나눕니다(「支中所藏止以月論」이라 년·일·시지는 기존 비율).'); }
    o1.push('일간 강약(强弱): ' + S.head + '입니다. ' + LVE[S.lv] + '입니다.\n득령(得令·계절의 힘) ' + (S.deukR ? '○' : '×') + ' · 득지(得地·앉은 자리의 힘) ' + (S.deukJ ? '○' : '×') + ' · 득세(得勢·천간의 도움) ' + (S.hs.length ? S.hs.join('·') : '없음') + ' · 통근(通根·지지의 뿌리) ' + (S.roots.length ? S.roots.join(', ') : '없음') + '. 비겁과 인성을 합한 나의 세력이 사주의 ' + Math.round(S.ratio * 100) + '%입니다.' + jongTxt(S.jong) + (S.hwa ? '\n' + S.hwa.name + ' 여부: ' + (S.hwa.ok ? '화기격(化氣格)이 성립하여 일간이 합한 기운으로 바뀝니다.' : '합은 있지만 화(化)하지 않습니다. ' + S.hwa.why.join(', ') + '이라 일간은 본래 기운을 지킵니다.') : '') + '\n운용: ' + (S.lv <= 1 ? '비겁(동료·협력)과 인성(배움·후원) 운에 힘이 붙으니 그때 큰일을 벌이고, ' + (['', '식상', '재성', '관살'][S.oth]) + ' 기운이 더 몰리는 시기에는 일을 줄여 체력과 마음을 지키세요.' : S.lv >= 3 ? '넘치는 힘을 식상(표현)·재성(실익)·관성(책임)으로 써야 길하니, 일을 맡고 결과를 내보이는 쪽이 이롭습니다. 비겁이 더 몰리는 시기에는 고집과 경쟁에서 한 걸음 물러서 보세요.' : '치우친 운이 와도 크게 흔들리지 않으니, 조후 용신이 들어오는 시기를 잡는 데 집중하세요.') + ' 길흉의 큰 판단은 조후 용신을 따릅니다.');
    if (a.gg) o1.push('군겁쟁재(群劫爭財·형제와 동료가 한정된 재물을 두고 다투는 구조): ' + (a.gg.strong ? '내 힘과 비겁은 넉넉한데 재성이 작아, 들어온 재물을 여러 사람이 나눠 갖게 되기 쉬운 짜임입니다.' : '그런 결이 보이지만, 이를 풀어 주는 글자가 있어 다툼보다 나눔으로 흐르기 쉽습니다.') + '\n' + a.gg.why.join(', ') + (a.gg.ease.length ? '. 다만 ' + a.gg.ease.join(', ') : '') + '.' + (c.gender ? ' 남명에서 재성은 아내의 별이기도 해, 배우자와의 사이에 형제·친구·동료의 일이 끼어들지 않게 살피면 좋습니다.' : '') + '\n운용: 동업·보증·돈거래는 몫과 기한을 문서로 정하고, 모은 돈은 따로 묶어 두세요. ' + (a.gg.ease.length ? '재능을 상품으로 만들거나(식상) 조직의 틀 안에서 일할 때(관성) 이 구조가 오히려 힘이 됩니다.' : '식상(재능·표현)이나 관성(책임·규칙)이 들어오는 운에 다툼이 풀리고 재물이 남습니다.'));
    var yS = a.yStem, yExact = stemCols.some(function (x) { return x[1].g === yS; }), ySame = stemCols.filter(function (x) { return x[1].g !== yS && el(x[1].g) === el(yS); }), yIn = yExact || ySame.length > 0;
    var ySeason = ZHI.split('').filter(function (z, i) { return STG_W[stg(yS, i)] >= 0.6; }).join('·');
    o1.push('용신 ' + GAN[yS] + '(나를 살리는 핵심 기운): ' + (yExact ? '사주에 이미 드러나 있어 잘 쓰입니다.' : ySame.length ? '직접 드러나진 않았지만 비슷한 기운이 대신하고 있습니다.' : '사주에 드러나지 않아 운에서 들어올 때 힘을 씁니다.') + ' 운에서 ' + ySeason + '를 만날 때 가장 힘이 납니다.\n' + GAN[yS] + pp(GK[yS], '은', '는') + ' ' + (yExact ? '원국 천간에 투출(透出)되어 쓰임이 분명합니다' : ySame.length ? '원국 천간에 직접 드러나지 않았으나 같은 ' + '木火土金水'[el(yS)] + '인 ' + ySame[0][0] + ' ' + GAN[ySame[0][1].g] + pp(GK[ySame[0][1].g], '이', '가') + ' 있어 그 역할을 일부 대신하며, 운에서 ' + GAN[yS] + pp(GK[yS], '이', '가') + ' 올 때 온전히 힘을 씁니다' : '원국 천간에 드러나지 않아 운에서 투출될 때 비로소 힘을 씁니다') + '. 원국 지지에서의 12운성은 ' + zc.map(function (x) { return ZHI[x[1].z] + ' ' + stg(yS, x[1].z); }).join(', ') + '입니다.');
    o1.push('격국(格局·사주의 기본 틀): ' + a.gyeok + ', 곧 ' + (GY_EASY[a.gyeok] || '') + '입니다.\n자평진전의 월령 투출법으로 정했습니다. ' + a.gy.txt);
    if (a.mode === '조후') o1.push('조후용신(調候用神·사주의 온도를 맞추는 기운): ' + (a.season === 'winter' ? '추운 겨울에 태어나 따뜻하게 데워 줄 ' : a.season === 'summer' ? '더운 여름에 태어나 식혀 줄 ' : '') + EH[yE] + '(' + E_KO[yE] + ') 기운이 가장 필요합니다. ' + EH[hE] + pp(E_KO[hE], '은', '는') + ' 그것을 돕는 기운' + (gE >= 0 ? ', ' + EH[gE] + pp(E_KO[gE], '은', '는') + ' 줄여야 할 기운' : '') + (bE.length ? ', ' + bE.map(function (e) { return EH[e]; }).join('·') + pp(E_KO[bE[bE.length - 1]], '은', '는') + ' 이미 넘쳐 덜어 내야 할 기운' : '') + '입니다.\n용신은 궁통보감(窮通寶鑑)의 조후용신(調候用神)을 따릅니다. 한난조습(寒暖燥濕)을 먼저 바로잡아야 그다음의 강약과 격국이 제 기능을 한다는 원칙입니다. ' + a.why + '.' + (a.johu.jiSrc && gE >= 0 ? ' 원문이 이 달에 ' + a.johu.ji.split('').map(function (ch) { return ch + '木火土金水'[Math.floor(GAN.indexOf(ch) / 2)]; }).join('·') + pp(E_KO[gE], '을', '를') + ' 꺼린다고 밝혀 기신으로 둡니다.' : gE >= 0 ? ' 원문에 꺼리는 글자가 따로 없어 용신을 극하는 쪽을 기신으로 둡니다.' : '') + '\n원문: 「' + a.johu.src.replace(/^（[^）]*）/, '') + '」 따라서 용신 ' + EN2(yE) + ', 희신 ' + EN2(hE) + (gE >= 0 ? ', 기신 ' + EN2(gE) : '') + (bE.length ? ', 병(病) ' + bE.map(EN2).join('·') : '') + '으로 정합니다.' + (bE.length ? ' 병은 명리정종(命理正宗)의 병약설(病藥說)을 따릅니다. ' + a.bingWhy.map(function (w, k) { var E = '木火土金水'[(el(a.dg) + a.bing[k]) % 5], Y = '木火土金水'[(el(a.dg) + a.yak[k]) % 5]; return w === 'wang' ? '월령에서 시작해 같은 기운을 모아 보면(從重者論) ' + E + pp(E_KO['木火土金水'.indexOf(E)], '이', '가') + ' 지나치게 왕해 병이 되고, 이를 덜어 내는 ' + Y + pp(E_KO['木火土金水'.indexOf(Y)], '이', '가') + ' 약(藥)입니다(損其有餘).' : '격의 용신을 해치는 ' + E + pp(E_KO['木火土金水'.indexOf(E)], '이', '가') + ' 구응 없이 있어 병이 되고, 이를 다스리는 ' + Y + pp(E_KO['木火土金水'.indexOf(Y)], '이', '가') + ' 약(藥)입니다.'; }).join(' ') + ' 병은 운에서 더해질 때 기신과 같은 무게로 보고, 약이 오는 운은 반깁니다. 원문: 「有病方爲貴，無傷不是奇；格中如去病，財祿兩相隨」' : '') + (a.season === 'winter' ? ' 동절(冬節) 생이므로 지지에서는 巳午未의 난기(暖氣)와 戌未의 조토(燥土)를 반기고, 亥子丑의 한습(寒濕)을 꺼립니다.' : a.season === 'summer' ? ' 하절(夏節) 생이므로 지지에서는 亥子丑의 한기(寒氣)와 辰의 습토(濕土)를 반기고, 巳午未의 조열(燥熱)을 꺼립니다.' : ''));
    else if (a.mode !== '직접 지정') o1.push('용신(用神·사주의 균형을 잡는 열쇠 기운): ' + EH[yE] + '(' + E_KO[yE] + ') 기운이 가장 필요합니다. ' + EH[hE] + pp(E_KO[hE], '은', '는') + ' 그것을 돕는 기운' + (gE >= 0 ? ', ' + EH[gE] + pp(E_KO[gE], '은', '는') + ' 줄여야 할 기운' : '') + (bE.length ? ', ' + bE.map(function (e) { return EH[e]; }).join('·') + pp(E_KO[bE[bE.length - 1]], '은', '는') + ' 이미 넘쳐 덜어 내야 할 기운' : '') + '입니다.\n용신은 서락오 『자평진전평주』(論用神)의 다섯 법(扶抑·病藥·調候·專旺·通關)으로 잡습니다. 기세가 한쪽으로 쏠려 거스를 수 없으면 따르고(專旺), 겨울·여름에 나면 추위와 더위를 먼저 바로잡으며(調候, 궁통보감·자평진전 「配氣候」), 두 세력이 맞서면 이어 주고(通關), 그 밖에는 일간의 강약을 덜거나 보탭니다(扶抑). ' + a.why + '\n따라서 용신 ' + EN2(yE) + ', 희신 ' + EN2(hE) + (gE >= 0 ? ', 기신 ' + EN2(gE) : '') + (bE.length ? ', 병(病) ' + bE.map(EN2).join('·') + '(명리정종 병약설)' : '') + '으로 정합니다.');
    else o1.push('용신은 직접 지정한 ' + EN2(yE) + '을 따르며, 희신 ' + EN2(hE) + (gE >= 0 ? ', 기신 ' + EN2(gE) : '') + (bE.length ? ', 병 ' + bE.map(EN2).join('·') : '') + '으로 계산합니다. 궁통보감 조후용신으로는 ' + EN2((dE + a.auto.yong) % 5) + '입니다.');
    o1.push('용신 쓰는 법: ' + YONG_ADV[yE] + (gE >= 0 ? '\n대처: 기신 ' + EH[gE] + pp(E_KO[gE], '이', '가') + ' 들어올 때는 ' + EM_FIX[gE][0] + '.' : '') + bE.map(function (e) { return '\n대처: 병인 ' + EH[e] + pp(E_KO[e], '이', '가') + ' 더해질 때는 ' + EM_FIX[e][0] + '.'; }).join(''));
    out.balance = o1;
    // 二. 일간 성정
    var top = [0, 1, 2, 3, 4].sort(function (x, y) { return gp[y] - gp[x]; })[0];
    var ssl = natalSinsal(a, c);
    out.nature = [
      '일간 ' + GAN[dg] + EH[dE] + pp(E_KO[dE], '은', '는') + ' ' + d[0] + '의 상(象)입니다. ' + d[1],
      '적천수(滴天髓)의 풀이: ' + JCS[dg][1].replace(/다$/, '') + '다는 뜻입니다.\n원문은 「' + JCS[dg][0] + '」입니다.',
      '장점 살리기: ' + DM_DO[dg][0] + '.',
      '단점: ' + d[2] + '\n보완: ' + DM_DO[dg][1] + '.',
      '가장 강한 십성 ' + GH[top] + ': ' + GM[top][2] + '.\n' + GM[top][1] + '이 사주의 중심입니다. ' + (a.role[top] > 0 ? '이 십신이 희용신에 해당하므로 적극적으로 쓰는 것이 이롭습니다.' : a.role[top] < 0 ? '이 십신이 기신·병에 해당하므로 과용하면 소모가 큽니다. 용신 ' + EH[yE] + '의 운용으로 균형을 잡으십시오.' : '이 십신은 한신(閑神)으로, 용신 ' + EH[yE] + '과 함께 쓸 때 이롭습니다.')
    ].concat(['일간별 십성(十星)의 작용: 나에게 힘이 되는 것은 ' + [0, 1, 2, 3, 4].filter(function (g) { return a.role[g] > 0; }).map(function (g) { return G_EASY[g]; }).join(', ') + ', 부담이 되는 것은 ' + ([0, 1, 2, 3, 4].filter(function (g) { return a.role[g] < 0; }).map(function (g) { return G_EASY[g]; }).join(', ') || '뚜렷하지 않음') + '입니다.\n' + [0, 1, 2, 3, 4].map(function (g) { return G_TH[g].slice(0, 2) + ' ' + stemsOf(dg, g) + pp('목화토금수'[(dE + g) % 5], '은', '는') + ' ' + roleTag(a.role[g]); }).join(', ') + '입니다.'],
      (function () { var gz = GUIN[dg], has = [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1] && gz.indexOf(x[1].z) >= 0; }); return ['천을귀인(天乙貴人·도와주는 사람의 별): ' + GAN[dg] + ' 일간의 귀인은 ' + gz.map(function (z) { return ZHI[z]; }).join('·') + '입니다.\n' + (has.length ? has.map(function (x) { return x[0]; }).join('·') + '주에 귀인이 있어 위기 때 돕는 사람이 나타납니다.' : '원국에는 없으니 운에서 ' + gz.map(function (z) { return ZHI[z]; }).join('·') + '가 올 때 귀인의 도움이 듭니다.')]; })(),
      ssl.length ? ['12신살(十二神煞): 태어난 해의 지지 ' + ZHI[c.year.z] + pp('자축인묘진사오미신유술해'[c.year.z], '을', '를') + ' 기준으로, 원국의 각 자리(월지=직장·사회, 일지=나와 배우자, 시지=자녀·결과)에 어떤 기운이 있는지 봅니다.'] : [], ssl.map(function (x) { return x.txt; }));
    // 三. 총론
    var o5 = [];
    o5.push('핵심: ' + (a.jSeason === 'winter' ? '추운 사주를 ' + EH[el(a.yStem)] + '로 데우는 것' : a.jSeason === 'summer' ? '뜨거운 사주를 ' + EH[el(a.yStem)] + '로 식히는 것' : EH[el(a.yStem)] + ' 기운을 얻는 것') + '이 가장 중요합니다.\n' + GAN[dg] + EH[dE] + ' 일간이 ' + a.gyeok + '을 이루고, ' + (a.jSeason === 'winter' ? '한기(寒氣)를 ' + GAN[a.yStem] + EH[el(a.yStem)] + '로 해동(解凍)하는 것' : a.jSeason === 'summer' ? '조열(燥熱)을 ' + GAN[a.yStem] + EH[el(a.yStem)] + '로 식히는 것' : (a.mode === '조후' ? '조후용신 ' : '용신 ') + GAN[a.yStem] + EH[el(a.yStem)] + '를 얻는 것') + '이 명조(命造)의 관건입니다.');
    var pv = function (p) { return p ? (val(a, p.tg) + zval(a, p)) / 2 : 0; };
    var pvU = function (p) { return p && p.g != null ? pval(a, p) : pv(p); };
    if (now) {
      var pv0 = function (p) { return p ? (val(a, p.tg) + zval(a, p)) / 2 : 0; };
      var dv = pvU(now.dae), sv = pvU(now.se);
      if (now.dae) o5.push('지금의 대운 ' + now.dae.gz + '(10년 흐름): ' + (dv > 0.15 ? '순풍이 부는 10년입니다.' : dv < -0.15 ? '내실을 다지는 10년이라 지키는 쪽이 유리합니다.' : '큰 기복 없는 10년입니다.') + '\n' + now.dae.gz + '(' + now.dae.tg + '·' + now.dae.tz + ', 용신 ' + GAN[a.yStem] + '의 12운성 ' + stg(a.yStem, now.dae.z) + ')' + pp(now.dae.ko, '은', '는') + ' ' + (dv > 0.15 ? '희용운(喜用運)입니다. 확장과 도약에 적합하니 계획했던 일을 넓히십시오.' : dv < -0.15 ? '기구운(忌仇運)입니다. 확장보다 수성(守成)에 무게를 두고 실력과 자산을 다지면 다음 대운에서 크게 쓰입니다.' : '한신운(閑神運)입니다. 큰 기복이 없으니 세운의 희용을 기회로 삼으십시오.'));
      o5.push('올해의 세운 ' + now.se.gz + ': ' + (sv > 0.15 ? '힘이 되어 주는 해입니다.' : sv < -0.15 ? '차분히 다지며 지나갈 해입니다.' : '무난한 해입니다.') + '\n' + now.se.gz + '(' + now.se.tg + '·' + now.se.tz + ')' + pp(now.se.ko, '은', '는') + ' ' + (sv > 0.15 ? '용신을 돕는 해입니다. 미뤄 둔 시도를 실행하기 좋습니다.' : sv < -0.15 ? '기신을 돕는 해입니다. 건강·재정·대인관계에서 점검을 습관화하면 무난히 넘깁니다.' : '평이한 해입니다. 기반을 다지는 데 쓰십시오.'));
    }
    var gyG = a.gy.good, gyB = a.gy.bad;
    o5.push('격국과 운(運)의 관계: 어떤 운이 올 때 좋고 살펴야 하는지 다섯 갈래로 정리합니다.\n' + a.gyeok + '의 상신(相神·틀을 살려 주는 것)은 ' + gyG.join('·') + ', 파격(破格) 요소는 ' + gyB.join('·') + '입니다. 이를 조후 희기와 겹쳐 보면 다음과 같습니다.');
    [0, 1, 2, 3, 4].forEach(function (g) {
      var t = TG[g], r = a.role[g], gg = t.some(function (x) { return gyG.indexOf(x) >= 0; }), gb = t.some(function (x) { return gyB.indexOf(x) >= 0; });
      o5.push(G_TH[g] + ' ' + stemsOf(dg, g) + ' 운이 왔을 때: ' + (r > 0 ? '좋은 운입니다. ' : r < 0 ? '살피며 갈 운입니다. ' : '무난한 운입니다. ') + G_EASY[g] + '의 일이 움직입니다.\n' + roleTag(r) + (gg ? '이면서 격을 돕는 상신 운' : gb ? '이면서 격을 흔드는 운' : '') + '이라, ' + (r > 0 ? G_UN[g][0] + ' 시기입니다.' + (gb ? ' 다만 격을 흔드니 조직·규칙과의 균형을 지키십시오.' : '') : r < 0 ? G_UN[g][1] + ' 시기입니다.' + (gg ? ' 격에는 쓰임이 있으니 무리하지 않으면 실익을 챙깁니다.' : ' 수성(守成)에 무게를 두십시오.') : (gg ? G_UN[g][0] + ' 시기입니다.' : gb ? G_UN[g][1] + ' 시기입니다.' : '큰 기복 없이 지나가는 시기입니다.')));
    });
    if (now && now.se) { var sk = sinsal(c.year.z, now.se.z); o5.push('올해의 12신살 · ' + SS[sk] + '(' + SSH[sk] + '): 올해는 ' + SS_EV[sk][0] + '기 쉬운 해입니다.\n세운 ' + now.se.gz + '의 지지 ' + ZHI[now.se.z] + pp('자축인묘진사오미신유술해'[now.se.z], '은', '는') + ' 태어난 해의 지지 ' + ZHI[c.year.z] + pp('자축인묘진사오미신유술해'[c.year.z], '을', '를') + ' 기준으로 ' + SS[sk] + '에 해당합니다.\n' + (pv(now.se) > 0.1 ? '운용: ' + SS_EV[sk][1] + '.' : '대처: ' + SS_EV[sk][2] + '.')); }
    // 회복탄력성: 유통·통근·균형
    var present = pct.map(function (v) { return v >= 0.05; }), chain = 0, run = 0;
    for (var ci = 0; ci < 10; ci++) { if (present[ci % 5]) { run++; chain = Math.max(chain, Math.min(run, 5)); } else run = 0; }
    var rootN = [c.year, c.month, c.day, c.time].filter(Boolean).filter(function (p) { return STG_W[stg(dg, p.z)] >= 0.4 || (c.hide[p === c.year ? 'year' : p === c.month ? 'month' : p === c.day ? 'day' : 'time'] || []).some(function (ch) { return el(GAN.indexOf(ch)) === dE; }); }).length;
    var mx = Math.max.apply(null, pct), rs = (chain >= 5 ? 2 : chain >= 4 ? 1 : 0) + (rootN >= 2 ? 2 : rootN === 1 ? 1 : 0) + (mx < 0.35 ? 2 : mx < 0.45 ? 1 : 0);
    o5.push('회복탄력성(回復彈力性·다시 일어서는 힘): ' + (rs >= 5 ? '넘어져도 다시 서는 오뚝이형입니다.' : rs >= 3 ? '휘어지되 부러지지 않는 대나무형입니다.' : '섬세해서 큰 일 뒤에는 쉬어 가야 하는 유리컵형입니다.') + '\n오행이 ' + (chain >= 5 ? '끊김 없이 상생으로 유통(流通)되고' : chain >= 4 ? '대체로 이어져 흐르나 한 고리가 약하고' : '중간에 끊겨 흐름이 막히는 곳이 있고') + ', 일간은 ' + (rootN >= 2 ? '지지 여러 곳에 뿌리를 내렸으며' : rootN === 1 ? '지지 한 곳에 뿌리를 두었으며' : '지지에 뿌리가 약하며') + ', 가장 큰 오행이 ' + Math.round(mx * 100) + '%로 ' + (mx < 0.35 ? '균형이 고릅니다' : mx < 0.45 ? '다소 기울어 있습니다' : '한쪽으로 크게 치우쳤습니다') + '.\n운용: ' + (rs >= 5 ? '충격이 와도 회복이 빠르니, 넘어질까 걱정하기보다 여러 번 시도하는 쪽이 이롭습니다.' : rs >= 3 ? '회복력은 충분하나 기신운에는 회복에 시간이 걸리니, 쉬어 가는 구간을 미리 계획해 두면 오래 갑니다.' : '약한 것이 아니라 정교한 것이니, 한 번에 크게 걸기보다 나누어 쌓고 용신 ' + EH[yE] + '의 생활 습관으로 완충을 두면 오래 갑니다.'));
    // 종합 판단
    var fm = a.rel.formed.filter(function (f) { return f.full; }), mainBad = bE.length ? bE[0] : gE;
    o5.push('종합 판단: 한마디로 ' + EH[yE] + '(' + E_KO[yE] + ') 기운이 들어올 때 잘 풀리고, ' + (mainBad >= 0 ? EH[mainBad] + '(' + E_KO[mainBad] + ') 기운이 몰릴 때 한 번 더 살피면 좋은 사주입니다.' : '기운이 한쪽으로 몰릴 때만 살피면 되는 사주입니다.') + '\n' + GAN[dg] + EH[dE] + pp(E_KO[dE], '이', '가') + ' ' + ZHI[c.month.z] + '월 ' + (a.season === 'winter' ? '한습(寒濕)한' : a.season === 'summer' ? '조열(燥熱)한' : '') + ' 때에 나 월령에서 ' + stg(dg, c.month.z) + '에 놓였' + (fm.length ? '고, 원국의 ' + fm.map(function (f) { return f.m.map(zs).join('') + ' ' + EH[f.e] + '국'; }).join('·') + pp('국', '이', '가') + ' ' + G_TH[grp(dg, fm[0].e)].slice(0, 2) + ' 세력을 키워 ' + (a.role[grp(dg, fm[0].e)] < 0 ? '구조의 병(病)이 됩니다' : '구조의 기둥이 됩니다') : '습니다') + '. ' + (mainBad >= 0 ? (bE.length ? '병(病)인 ' : '기신 ') + EH[mainBad] + pp(E_KO[mainBad], '을', '를') + ' ' + ((el(a.yStem) + 2) % 5 === mainBad ? GAN[a.yStem] + EH[el(a.yStem)] + '로 제어하는 것이 이 명조의 약(藥)이며, ' : '운에서 피하고 용신 ' + GAN[a.yStem] + EH[el(a.yStem)] + '의 기세를 지키는 것이 이 명조의 요체이며, ') : '') + '조후를 바로잡는 ' + GAN[a.yStem] + EH[el(a.yStem)] + pp(E_KO[el(a.yStem)], '이', '가') + ' ' + (yExact ? '원국에 이미 드러나 있어 그 힘을 키우는 운에서 발복(發福)합니다' : '운에서 투출될 때 발복(發福)합니다') + '. ' + (fm.length && a.role[grp(dg, fm[0].e)] < 0 ? '아울러 ' + fm[0].m.map(function (m) { return ZHI[(m + 6) % 12]; }).join('·') + ' 운이 와서 국을 충개(沖開)할 때 막혔던 기운이 풀리며 재물과 기회가 열립니다. ' : '') + '결국 개별 글자보다 글자들이 이루는 국(局)과 조후의 균형이 운의 흐름을 결정합니다.\n같은 사주라도 태어난 환경과 살아가며 내리는 선택에 따라 전혀 다르게 펼쳐지니, 명식은 정해진 결론이 아니라 기운을 쓰는 지도로 삼으십시오.');
    o5.push('택일(擇日) 운용: 달력의 초록 표시일에는 중요한 결정과 실행을, 붉은 표시일에는 점검과 휴식을 배치하십시오.');
    // 서술형 총평: 감정가가 들려주듯 이어지는 풀이
    var st = [], SEASON_KO = { winter: '한겨울', summer: '한여름' }[a.season] || ({ 2: '이른 봄', 3: '봄', 4: '늦봄', 8: '초가을', 9: '가을', 10: '늦가을' }[c.month.z] || '');
    var hiE2 = pct.indexOf(Math.max.apply(null, pct)), loE2 = pct.indexOf(Math.min.apply(null, pct));
    var mainF = fm.length ? fm[0] : (a.rel.formed[0] || null);
    st.push({ h: '타고난 성향', t: GAN[dg] + EH[dE] + ' 일간, 곧 ' + d[0] + '의 기운을 타고난 분입니다. ' + d[1] + ' ' + SEASON_KO + ' ' + ZHI[c.month.z] + '월에 태어나 ' + (a.str.deukR ? '계절의 힘을 제대로 받았고' : '계절의 도움은 크게 받지 못했지만') + ', 사주의 기본 틀은 ' + a.gyeok + ', 곧 ' + (GY_EASY[a.gyeok] || '') + '입니다. 십성 가운데 ' + G_TH[top].slice(0, 2) + '(' + G_EASY[top] + ')이 가장 강해 ' + GM[top][2] + '. 일간의 힘으로 보면 ' + a.str.head + '(' + a.str.name.slice(3, 5) + ')' + pp(a.str.name.slice(0, 2), '으로', '로') + ', ' + ['나를 받치는 힘이 아주 약해 주변의 흐름을 크게 타는 편입니다', '혼자 밀어붙이기보다 사람과 배움의 도움을 받을 때 힘이 나는 편입니다', '어느 한쪽으로 크게 기울지 않아 운의 기복을 비교적 덜 타는 편입니다', '스스로 밀고 나가는 힘이 넉넉한 편입니다', '넘치는 힘을 잘 나눠 쓰는 것이 과제입니다'][a.str.lv] + (a.str.jong && !a.str.jong.ok ? '. ' + a.str.jong.name.slice(0, 3) + '처럼 보일 만큼 한쪽이 강하지만, 뿌리와 도움이 있어 기운을 버리지 않는 사주입니다.' : a.str.jong && a.str.jong.ok ? '. 강한 세력을 그대로 따르는 ' + a.str.jong.name.slice(0, 3) + '이라 그 세력을 돕는 운에서 오히려 잘 풀립니다.' : '.') });
    st.push({ h: '오행의 짜임', t: '사주 전체를 보면 ' + EH[hiE2] + '(' + E_KO[hiE2] + ') 기운이 ' + Math.round(pct[hiE2] * 100) + '%로 가장 많습니다.' + (mainF ? ' ' + mainF.m.map(zs).join('') + pp('자축인묘진사오미신유술해'[mainF.m[mainF.m.length - 1]], '이', '가') + ' 한 팀으로 뭉쳐 ' + EH[mainF.e] + ' 세력을 키우고 있기 때문입니다.' : '') + ' ' + EH[hiE2] + pp(E_KO[hiE2], '은', '는') + ' 나에게 ' + G_TH[grp(dg, hiE2)] + ', 곧 ' + G_EASY[grp(dg, hiE2)] + '의 기운이라 ' + (pct[hiE2] >= 0.3 ? '이 영역이 삶의 중심이 되기 쉽지만, 지나치면 ' + EM[hiE2][2] + '.' : '이 영역이 삶의 중심이 됩니다.') + (pct[loE2] < 0.08 ? ' 반대로 ' + EH[loE2] + '(' + E_KO[loE2] + ') 기운은 ' + Math.round(pct[loE2] * 100) + '%로 적어 ' + EM[loE2][3] + '.' : '') });
    var gch = a.rel.gchong[0];
    st.push({ h: '이 사주의 열쇠', t: '이 사주의 열쇠는 ' + EH[yE] + '(' + E_KO[yE] + ')입니다. ' + (a.jSeason === 'winter' ? '추운 계절에 태어난 사주라 ' + GAN[a.yStem] + EH[yE] + '로 따뜻하게 데워야 모든 기운이 제대로 돌아갑니다.' : a.jSeason === 'summer' ? '뜨거운 계절에 태어난 사주라 ' + GAN[a.yStem] + EH[yE] + '로 식혀 주어야 모든 기운이 제대로 돌아갑니다.' : GAN[a.yStem] + EH[yE] + pp(E_KO[yE], '이', '가') + ' 들어와야 사주의 균형이 잡힙니다.') + ' ' + (yExact ? '다행히 이 글자가 원국에 이미 드러나 있어 타고난 쓰임이 분명합니다.' : ySame.length ? '원국에는 같은 ' + EH[yE] + '인 ' + GAN[ySame[0][1].g] + pp(GK[ySame[0][1].g], '이', '가') + ' 있어 그 역할을 조금 대신하고 있습니다.' : '원국에는 이 글자가 드러나 있지 않아, 운에서 들어올 때 비로소 힘을 씁니다.') + (gch && el(gch.vic) === yE ? ' 다만 ' + GAN[gch.atk] + pp(GK[gch.atk], '이', '가') + ' 그 ' + GAN[gch.vic] + pp(GK[gch.vic], '을', '를') + ' 치고 있어(천간충), 타고난 따뜻함이나 표현력이 마음껏 펼쳐지지 못한 채 눌려 있기 쉽습니다.' : '') });
    var zs3 = ZHI.split('').map(function (z, i) { return [i, zval(a, { z: i })]; }).sort(function (x, y) { return y[1] - x[1]; });
    var gStem = GAN.split('').filter(function (g, i) { return val(a, tenGod(dg, i)) > 0.3; }), bStem = GAN.split('').filter(function (g, i) { return val(a, tenGod(dg, i)) < -0.3; });
    st.push({ h: '잘 풀리는 운', t: '그래서 운에서 ' + gStem.join('·') + ' 같은 천간과 ' + zs3.slice(0, 3).map(function (x) { return ZHI[x[0]]; }).join('·') + ' 같은 지지가 들어올 때 일이 잘 풀립니다.' + (mainF && a.role[grp(dg, mainF.e)] < 0 ? ' 특히 ' + mainF.m.map(function (m) { return ZHI[(m + 6) % 12]; }).join('·') + ' 운이 와서 뭉쳐 있던 ' + EH[mainF.e] + '국을 흔들어 풀어 주면, 막혀 있던 기운이 터지면서 재물과 기회가 함께 열리는 경험을 하기 쉽습니다.' : '') + (bStem.length ? ' 반대로 ' + bStem.join('·') + pp(GK[GAN.indexOf(bStem[bStem.length - 1])], '이', '가') + ' 겹쳐 들어오는 시기에는 ' + (mainBad >= 0 ? EH[mainBad] + ' 기운이 더 쌓여 ' + G_UN[grp(dg, mainBad)][1] + ' 흐름이 되기 쉬우니, 새로 벌이기보다 지키고 다지는 쪽이 현명합니다.' : '무리하지 않는 편이 좋습니다.') : '') });
    // 사람들이 흔히 묻는 여섯 가지(재물·직업·인연·건강·사람·인생 흐름)를 풀이 속에 녹입니다
    var gp2 = function (g) { return a.gs[g] / a.total; }, byear = c.solar.getYear(), thisY = new Date().getFullYear();
    var DDI = ['쥐', '소', '범', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
    var dys = (c.daYun || []).map(function (x) { return { p: x.p, age: x.y - byear, v: pvU(x.p), g: [groupOf(x.p.tg), groupOf(x.p.tz)] }; }).filter(function (x) { return x.age >= 0 && x.age < 90; });
    var ageTxt = function (x) { return x.age + '~' + (x.age + 9) + '세(' + x.p.gz + ' 대운)'; };
    var tgs = [c.year, c.month, c.time].filter(Boolean).map(function (p) { return p.tg; }).concat([c.year, c.month, c.day, c.time].filter(Boolean).map(function (p) { return p.tz; }));
    var cnt = function (t) { return tgs.filter(function (x) { return x === t; }).length; };
    var S2 = a.str;
    // 건강: 넘치거나 모자란 오행
    var ORG = ['간과 근육, 눈', '심장과 혈액순환', '위장과 소화', '호흡기와 피부', '신장과 허리, 몸의 냉기'];
    var hl = [];
    over.forEach(function (i) { hl.push(EH[i] + '(' + E_KO[i] + ') 기운이 넘쳐 ' + ORG[i] + ', 그리고 그 기운에 눌리는 ' + ORG[(i + 2) % 5] + ' 쪽이 먼저 지치기 쉽습니다.'); });
    lack.forEach(function (i) { if (hl.length < 2 && !over.some(function (o) { return (o + 2) % 5 === i; })) hl.push(EH[i] + '(' + E_KO[i] + ') 기운이 적으니 ' + ORG[i] + ' 쪽을 평소에 챙겨 두면 좋습니다.'); });
    var hs2 = (hl.length ? '건강으로 보면 ' + hl.join(' ') : '건강으로 보면 오행이 고르게 퍼져 크게 약한 곳은 없습니다.') + ' ' + (a.season === 'winter' ? '추운 계절에 태어났으니 몸을 따뜻하게 하고 햇볕을 자주 쬐는 습관이 가장 좋은 보약입니다.' : a.season === 'summer' ? '더운 계절에 태어났으니 열을 식히고 물과 잠을 넉넉히 챙기는 습관이 가장 좋은 보약입니다.' : '무리한 날 뒤에 쉬는 날을 꼭 두는 리듬이 가장 좋은 보약입니다.');
    // 재물
    var jae = gp2(2), sik = gp2(1);
    var way = jae < 0.06 ? '재물로 보면 재성이 약해 돈을 직접 좇기보다 실력과 자격, 이름을 쌓을수록 그것이 돈으로 바뀌는 사주입니다.' : sik >= 0.1 ? '재물로 보면 재능이 돈을 낳는 구조(식상생재)라, 기술과 말, 아이디어를 상품으로 만들 때 돈이 붙습니다.' : cnt('편재') > cnt('정재') ? '재물로 보면 편재가 앞서 사업이나 거래처럼 큰 흐름을 굴려서 버는 방식이 잘 맞습니다.' : '재물로 보면 정재가 앞서 월급과 꾸준한 저축처럼 차곡차곡 쌓는 방식이 잘 맞습니다.';
    var cap = a.gg ? ' 다만 내 힘과 형제·동료의 기운(비겁)은 넉넉한데 재물의 자리가 작은 짜임(군겁쟁재)' + (a.gg.strong ? '이라, 들어온 돈을 여러 사람이 나눠 갖게 되기 쉽습니다. ' : '의 결이 있어, 돈이 얽힌 관계는 한 번 더 살피면 좋습니다. ') + (a.gg.strong ? '동업이나 보증, 지인과의 돈거래는 몫과 기한을 처음부터 문서로 정해 두고, 모은 돈은 따로 묶어 두면 지키는 힘이 커집니다.' : '다행히 ' + (a.gg.ease[0].indexOf('식상') === 0 ? '재능을 돈으로 바꾸는 길(식상)' : '나를 다잡아 주는 규칙과 책임(관성)') + '이 있어 다툼보다 나눔으로 흐르기 쉬우니, 그 길을 넓혀 두면 좋습니다.') : S2.lv <= 1 && jae >= 0.25 ? ' 다만 재물이 크고 내 힘이 약한 편(재다신약)이라, 큰돈일수록 혼자 쥐기보다 믿을 사람과 나눠 관리할 때 더 많이 남습니다.' : S2.lv >= 3 && jae >= 0.1 ? ' 내 힘이 튼튼해 들어온 재물을 지켜 내는 힘도 있습니다.' : S2.lv >= 3 ? ' 힘은 넉넉한데 재물의 자리가 작아 몫을 나눠 갖게 되기 쉬우니, 계약과 몫은 처음부터 분명히 해 두세요.' : '';
    var wd = dys.filter(function (x) { return x.age >= 20 && x.age < 70 && (x.g.indexOf(2) >= 0 || x.g.indexOf(1) >= 0) && x.v > 0.05; }).sort(function (x, y) { return y.v - x.v; }).slice(0, 2).sort(function (x, y) { return x.age - y.age; });
    var wtxt = wd.length ? ' 돈이 모이기 좋은 때는 ' + wd.map(ageTxt).join(', ') + '입니다.' : '';
    // 대운의 큰 흐름
    var dz = dys.filter(function (x) { return x.age >= 15 && x.age < 70; }), best = dz.slice().sort(function (x, y) { return y.v - x.v; })[0], worst = dz.slice().sort(function (x, y) { return x.v - y.v; })[0];
    var life = best ? '인생 전체로 보면 ' + ageTxt(best) + pp('운', '이', '가') + ' 가장 힘이 실리는 전성기입니다.' + (worst && worst !== best && worst.v < 0 ? ' 반대로 ' + ageTxt(worst) + '은 속도를 줄이고 내실을 다지며 쉬어 갈 시기입니다.' : '') : '';
    // 직업 성향
    var org = a.gs[3] + a.gs[4], ind = a.gs[0] + a.gs[1];
    var jobT = org > ind * 1.3 ? '관성과 인성이 받쳐 주는 조직형이라, 체계 있는 조직 안에서 한 단계씩 올라갈 때 능력이 가장 잘 드러납니다.' : ind > org * 1.3 ? '비겁과 식상이 강한 독립형이라, 남이 정한 규칙보다 내 이름과 재량으로 일할 때 빛납니다.' : '조직형과 독립형의 결이 섞여 있어, 조직 안에서 내 전문 영역을 맡거나 자격을 갖춘 전문가로 일하는 방식이 잘 맞습니다.';
    // 연애·결혼: 일지(배우자 자리)
    var SPC = { 비견: '친구처럼 편하고 대등한', 겁재: '활달하고 승부욕 있는', 식신: '다정하고 생활을 즐길 줄 아는', 상관: '재치 있고 표현이 분명한', 편재: '활동적이고 통이 큰', 정재: '성실하고 현실적인', 편관: '추진력 있고 카리스마 있는', 정관: '반듯하고 책임감 있는', 편인: '생각이 깊고 개성 있는', 정인: '자상하고 나를 잘 챙겨 주는' };
    var dzv = zval(a, c.day), dt = c.day.tz, spG = c.gender ? 2 : 3;
    var love = '연애와 결혼은 배우자 자리인 일지에 ' + ZHI[c.day.z] + '(' + dt + ')의 기운이 있어, ' + SPC[dt] + ' 사람과 인연이 잘 맞습니다.' + (dzv > 0.15 ? ' 이 자리가 나를 돕는 글자라 결혼 뒤 배우자의 덕을 보기 쉽습니다.' : dzv < -0.15 ? ' 다만 이 자리가 나와 결이 다른 글자라, 가까울수록 서로의 방식을 존중하는 거리가 있어야 오래 갑니다.' : '');
    if (a.rel.list.some(function (t) { return /일지/.test(t.split(':')[0]) && /충\(沖\)/.test(t.split(':')[0]); })) love += ' 배우자 자리가 충을 받고 있어 만남과 헤어짐의 속도가 빠를 수 있으니, 결정은 한 계절쯤 지켜본 뒤에 하세요.';
    if (a.gg && c.gender) love += ' 남명에서 재성은 아내의 별인데, 이 사주는 비겁이 많고 재성이 적은 짜임(군겁쟁재)' + (a.gg.strong ? '이라 형제·친구·동료의 일이 부부 사이에 끼어들기 쉽습니다.' : '의 결이 있어 형제·친구·동료의 일이 부부 사이에 끼어들지 않게 살피면 좋습니다.') + ' 돈 문제와 바깥 사람 문제는 부부가 먼저 이야기해 정하는 습관을 들이면 관계가 단단해집니다.';
    var spD = dys.filter(function (x) { return x.age >= 20 && x.age < 45 && x.g.indexOf(spG) >= 0; })[0];
    var hb = (13 - c.day.z) % 12, hy = [];
    for (var yy = thisY; hy.length < 2 && yy < thisY + 15; yy++) if ((yy - 4 + 1200) % 12 === hb) hy.push(yy);
    love += (spD ? ' 배우자를 뜻하는 ' + (c.gender ? '재성' : '관성') + pp(c.gender ? '재성' : '관성', '이', '가') + ' 들어오는 ' + ageTxt(spD) + '에 인연이 맺어지기 쉽고, ' : ' ') + '해로 보면 배우자 자리와 합이 되는 ' + hy.map(function (y) { return y + '년'; }).join('·') + '에 인연이 닿거나 관계가 깊어지기 쉽습니다.';
    // 인간관계: 귀인과 조심할 관계
    var PPL = ['뜻이 맞는 동료·친구', '후배·제자처럼 내가 이끄는 사람', '거래처·실속 있는 사람', '윗사람·조직 선배', '스승·어른처럼 나를 끌어 주는 사람'];
    var badG = a.bing.length ? a.bing[0] : a.gi;
    var ppl = '사람 운으로 보면 나를 살리는 귀인은 ' + PPL[a.yong] + '입니다. 천을귀인으로는 ' + GUIN[dg].map(function (z) { return DDI[z]; }).join('·') + ' 띠인 사람이 결정적인 순간에 손을 내밀어 주기 쉽습니다.' + (badG >= 0 && badG !== a.yong ? ' 반대로 ' + PPL[badG] + pp(PPL[badG], '과', '와') + '는 기대가 크면 실망도 커지니, 선을 분명히 하면 편합니다.' : '');
    if (a.gg) ppl += ' 비겁이 많은 사주라 주변에 사람은 많지만, 돈이 얽히면 가까운 사이일수록 서운함이 생기기 쉽습니다. 마음은 나누되 돈거래는 선을 그어 두면 좋은 인연을 오래 지킬 수 있습니다.';
    // 단락에 녹이기
    var byH = function (h) { return st.filter(function (x) { return x.h === h; })[0]; };
    byH('오행의 짜임').t += ' ' + hs2;
    st.push({ h: '재물의 흐름', t: way.replace(/^재물로 보면 /, '') + cap + wtxt });
    st.push({ h: '일과 적성', t: '타고난 결로는 ' + JOB_G[a.yong] + ' 쪽에서 운이 잘 붙습니다. 일하는 방식은 ' + jobT });
    st.push({ h: '사람과 귀인', t: ppl.replace(/^사람 운으로 보면 /, '') });
    (function () {
      var H = shinsalHits(a, c), K = kongNatal(a, c), tx = [];
      H.slice(0, 3).forEach(function (x) { tx.push(x.pos.join('·') + '의 ' + x.k + '(' + SHS[x.k].e + ')' + pp(SHS[x.k].e, '은', '는') + ' ' + SHS[x.k].m.replace(/습니다$/, '다는 뜻입니다') + '.'); });
      K.hits.forEach(function (h) { tx.push(PNM[h.pos] + ' ' + ZHI[h.z] + pp(ZKO[h.z], '은', '는') + ' 공망' + (h.hae.length ? '이지만 원국 안에서 풀려 있어 크게 비지 않습니다.' : h.v > 0.1 ? '이라 ' + KONG_DOM[h.pos] + '에서 바라는 만큼 채워지지 않기 쉬우니, 그 글자가 운에서 올 때를 기다려 매듭지으면 좋습니다.' : h.v < -0.1 ? '이라 꺼리는 기운이 비어 있어 ' + KONG_DOM[h.pos] + '의 부담이 오히려 가볍습니다.' : '이라 ' + KONG_DOM[h.pos] + '의 일은 욕심보다 마음을 채우는 쪽으로 흐르기 쉽습니다.')); });
      if (tx.length) st.push({ h: '타고난 별과 비어 있는 자리', t: tx.join(' ') });
      var J = jcsStruct(a, c)[0].split('\n')[0].replace(/^[^:]+: /, '');
      st.push({ h: '기운이 흘러가는 길', t: '적천수의 원류(源流)로 보면, ' + J });
    })();
    st.push({ h: '연애와 결혼', t: love.replace(/^연애와 결혼은 /, '') });
    st.push({ h: '인생의 흐름', t: life + (now ? ' ' + (now.dae ? '지금 지나고 있는 ' + now.dae.gz + ' 대운은 ' + (dv > 0.15 ? '순풍이 부는 10년이라, 계획해 둔 일을 넓혀 가기 좋은 때입니다.' : dv < -0.15 ? '내실을 다지는 10년이라, 확장보다 실력과 자산을 다져 두면 다음 대운에서 크게 쓰입니다.' : '큰 기복이 없는 10년이라, 세운의 좋은 해를 기회로 삼으면 됩니다.') + ' ' : '') + '올해 ' + now.se.gz + '년은 ' + (sv > 0.15 ? '용신을 돕는 해라 미뤄 둔 시도를 꺼내 보기 좋습니다.' : sv < -0.15 ? '조심스럽게 다지며 지나갈 해입니다.' : '평이한 해라 기반을 다지는 데 쓰면 좋습니다.') : '') + ' 이 사주는 ' + (rs >= 5 ? '넘어져도 금방 다시 일어서는 오뚝이형' : rs >= 3 ? '휘어지되 부러지지 않는 대나무형' : '섬세해서 큰 일 뒤에는 쉬어 가야 하는 유리컵형') + '이니, ' + (rs >= 5 ? '두려워하지 말고 여러 번 시도하는 쪽이 이롭습니다.' : rs >= 3 ? '흐름이 차분한 시기에는 쉬어 가는 구간을 미리 두면 오래 갑니다.' : '한 번에 크게 걸기보다 나누어 쌓아 가는 쪽이 이롭습니다.') + ' 같은 사주라도 어떤 환경에서 어떤 선택을 하느냐에 따라 전혀 다르게 펼쳐지니, 이 풀이는 정해진 운명이 아니라 내 기운을 쓰는 지도로 삼으시면 됩니다.' });
    // 더 자세한 풀이: 네 기둥, 글자끼리의 관계, 십성의 짜임, 용신의 자리, 대운 10년씩
    var TGD = { 비견: '나와 대등한 동료의 기운', 겁재: '경쟁하고 승부하는 기운', 식신: '먹고 즐기며 만들어 내는 재주', 상관: '말과 표현, 틀을 깨는 기운', 편재: '크게 벌고 넓게 움직이는 기운', 정재: '꾸준히 모으는 살림의 기운', 편관: '어려움을 이겨 내는 도전의 기운', 정관: '규칙과 명예, 책임의 기운', 편인: '직관과 독특한 생각의 기운', 정인: '배움과 보살핌의 기운' };
    var PIL = [['년주', c.year, '어린 시절과 집안, 바깥 세상과의 첫 인연', '대략 열다섯 살까지'], ['월주', c.month, '부모·형제와 사회생활의 자리', '청년기'], ['일주', c.day, '나 자신과 배우자의 자리', '중년기'], ['시주', c.time, '자녀와 아랫사람, 일의 결실', '말년']].filter(function (x) { return x[1]; });
    var fitT = function (v) { return v > 0.25 ? '이 기둥은 나를 돕는 글자라 이 시기와 이 관계에서 힘을 얻기 쉽습니다.' : v < -0.25 ? '이 기둥은 나와 결이 맞지 않는 글자라 이 시기와 이 관계에서 애쓸 일이 많기 쉽습니다.' : '이 기둥은 좋고 나쁨이 크지 않아 쓰기 나름입니다.'; };
    var pilT = PIL.map(function (x) {
      var p = x[1], isDay = x[0] === '일주', v = isDay ? zval(a, p) : pv(p);
      return x[0] + ' ' + p.gz + pp('자축인묘진사오미신유술해'[p.z], '은', '는') + ' ' + x[2] + '이며, 삶의 흐름으로는 ' + x[3] + '에 해당합니다. ' + (isDay ? '내가 앉은 자리에 ' + p.tz + ', 곧 ' + TGD[p.tz] + pp(TGD[p.tz], '이', '가') + ' 있습니다. ' : '위에는 ' + p.tg + '(' + TGD[p.tg] + '), 아래에는 ' + p.tz + '(' + TGD[p.tz] + ')' + pp(p.tz, '이', '가') + ' 놓였습니다. ') + fitT(v);
    });
    var relT = a.rel.list.slice(0, 5).map(function (t) {
      var hd = t.split(': ')[0], body = (t.split(': ').slice(1).join(': ') || '').split('\n')[0];
      var m = hd.match(/^원국 (\S+) (\S+) ↔ (\S+) (\S+) · (.+)$/);
      var rd = function (pos, ch) { return pos.slice(-1) === '간' ? GK[GAN.indexOf(ch)] : '자축인묘진사오미신유술해'[ZHI.indexOf(ch)]; };
      var hs = function (k) { var q = k.split(' → '); return q.length < 2 ? null : [q[0], q[1]]; };
      if (m) { var h5 = hs(m[5]); return m[1] + ' ' + m[2] + pp(rd(m[1], m[2]), '과', '와') + ' ' + m[3] + ' ' + m[4] + pp(rd(m[3], m[4]), '은', '는') + ' ' + (h5 ? h5[0] + ' 관계로, 합하면 ' + h5[1] + ' 기운이 됩니다. ' : m[5] + ' 관계입니다. ') + body; }
      var hh = hs(hd); return hh ? '원국에 ' + hh[0] + '이' + ' 있어 ' + hh[1] + ' 기운으로 모입니다. ' + body : '원국에 ' + hd + '이 있습니다. ' + body;
    });
    if (!relT.length) relT.push('원국 글자끼리 크게 합하거나 부딪치는 관계가 없어, 기운이 서로 방해 없이 제 역할을 하는 편입니다.');
    var GMANY = ['동료와 형제의 기운이 많아 자존심과 독립심이 강하고, 남의 지시보다 내 방식으로 움직이려 합니다. 일에서는 내 몫을 분명히 할 때, 관계에서는 경쟁보다 협력을 택할 때 잘 풀립니다.', '표현과 재능의 기운이 많아 말과 손재주가 뛰어나고 하고 싶은 것이 많습니다. 일에서는 만들어 내고 보여 주는 일이 맞고, 관계에서는 말이 앞서지 않게 조절하면 좋습니다.', '돈과 현실의 기운이 많아 계산이 빠르고 실속을 잘 챙깁니다. 일에서는 성과가 숫자로 드러나는 일이 맞고, 관계에서는 손익보다 마음을 먼저 보이면 더 깊어집니다.', '직장과 규칙의 기운이 많아 책임감이 강하고 체면과 평판을 중시합니다. 일에서는 조직과 제도 안에서 인정받기 쉽고, 관계에서는 스스로를 너무 몰아붙이지 않는 것이 과제입니다.', '배움과 도움의 기운이 많아 생각이 깊고 공부와 자격에 강합니다. 일에서는 전문 지식이 무기가 되고, 관계에서는 생각만 하다 늦어지지 않게 먼저 움직이면 좋습니다.'];
    var GNONE = ['동료의 기운이 거의 없어 혼자 버티는 일이 많으니, 믿을 동료를 곁에 두면 힘이 납니다.', '표현의 기운이 거의 없어 속마음을 말로 꺼내는 데 시간이 걸리니, 글이나 기록으로 표현하는 습관이 도움이 됩니다.', '돈의 기운이 거의 없어 재물에 대한 감각보다 명분과 실력을 앞세우니, 돈 관리는 제도나 전문가의 도움을 받으면 좋습니다.', '규칙의 기운이 거의 없어 자유롭지만 스스로 틀을 세우기 어려우니, 마감과 약속을 바깥에 정해 두면 좋습니다.', '배움과 도움의 기운이 거의 없어 혼자 몸으로 부대끼며 익히는 편이니, 스승이나 멘토를 일부러 찾으면 길이 빨라집니다.'];
    var gpp = a.gs.map(function (v) { return v / a.total; });
    var sipT = gpp.map(function (v, g) { return v >= 0.3 ? G_TH[g].slice(0, 2) + '이 ' + Math.round(v * 100) + '%로 많습니다. ' + GMANY[g] : null; }).filter(Boolean).concat(gpp.map(function (v, g) { return v < 0.05 ? G_TH[g].slice(0, 2) + '은 ' + Math.round(v * 100) + '%로 거의 없습니다. ' + GNONE[g] : null; }).filter(Boolean));
    if (!sipT.length) sipT.push('어느 십성도 지나치게 많거나 비지 않아, 성격과 일, 관계가 한쪽으로 치우치지 않는 고른 구성입니다.');
    var yRoots = [c.year, c.month, c.day, c.time].filter(Boolean).map(function (p) { return [ZHI[p.z], stg(a.yStem, p.z), STG_W[stg(a.yStem, p.z)]]; }).sort(function (x, y) { return y[2] - x[2]; });
    var yPos = [['년간', c.year], ['월간', c.month], ['시간', c.time]].filter(function (x) { return x[1] && el(x[1].g) === el(a.yStem); }).map(function (x) { return x[0] + ' ' + GAN[x[1].g]; });
    var ySent = '용신 ' + GAN[a.yStem] + pp(GK[a.yStem], '은', '는') + ' ' + (yPos.length ? '원국의 ' + yPos.join('·') + '에 같은 기운으로 드러나 있고, ' : '원국 천간에는 드러나 있지 않고, ') + '지지에서는 ' + yRoots[0][0] + '에서 ' + yRoots[0][1] + (yRoots[0][2] >= 0.4 ? '이라 뿌리가 튼튼합니다.' : yRoots[0][2] >= 0 ? '이라 뿌리가 약한 편입니다.' : '일 만큼 뿌리가 없어, 운에서 뿌리가 되는 지지가 올 때 비로소 힘을 씁니다.');
    var curD = now && now.dae ? now.dae.gz : '';
    var daeT = (c.daYun || []).map(function (x) { return { p: x.p, age: x.y - byear, v: pvU(x.p) }; }).filter(function (x) { return x.age < 100; }).map(function (x) {
      var g1 = groupOf(x.p.tg), g2 = groupOf(x.p.tz);
      return x.age + '~' + (x.age + 9) + '세 ' + x.p.gz + (x.p.gz === curD ? ' (지금)' : '') + ' · ' + (x.v > 0.15 ? '순풍이 부는 10년' : x.v < -0.15 ? '내실을 다지는 10년' : '무난한 10년') + '으로, ' + G_EASY[g1] + (g2 !== g1 ? pp(G_EASY[g1], '과', '와') + ' ' + G_EASY[g2] : '') + '의 일이 중심이 됩니다.';
    });
    var ins = function (afterH, item) { var i = st.findIndex(function (x) { return x.h === afterH; }); st.splice(i + 1, 0, item); };
    ins('타고난 성향', { h: '글자끼리의 관계', t: relT.join(' ') });
    ins('오행의 짜임', { h: '십성의 짜임', t: sipT.join(' ') });
    byH('이 사주의 열쇠').t += ' ' + ySent;
    ins('연애와 결혼', { h: '대운으로 본 10년씩', list: daeT, t: '' });
    var gyS = gyeokStory(a, c); if (gyS) ins('십성의 짜임', gyS);
    // 인생의 흐름: 0~100세 대운 타임라인과 시기별 풀이
    var flowC = function (v) { return v > 0.15 ? 'g' : v < -0.15 ? 'b' : 'n'; };
    var tl = (c.daYun || []).map(function (x) { return { from: x.y - byear, gz: x.p.gz, p: x.p, v: pvU(x.p) }; }).filter(function (x) { return x.from < 100 && x.from + 10 > 0; });
    tl.forEach(function (x, i) { x.to = Math.min(99, (tl[i + 1] ? tl[i + 1].from : x.from + 10) - 1); x.c = flowC(x.v); x.cur = x.gz === curD; });
    var pk = tl.filter(function (x) { return x.from >= 10 && x.from < 80 && x.v > 0.05; }).sort(function (x, y) { return y.v - x.v; })[0];
    if (pk) pk.peak = true;
    if (tl.length && tl[0].from > 0) tl.unshift({ from: 0, to: tl[0].from - 1, gz: c.month.gz, p: c.month, v: 0, c: 'pre', pre: true });
    var POS = [['년지', c.year, '집안과 바깥 관계'], ['월지', c.month, '직장과 부모'], ['일지', c.day, '나 자신과 배우자'], ['시지', c.time, '자녀와 일의 결실']].filter(function (x) { return x[1]; });
    var whyD = function (x) {
      var r = [], sg = groupOf(x.p.tg), sr = a.role[sg];
      r.push(el(x.p.g) === yE ? '천간에 열쇠인 ' + EH[yE] + '(' + E_KO[yE] + ') 기운이 직접 들어오고' : sr > 0 ? '천간 ' + x.gz[0] + pp(GK[x.p.g], '이', '가') + ' 나를 돕는 ' + G_EASY[sg] + '의 기운이고' : sr < 0 ? '천간 ' + x.gz[0] + pp(GK[x.p.g], '은', '는') + ' 원국과 결이 달라 한 번 더 살펴 쓸 ' + G_EASY[sg] + '의 기운이고' : '천간 ' + x.gz[0] + pp(GK[x.p.g], '은', '는') + ' 중간 성격의 ' + G_EASY[sg] + ' 기운이고');
      var z = x.p.z, zk = '자축인묘진사오미신유술해'[z], rel = null;
      POS.forEach(function (q) { if (rel) return; var nz = q[1].z; if (Math.abs(nz - z) === 6) rel = ['충', q]; else if ((nz + z) % 12 === 1) rel = ['합', q]; });
      var brk = a.rel.formed.filter(function (f) { return f.m.some(function (m) { return Math.abs(m - z) === 6; }) && a.role[grp(dg, f.e)] < 0; })[0];
      if (brk) r.push('지지 ' + x.gz[1] + pp(zk, '이', '가') + ' 원국에 뭉친 ' + EH[brk.e] + '국을 흔들어 풀어 주어 막혀 있던 기운이 트입니다');
      else if (rel && rel[0] === '충') r.push('지지 ' + x.gz[1] + pp(zk, '이', '가') + ' 원국 ' + rel[1][0] + ' ' + ZHI[rel[1][1].z] + pp('자축인묘진사오미신유술해'[rel[1][1].z], '과', '와') + ' 충하여 ' + rel[1][2] + ' 쪽에 이동과 변화가 많아집니다');
      else if (rel) r.push('지지 ' + x.gz[1] + pp(zk, '이', '가') + ' 원국 ' + rel[1][0] + ' ' + ZHI[rel[1][1].z] + pp('자축인묘진사오미신유술해'[rel[1][1].z], '과', '와') + ' 합하여 ' + '木火土金水'[yukE(z, rel[1][1].z)] + '(' + GROUP[grp(dg, yukE(z, rel[1][1].z))] + ') 기운이 되니, ' + rel[1][2] + ' 쪽에서 손발이 잘 맞습니다');
      else r.push('지지 ' + x.gz[1] + pp(zk, '은', '는') + ' ' + (zval(a, x.p) > 0.15 ? '계절의 균형을 맞춰 주는 글자입니다' : zval(a, x.p) < -0.15 ? '원국의 치우침을 조금 더 키우는 글자입니다' : '원국과 크게 얽히지 않는 글자입니다'));
      return r.join(', ') + '.';
    };
    var STG5 = [['초년', 0, 19, ['공부와 재능을 마음껏 넓히기 좋습니다', '기초 체력과 공부 습관을 차분히 다지는 때로 쓰면 좋습니다']], ['청년', 20, 34, ['도전과 경험을 넓혀 자리를 잡기 좋습니다', '실력과 자격을 쌓아 두면 다음 시기에 크게 쓰입니다']], ['중년', 35, 49, ['일과 재물을 크게 키우기 좋습니다', '지출을 다듬고 건강과 가정을 먼저 돌보면 좋습니다']], ['장년', 50, 64, ['쌓아 온 것을 거두고 이름을 남기기 좋습니다', '자산을 지키고 몸을 아끼며 다음을 준비하면 좋습니다']], ['노년', 65, 99, ['배운 것을 나누고 여유를 누리기 좋습니다', '건강 습관과 가까운 관계를 지키는 데 마음을 쓰면 좋습니다']]];
    var FLW = { g: '순풍이 부는 흐름', n: '큰 기복 없이 이어지는 흐름', b: '내실을 다지는 흐름' };
    var stages = STG5.map(function (sg) {
      var mem = tl.filter(function (x) { return !x.pre && x.from <= sg[2] && x.to >= sg[1]; });
      if (!mem.length) return { h: sg[0] + ' · ' + sg[1] + '~' + sg[2] + '세', t: '아직 대운이 들기 전으로, 태어난 달(월주 ' + c.month.gz + ')의 기운 속에서 자라는 시기입니다. ' + sg[3][1] + '.' };
      var w = 0, sv = 0; mem.forEach(function (x) { var yrs = Math.min(x.to, sg[2]) - Math.max(x.from, sg[1]) + 1; w += yrs; sv += yrs * x.v; });
      var av = sv / w, fc = flowC(av), mixed = mem.some(function (x) { return x.c === 'g'; }) && mem.some(function (x) { return x.c === 'b'; });
      var key = mem.slice().sort(function (x, y) { return Math.abs(y.v) - Math.abs(x.v); })[0];
      var gs3 = [], gg = []; mem.forEach(function (x) { [groupOf(x.p.tg), groupOf(x.p.tz)].forEach(function (g) { if (gg.indexOf(g) < 0) gg.push(g); }); });
      var t = mem.map(function (x) { return x.gz; }).join('·') + ' 대운이 이어지는 시기로, ' + (mixed ? '앞뒤의 결이 달라지는 흐름' : FLW[fc]) + '입니다. 주로 ' + gg.slice(0, 2).map(function (g) { return G_EASY[g]; }).join('과 ') + '의 일이 중심이 됩니다. ';
      t += key.gz + ' 대운을 보면 ' + whyD(key) + ' ';
      t += (av > 0.05 ? sg[3][0] : sg[3][1]) + '.';
      if (mem.some(function (x) { return x.peak; })) t += ' 이 사주의 전성기가 이 시기에 들어 있습니다.';
      if (thisY - byear >= sg[1] && thisY - byear <= sg[2]) t += ' 지금 이 시기를 지나고 있습니다.';
      return { h: sg[0] + ' · ' + sg[1] + '~' + sg[2] + '세', t: t };
    });
    var turns = [];
    for (var ti = 1; ti < tl.length; ti++) { var A0 = tl[ti - 1], B0 = tl[ti]; if (A0.pre || B0.from >= 95) continue; if (Math.abs(B0.v - A0.v) > 0.35 && A0.c !== B0.c) turns.push({ age: B0.from, up: B0.v > A0.v, a: A0.gz, b: B0.gz, d: Math.abs(B0.v - A0.v) }); }
    turns = turns.sort(function (x, y) { return y.d - x.d; }).slice(0, 2).sort(function (x, y) { return x.age - y.age; });
    var lifeHead = (pk ? '그림에서 보듯 전성기는 ' + pk.from + '~' + pk.to + '세(' + pk.gz + ' 대운)입니다.' : '그림에서 보듯 어느 한 시기에 크게 몰리지 않고 고르게 이어지는 삶입니다.') + (turns.length ? ' 큰 전환점은 ' + turns.map(function (x) { return x.age + '세 무렵 ' + x.a + '에서 ' + x.b + ' 대운으로 넘어갈 때'; }).join(', 그리고 ') + '로, 이때 흐름이 ' + turns.map(function (x) { return x.up ? '밝아지고' : '차분해지고'; }).join(' 다시 ') + ' 삶의 무게중심이 옮겨 갑니다.' : '');
    var lifeIt = byH('인생의 흐름');
    lifeIt.t = lifeIt.t.replace(life, '').trim();
    lifeIt.lead = lifeHead; lifeIt.tl = tl.map(function (x) { return { from: x.from, to: x.to, gz: x.gz, c: x.c, cur: !!x.cur, peak: !!x.peak, pre: !!x.pre }; }); lifeIt.stages = stages;
    // 한눈에 보기
    var curB = tl.filter(function (x) { return x.cur; })[0];
    // 저장된 관계에 맞춘 풀이(본인 기준)
    var top5 = [0, 1, 2, 3, 4].sort(function (x, y) { return a.gs[y] - a.gs[x]; })[0];
    var STUDY = ['친구와 함께 경쟁하며 배우는', '직접 만들고 말해 보며 익히는 실습·발표 위주의', '목표와 보상이 분명한', '규칙과 일정이 분명한 환경에서 차근차근 쌓는', '한 가지를 깊이 파고드는'];
    var VALUE = ['자기 방식과 대등한 관계', '표현과 즐거움', '현실적인 안정과 실속', '책임과 약속', '이해받는 마음과 배움'];
    var relT = '';
    if (rel === 'child') relT = G_EASY[top5] + '의 기운이 가장 강한 아이라, ' + STUDY[top5] + ' 공부 방식이 잘 맞습니다. 열쇠 기운이 ' + EH[yE] + '(' + E_KO[yE] + ')이니 ' + ENV[yE] + '을 만들어 주면 아이의 기운이 잘 살아납니다. ' + (a.str.lv <= 1 ? '주변의 도움 속에서 힘을 내는 아이라 칭찬과 지지가 가장 좋은 거름입니다.' : a.str.lv >= 3 ? '스스로 하려는 힘이 큰 아이라 선택권을 주고 결과를 함께 돌아봐 주면 좋습니다.' : '균형이 잡힌 아이라 스스로 정한 작은 목표를 이뤄 가는 경험을 쌓게 해 주면 좋습니다.');
    else if (rel === 'spouse') relT = '이 사람은 ' + VALUE[top5] + pp(VALUE[top5], '을', '를') + ' 가장 중요하게 여깁니다. ' + (a.str.lv >= 3 ? '자기 힘이 넉넉해 스스로 결정하고 싶어 하니, 결정은 함께하되 실행은 맡겨 주면 편안해합니다.' : a.str.lv <= 1 ? '주변의 지지 속에서 힘을 내는 사람이라, 작은 일에도 믿어 주고 응원해 주는 말이 큰 힘이 됩니다.' : '스스로의 균형을 잘 지키는 사람이라, 서로의 시간을 존중해 주면 관계가 오래 편안합니다.') + ' 열쇠 기운이 ' + EH[yE] + '(' + E_KO[yE] + ')이니 ' + ENV[yE] + '을 함께 만들어 가면 좋습니다.';
    else if (rel === 'parent') relT = '부모님은 ' + VALUE[top5] + pp(VALUE[top5], '을', '를') + ' 가장 중요하게 여기십니다. ' + hs2.replace(/^건강으로 보면 /, '건강은 ') + ' 지금의 대운이 ' + (dv > 0.15 ? '순풍이 부는 때라 새로 시작하시는 일을 응원해 드리면 좋습니다.' : dv < -0.15 ? '내실을 다지는 때라 무리한 일은 줄이시도록 곁에서 살펴 드리면 좋습니다.' : '큰 기복 없는 때라 편안한 일상을 함께 지켜 드리면 좋습니다.');
    else if (rel === 'sib' || rel === 'kin' || rel === 'friend') relT = '이 사람은 ' + VALUE[top5] + pp(VALUE[top5], '을', '를') + ' 가장 중요하게 여깁니다. ' + (a.str.lv >= 3 ? '자기 주장이 분명해 의견을 먼저 물어봐 주면 관계가 편해집니다.' : a.str.lv <= 1 ? '정이 많고 주변에 기대는 편이라 먼저 안부를 건네면 큰 힘이 됩니다.' : '무난하고 균형 잡힌 사람이라 오래 편하게 이어 가기 좋습니다.');
    else if (rel === 'work') relT = jobT.replace(/^관성과 인성이 받쳐 주는 /, '관성과 인성이 받쳐 주는 ') + ' 이 사람은 ' + VALUE[top5] + pp(VALUE[top5], '을', '를') + ' 중요하게 여기니, 일을 나눌 때 그 점을 존중해 주면 손발이 잘 맞습니다.';
    if (relT) st.splice(1, 0, { h: REL_NM[rel] + pp(REL_NM[rel], '으로', '로') + ' 보면', t: relT });
    out.glance = [
      GAN[dg] + EH[dE] + ' 일간, ' + a.str.head + '(' + a.str.name.slice(3, 5) + ') 사주로 ' + a.gyeok + '의 틀을 타고났습니다.',
      '열쇠는 ' + EH[yE] + '(' + E_KO[yE] + ') 기운이라, ' + (gStem.length ? gStem.slice(0, 3).join('·') + ' 같은 글자가 들어올 때' : '이 기운이 들어올 때') + ' 일이 잘 풀립니다.',
      (pk ? '전성기는 ' + pk.from + '~' + pk.to + '세(' + pk.gz + ' 대운)이고' : '큰 기복 없이 고르게 이어지는 삶이고') + (curB ? ', 지금은 ' + curB.gz + ' 대운으로 ' + FLW[curB.c === 'pre' ? 'n' : curB.c].replace('흐름', '10년') + '입니다.' : '입니다.'),
      '일은 ' + JOB_G[a.yong].split(', ').slice(0, 3).join(', ') + ' 쪽에서 운이 잘 붙습니다.'
    ];
    out.story = st;
    out.summary = o5;
    out.career = careerTxt(a, c);
    out.sinsal = shinsalNatal(a, c);
    out.jcs = jcsStruct(a, c);
    return out;
  }

  var DO_P = {
    비견: ['뜻이 맞는 사람과 힘을 모아 함께 움직이세요', '내 방식만 고집하지 말고 나눌 몫을 먼저 정해 두세요'],
    겁재: ['미뤄 둔 일을 과감하게 밀어붙이세요', '돈 거래와 보증은 아끼고 지출의 한도를 정해 두세요'],
    식신: ['만들고 표현하는 일을 꾸준히 이어 가세요', '늘어지지 않게 작은 목표를 정해 하나씩 끝내세요'],
    상관: ['아이디어와 재능을 밖으로 드러내 보세요', '규칙과 윗사람에 대한 불만은 말보다 글로 정리하세요'],
    편재: ['새 사람과 기회를 만나고 활동 범위를 넓히세요', '큰 지출과 투자는 범위를 정하고 한 번 더 따져 보세요'],
    정재: ['계획한 일과 살림을 차근차근 정리하세요', '작은 돈에 매달리지 말고 필요한 곳에는 쓰세요'],
    편관: ['어려운 과제에 도전하고 결단을 내리세요', '일정을 빡빡하게 잡지 말고 건강과 안전을 먼저 챙기세요'],
    정관: ['맡은 자리에서 신뢰를 쌓고 공식적인 일을 매듭지으세요', '완벽하게 하려다 굳지 않게 쉬는 시간을 확보하세요'],
    편인: ['기획, 연구, 공부에 몰입하세요', '혼자 고민을 키우지 말고 확인하고 물어보세요'],
    정인: ['배우고, 자격을 갖추고, 도움을 청하세요', '미루는 일이 쌓이지 않게 마감을 정해 두세요']
  };
  // 대운·세운·월운 한 기둥의 풀이(점수식은 day()와 같은 pval을 씁니다)
  // 운 기둥 하나와 원국의 합·충·해, 삼합·방합 완성, 원국 합국 충
  function natMeet(a, c, p, lab) {
    lab = lab || '운'; var dg = c.dayGan, zk = '자축인묘진사오미신유술해'[p.z];
    var cols = [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]].filter(function (x) { return x[1]; });
    var rl = [], rlS = [], grpR = {}, order = [];
    var add = function (key, pos, txt, sh) { if (!grpR[key]) { grpR[key] = { pos: [], doms: [], txt: txt, sh: sh }; order.push(key); } grpR[key].pos.push(pos); grpR[key].doms.push(DOM[pos]); };
    cols.forEach(function (x) {
      var q = x[1], d = Math.abs(q.g - p.g);
      if (d === 5) add('g5' + q.g, x[0], function (P, Dm) { var e = ganE(q.g, p.g); return lab + '의 ' + p.gz[0] + pp(GK[p.g], '이', '가') + ' 원국 ' + P.map(function (k) { return k + '간'; }).join('·') + ' ' + GAN[q.g] + pp(GK[q.g], '과', '와') + ' 천간합하여 ' + '木火土金水'[e] + '(' + GROUP[grp(dg, e)] + ') 기운이 되니, ' + Dm.join(', ') + ' 마음이 한쪽으로 묶이는 일이 생기기 쉽습니다.'; }, function (P) { var e = ganE(q.g, p.g); return p.gz[0] + '↔' + P.map(function (k) { return k + '간'; }).join('·') + ' ' + GAN[q.g] + ' 천간합 → ' + '木火土金水'[e] + '(' + GROUP[grp(dg, e)] + ')'; });
      else if (d === 6) add('g6' + q.g, x[0], function (P, Dm) { return lab + '의 ' + p.gz[0] + pp(GK[p.g], '이', '가') + ' 원국 ' + P.map(function (k) { return k + '간'; }).join('·') + ' ' + GAN[q.g] + pp(GK[q.g], '과', '와') + ' 천간충하니 ' + Dm.join(', ') + ' 생각이 엇갈리기 쉬워 결정은 한 번 더 살피면 좋습니다.'; }, function (P) { return p.gz[0] + '↔' + P.map(function (k) { return k + '간'; }).join('·') + ' ' + GAN[q.g] + ' 천간충'; });
    });
    cols.forEach(function (x) {
      var q = x[1], nzk = '자축인묘진사오미신유술해'[q.z];
      var hd = function (P) { return lab + '의 ' + p.gz[1] + pp(zk, '이', '가') + ' 원국 ' + P.map(function (k) { return PNM[k]; }).join('·') + ' ' + ZHI[q.z] + pp(nzk, '과', '와'); };
      if (Math.abs(q.z - p.z) === 6) add('z6' + q.z, x[0], function (P, Dm) { return hd(P) + ' 충하니 ' + Dm.join(', ') + ' 이동과 변화가 생기기 쉬워 일정에 여유를 두면 좋습니다.'; }, function (P) { return p.gz[1] + '↔' + P.map(function (k) { return PNM[k]; }).join('·') + ' ' + ZHI[q.z] + ' 충'; });
      else if ((q.z + p.z) % 12 === 1) add('z1' + q.z, x[0], function (P, Dm) { var e2 = yukE(q.z, p.z); return hd(P) + ' 육합하여 ' + '木火土金水'[e2] + '(' + GROUP[grp(dg, e2)] + ') 기운이 되니, ' + Dm.join(', ') + ' 손발이 잘 맞습니다.'; }, function (P) { var e2 = yukE(q.z, p.z); return p.gz[1] + '↔' + P.map(function (k) { return PNM[k]; }).join('·') + ' ' + ZHI[q.z] + ' 육합 → ' + '木火土金水'[e2] + '(' + GROUP[grp(dg, e2)] + ')'; });
      else if ((q.z + p.z) % 12 === 7) add('z7' + q.z, x[0], function (P, Dm) { return hd(P) + ' 해(害)가 되니 ' + Dm.join(', ') + ' 생기는 작은 서운함은 그때그때 풀면 좋습니다.'; }, function (P) { return p.gz[1] + '↔' + P.map(function (k) { return PNM[k]; }).join('·') + ' ' + ZHI[q.z] + ' 해'; });
    });
    order.forEach(function (k) { var g = grpR[k]; rl.push(g.txt(g.pos, g.doms)); rlS.push(g.sh(g.pos)); });
    var zl = cols.map(function (x) { return x[1].z; });
    SAMHAP.concat(BANGHAP).forEach(function (h) {
      var mem = h.slice(0, 3); if (mem.indexOf(p.z) < 0 || zl.indexOf(p.z) >= 0) return;
      var oth = mem.filter(function (m) { return m !== p.z; });
      if (!oth.every(function (m) { return zl.indexOf(m) >= 0; })) return;
      var r1 = a.role[grp(dg, h[3])], nm = SAMHAP.indexOf(h) >= 0 ? '삼합' : '방합';
      rlS.push(mem.map(zs).join('') + ' ' + nm + ' → ' + '木火土金水'[h[3]] + '국(' + GROUP[grp(dg, h[3])] + ')');
      rl.push(lab + '의 ' + p.gz[1] + pp(zk, '이', '가') + ' 원국과 ' + mem.map(zs).join('') + ' ' + nm + '을 이루어 ' + '木火土金水'[h[3]] + '국(' + GROUP[grp(dg, h[3])] + ')으로 모입니다. ' + (r1 > 0 ? '필요한 기운이 크게 모이니 중요한 일을 이때 추진하세요.' : r1 < 0 ? '한쪽 기운이 몰리니 무리한 확장은 아끼세요.' : '모인 기운을 차분히 쓰면 좋습니다.'));
    });
    a.rel.formed.forEach(function (f) {
      if (!f.m.some(function (m) { return Math.abs(m - p.z) === 6; })) return;
      var r0 = a.role[grp(dg, f.e)];
      rlS.push(p.gz[1] + pp(zk, '이', '가') + ' ' + f.m.map(zs).join('') + ' ' + '木火土金水'[f.e] + '국을 충(' + (r0 < 0 ? '막힌 기운이 풀림' : r0 > 0 ? '모인 힘이 흩어짐' : '흐름이 바뀜') + ')');
      rl.push(lab + '의 ' + p.gz[1] + pp(zk, '이', '가') + ' 원국에 뭉친 ' + f.m.map(zs).join('') + ' ' + '木火土金水'[f.e] + '국을 충으로 흔듭니다. ' + (r0 < 0 ? '기신 쪽으로 묶였던 기운이 풀려 막힌 일이 트이기 쉽습니다.' : r0 > 0 ? '용신 쪽으로 모인 힘이 흩어지기 쉬우니 가진 것을 지키세요.' : '흐름이 바뀌는 계기가 됩니다.'));
    });
    return { rl: rl, rlS: rlS };
  }
  function period(a, c, kind, p, opt) {
    opt = opt || {};
    if (!p) return null;
    var dg = c.dayGan, v = pval(a, p), vs = vS(a, p), vz = vZ(a, p), gS = groupOf(p.tg), gZ = groupOf(p.tz);
    var YR = kind === '세운' || kind === '년운', U = kind === '대운' ? '10년' : YR ? '해' : '달', TH = kind === '대운' ? '이 10년' : YR ? '이 해' : '이달';
    var gr = grade(v), zk = '자축인묘진사오미신유술해'[p.z];
    var mood = v >= 0.35 ? '순풍이 부는 ' + U : v >= 0.12 ? '힘이 붙는 ' + U : v > -0.12 ? '큰 기복 없는 ' + U : v > -0.35 ? '숨을 고르며 다지는 ' + U : '내실을 다지는 ' + U;
    var theme = G_EASY[gS] + (gZ !== gS ? pp(G_EASY[gS], '과', '와') + ' ' + G_EASY[gZ] : '');
    var head = kind + ' ' + p.gz + pp(zk, '은', '는') + ' ' + mood + '입니다. ' + theme + '의 일이 중심이 됩니다.';
    var story = [];
    var t1 = TH + '의 천간 ' + p.gz[0] + pp(GK[p.g], '은', '는') + ' ' + p.tg + '(' + TGH[p.tg] + ')' + pp(p.tg, '으로', '로') + ' ' + (vs > 0.15 ? KW[p.tg][0] + '의 기운이 살아납니다.' : vs < -0.15 ? KW[p.tg][1] + ' 쪽으로 기울기 쉬운 기운입니다.' : KW[p.tg][0] + '의 기운이 무난하게 작용합니다.') + ' ';
    t1 += '지지 ' + p.gz[1] + pp(zk, '은', '는') + ' ' + p.tz + '(' + TGH[p.tz] + ')' + pp(p.tz, '으로', '로') + ' ' + (vz > 0.15 ? '바탕을 받쳐 주어 ' + KW[p.tz][0] + pp(KW[p.tz][0], '이', '가') + ' 힘을 얻습니다.' : vz < -0.15 ? '바탕에서 ' + KW[p.tz][1] + pp(KW[p.tz][1], '이', '가') + ' 드러나기 쉽습니다.' : '바탕에서 크게 치우치지 않습니다.');
    var RI = rootInfo(a, p);
    t1 += ' 지지 ' + p.gz[1] + ' 속에는 ' + hideTxt(a, p.z) + pp(hideTxt(a, p.z).slice(-1), '이', '가') + ' 들어 있습니다.';
    if (RI.tc.length) t1 += ' 천간 ' + p.gz[0] + pp(GK[p.g], '은', '는') + ' 원국 ' + RI.tc.join('·') + ' 속에 숨어 있던 글자가 운에서 드러난 것(透清)이라, ' + (vs > 0 ? '원국이 품고 있던 좋은 기운이 이때 제 쓰임을 얻습니다.' : '원국 속에 잠겨 있던 부담이 이때 겉으로 드러나기 쉽습니다.');
    else if (!RI.root) t1 += ' 천간 ' + p.gz[0] + pp(GK[p.g], '은', '는') + ' 원국과 이 운의 지지 어디에도 뿌리가 없어(虛浮) 힘이 약하게 드러납니다.';
    if (RI.rz.length) t1 += ' 지지 ' + p.gz[1] + pp(zk, '은', '는') + ' 원국 ' + RI.rz.join('·') + '의 뿌리가 되어 ' + (RI.adj > 0.02 ? '그 글자가 힘을 얻으니 반가운 일입니다.' : RI.adj < -0.02 ? '그 글자가 힘을 얻으니 그 기운이 커지지 않게 살피세요.' : '그 글자에 힘을 보탭니다.');
    var gS1 = gkS(a, p), gZ1 = gkZ(a, p), gkv = (gS1 + gZ1) / 2, jv = (vS0(a, p) + vZ0(a, p)) / 2;
    t1 += ' 격국(' + a.gyeok + ')으로 보면 ' + (gkv > 0.15 ? '격을 이루는 글자를 돕는 운이라 반갑고' : gkv < -0.15 ? '격을 깨는 글자가 오는 운이라 조심스럽고' : '격에 크게 닿지 않는 운이고') + ', 조후로 보면 ' + (jv > 0.15 ? '계절의 균형을 맞춰 주는 운입니다.' : jv < -0.15 ? '계절의 치우침을 키우는 운입니다.' : '계절의 균형에 큰 영향이 없는 운입니다.') + ' 둘을 함께 놓고 판단합니다(格局爲主, 氣候互參).';
    var s1 = stg(dg, p.z), s2 = stg(a.yStem, p.z);
    t1 += ' 일간 ' + GAN[dg] + pp(GK[dg], '은', '는') + ' 이 지지에서 ' + s1 + '(' + STAGE_TXT[s1] + ')에, 용신 ' + GAN[a.yStem] + pp(GK[a.yStem], '은', '는') + ' ' + s2 + '에 놓입니다.';
    story.push({ h: '십성으로 본 ' + (kind === '대운' ? '10년' : YR ? '한 해' : '한 달'), t: t1 });
    // 원국과의 합충
    var nmR = natMeet(a, c, p), rl = nmR.rl, rlS = nmR.rlS;
    story.push({ h: '원국과의 만남', t: rl.length ? rl.join(' ') : '원국 글자와 크게 합하거나 맞서지 않아, 운의 기운이 그대로 들어옵니다.' });
    var k = sinsal(c.year.z, p.z);
    var t3 = (vs > 0.12 ? DO_P[p.tg][0] : DO_P[p.tg][1]) + '. ' + (p.tz !== p.tg ? (vz > 0.12 ? DO_P[p.tz][0] : DO_P[p.tz][1]) + '. ' : '');
    t3 += '지지 ' + p.gz[1] + pp(zk, '은', '는') + ' 태어난 해 기준 ' + SS[k] + '(' + SSH[k] + ')이라 ' + SS_EV[k][0] + '기 쉽습니다. ' + (v > 0 ? SS_EV[k][1] : SS_EV[k][2]) + '.';
    story.push({ h: '이렇게 쓰세요', t: t3 });
    var shP = shinsalUn(a, c, p); if (shP.t.length) story.push({ h: '신살과 공망', t: shP.t.join(' ') });
    // 분야별(대운·세운·월운): 그 운의 십성이 분야에 닿는지, 원국 궁위와 합충하는지로 봅니다
    var hv = function (g) { var r = []; if (gS === g) r.push(vs); if (gZ === g) r.push(vz); return r.length ? r.reduce(function (x, y) { return x + y; }, 0) / r.length : null; };
    var pr2 = function (q) { if (!q) return 0; if (Math.abs(q.z - p.z) === 6) return -1; if ((q.z + p.z) % 12 === 1) return 1; return 0; };
    var FG2 = function (x) { return x > 0.2 ? ['길', 'g'] : x < -0.2 ? ['흉', 'b'] : ['평', 'n']; };
    var spG = c.gender ? 2 : 3, W = vs <= vz ? gS : gZ, base = 0.3 * v;
    var FD = [
      ['재물', [2, 1], 2, null, ['돈의 흐름이 좋아 수입을 늘리고 거래를 매듭짓기 좋습니다.', '돈의 흐름은 무난하니 하던 관리를 이어 가면 됩니다.', '돈이 들어와도 남기기 어렵기 쉬우니 큰 지출과 투자는 아끼세요.']],
      ['일·직장', [3], 3, c.month, ['일에서 인정받고 자리를 넓히기 좋습니다.', '일은 무난하게 이어집니다.', '책임이 무거워지기 쉬우니 일정을 여유 있게 잡고 기본을 챙기세요.']],
      ['인간관계', [0], 0, c.year, ['사람이 힘이 되어 주니 협업과 모임을 반기세요.', '사람 관계는 무난합니다.', '경쟁과 말다툼이 생기기 쉬우니 선을 분명히 하고 말투를 살피세요.']],
      ['연애·가정', [spG], spG, c.day, ['마음을 표현하고 함께하는 시간을 늘리기 좋습니다.', '연애와 가정은 평소처럼 흘러갑니다.', '기대가 엇갈리기 쉬우니 서운함은 부드럽게 말하세요.']],
      ['건강', [], -1, c.day, ['컨디션이 좋아 운동과 활동을 늘리기 좋습니다.', '컨디션은 평소와 비슷합니다.', '기운이 처지기 쉬우니 잠과 식사를 먼저 챙기세요.']]
    ];
    var fields = FD.map(function (f) {
      var x = f[2] < 0 ? base + 0.4 * STG_W[s1] + 0.2 * pr2(f[3]) : (function () { var hs = f[1].map(hv).filter(function (q) { return q != null; }); return (hs.length ? 0.6 * hs[0] : 0) + base + 0.2 * pr2(f[3]); })();
      var hg = f[1].filter(function (q) { return q === gS || q === gZ; })[0], hit = f[2] >= 0 && hg != null, g = FG2(x);
      var o2 = { h: f[0], g: g, t: (hit ? G_EASY[hg] + '의 기운(' + GROUP[hg] + ')이 들어옵니다. ' : '') + f[4][g[1] === 'g' ? 0 : g[1] === 'n' ? 1 : 2] };
      if (g[1] === 'b') o2.fix = fixFor(a, c, hit ? hg : W, f[0]);
      return o2;
    });
    var table = [
      ['천간', p.gz[0] + ' · ' + p.tg + '(' + G_EASY[gS] + ')', vs > 0.15 ? 'g' : vs < -0.15 ? 'b' : 'n'],
      ['지지', p.gz[1] + ' · ' + p.tz + '(' + G_EASY[gZ] + ')', vz > 0.15 ? 'g' : vz < -0.15 ? 'b' : 'n'],
      ['지장간', hideTxt(a, p.z), 'n'],
      ['격국·조후', '격국 ' + (gkv > 0.15 ? '반김' : gkv < -0.15 ? '꺼림' : '무관') + ' · 조후 ' + (jv > 0.15 ? '반김' : jv < -0.15 ? '꺼림' : '무관'), gkv + jv > 0.3 ? 'g' : gkv + jv < -0.3 ? 'b' : 'n'],
      ['투출·뿌리', (RI.tc.length ? p.gz[0] + ' 투청(' + RI.tc.join('·') + ')' : RI.root ? p.gz[0] + ' 뿌리 있음' : p.gz[0] + ' 뿌리 없음') + (RI.rz.length ? ' / ' + p.gz[1] + '→' + RI.rz.join('·') + ' 뿌리' : ''), 'n'],
      ['12운성', '일간 ' + s1 + ' · 용신 ' + s2, STG_W[s1] >= 0.4 ? 'g' : STG_W[s1] <= -0.2 ? 'b' : 'n'],
      ['원국과 합충', rlS.length ? rlS.join(' / ') : '크게 얽히지 않음', 'n'],
      ['신살', SS[k] + '(' + SSH[k] + ')' + (shP.n.length ? ' · ' + shP.n.join('·') : ''), 'n']
    ];
    var out = { kind: kind, gz: p.gz, v: v, grade: gr, head: head, story: story, fields: fields, table: table };
    if (opt.years) out.years = opt.years.map(function (y) {
      var yv = (0.35 * v + 0.3 * pval(a, y.p)) / 0.65;
      return { y: y.y, gz: y.p.gz, v: yv, c: yv > 0.15 ? 'g' : yv < -0.15 ? 'b' : 'n', grade: grade(yv)[0] };
    });
    return out;
  }
  // 궁합: 일간 생극·일지 합충·용신 보완·대운 흐름. 모든 명식에 같은 규칙을 씁니다.
  var EHG = '木火土金水';
  function stemRel(g1, g2) {
    var e1 = el(g1), e2 = el(g2), d = Math.abs(g1 - g2);
    if (d === 5) return { v: 0.7, k: '천간합(天干合) → ' + EHG[ganE(g1, g2)], t: GAN[g1] + GAN[g2] + '이 합하여 ' + EHG[ganE(g1, g2)] + ' 기운을 이루니, 처음 만났을 때부터 서로에게 끌리고 마음이 쉽게 묶이는 사이입니다.' };
    if (d === 6) return { v: -0.5, k: '천간충(天干沖)', t: GAN[g1] + pp(GK[g1], '과', '와') + ' ' + GAN[g2] + pp(GK[g2], '이', '가') + ' 서로 맞서는 자리라, 생각하는 방식이 정반대여서 의견이 자주 갈리기 쉽습니다.' };
    if (e1 === e2) return { v: 0.25, k: '비화(比和)', t: '같은 ' + EHG[e1] + ' 기운이라 친구처럼 대등하고 말이 잘 통하지만, 둘 다 자기 방식을 고집하면 경쟁이 되기 쉽습니다.' };
    if ((e1 + 1) % 5 === e2) return { v: 0.4, k: '상생(相生)', t: EHG[e1] + pp(E_KO[e1], '이', '가') + ' ' + EHG[e2] + pp(E_KO[e2], '을', '를') + ' 낳는 관계라, 한쪽이 베풀고 다른 쪽이 그 덕을 받으며 자라는 사이입니다.', giver: 0 };
    if ((e2 + 1) % 5 === e1) return { v: 0.4, k: '상생(相生)', t: EHG[e2] + pp(E_KO[e2], '이', '가') + ' ' + EHG[e1] + pp(E_KO[e1], '을', '를') + ' 낳는 관계라, 한쪽이 베풀고 다른 쪽이 그 덕을 받으며 자라는 사이입니다.', giver: 1 };
    if ((e1 + 2) % 5 === e2) return { v: -0.15, k: '상극(相剋)', t: EHG[e1] + pp(E_KO[e1], '이', '가') + ' ' + EHG[e2] + pp(E_KO[e2], '을', '를') + ' 누르는 관계라, 한쪽이 이끌고 다른 쪽이 맞춰 주는 모양이 되기 쉽습니다.', ctrl: 0 };
    return { v: -0.15, k: '상극(相剋)', t: EHG[e2] + pp(E_KO[e2], '이', '가') + ' ' + EHG[e1] + pp(E_KO[e1], '을', '를') + ' 누르는 관계라, 한쪽이 이끌고 다른 쪽이 맞춰 주는 모양이 되기 쉽습니다.', ctrl: 1 };
  }
  function branchRel(z1, z2) {
    var zz = ZHI[z1] + ZHI[z2];
    if ((z1 + z2) % 12 === 1) return { v: 0.7, k: '육합(六合) → ' + EHG[yukE(z1, z2)], t: '두 사람의 배우자 자리(일지)가 ' + zz + ' 육합으로 ' + EHG[yukE(z1, z2)] + ' 기운을 함께 만들어, 함께 살 때 생활의 리듬이 잘 맞고 정이 깊어지는 사이입니다.' };
    if (Math.abs(z1 - z2) === 6) return { v: -0.6, k: '충(沖)', t: '두 사람의 배우자 자리(일지)가 ' + zz + ' 충이라, 생활 습관과 속도가 달라 가까이 있을수록 서로 맞춰 갈 일이 많습니다.' };
    if (z1 !== z2 && z1 % 4 === z2 % 4) return { v: 0.45, k: '삼합(三合) → ' + EHG[samE(z1)], t: '두 사람의 배우자 자리(일지)가 ' + zz + ' 삼합의 한 팀(' + EHG[samE(z1)] + ' 기운)이라, 같은 목표를 향할 때 손발이 잘 맞습니다.' };
    if ((z1 + z2) % 12 === 7) return { v: -0.35, k: '해(害)', t: '두 사람의 배우자 자리(일지)가 ' + zz + ' 해(害)라, 작은 서운함이 쌓이기 쉬우니 그때그때 풀어 주는 것이 좋습니다.' };
    if (isPa(z1, z2)) return { v: -0.2, k: '파(破)', t: '두 사람의 배우자 자리(일지)가 ' + zz + ' 파(破)라, 약속이 어긋나는 일이 생기기 쉬우니 중요한 일은 확인을 한 번 더 하세요.' };
    if (z1 === z2) return { v: [4, 6, 9, 11].indexOf(z1) >= 0 ? -0.15 : 0.2, k: '같은 지지', t: '두 사람의 배우자 자리(일지)가 같은 ' + ZHI[z1] + '라 생활 방식이 닮았' + ([4, 6, 9, 11].indexOf(z1) >= 0 ? '지만, 자형(自刑)이라 서로의 단점도 거울처럼 비쳐 보이기 쉽습니다.' : '고 편안합니다.') };
    return { v: 0, k: '무난', t: '두 사람의 배우자 자리(일지)는 ' + zz + '로 특별히 합하거나 맞서지 않아, 함께 만들어 가는 대로 흘러갑니다.' };
  }
  // b의 오행 구성이 a에게 얼마나 맞는지(a의 희기 기준)
  function supply(a, b) {
    var dE = el(a.dg), v = 0, T = b.total;
    for (var e = 0; e < 5; e++) v += a.role[grp(a.dg, e)] * b.es[e] / T;
    var yE = (dE + a.yong) % 5;
    return { v: v, yE: yE, yPct: b.es[yE] / T, bad: a.badset.map(function (g) { return (dE + g) % 5; }) };
  }
  function daeAt(c, Y) { var d = null; (c.daYun || []).forEach(function (x) { if (x.y <= Y) d = x; }); return d; }
  var YK_OK = { spouse: 1, child: 1, parent: 1, sib: 1, kin: 1, friend: 1, work: 1 };
  var YK_PAL = { day: ['일주', '배우자 자리(일지)'], time: ['시주', '자녀 자리(시주)'], month: ['월주', '부모·형제 자리(월주)'], year: ['년주', '조상·집안 자리(년주)'] };
  function ykNoun(kind, c, viewer) { // c의 사람을 viewer 쪽에서 부르는 말
    var m = !!c.gender;
    return kind === 'spouse' ? (m ? '남편' : '아내') : kind === 'child' ? (m ? '아들' : '딸') : kind === 'parent' ? (m ? '아버지' : '어머니') : kind === 'sib' ? (m ? '형제' : '자매') : kind === 'kin' ? '친척' : kind === 'friend' ? '친구' : '동료';
  }
  function yukchin(rel, a1, c1, a2, c2, n1, n2) {
    var K = rel.kind, S = rel.self === 0 ? { a: a1, c: c1, n: n1 } : { a: a2, c: c2, n: n2 }, O = rel.self === 0 ? { a: a2, c: c2, n: n2 } : { a: a1, c: c1, n: n1 };
    // 자리: S에게서 O를 보는 궁, O에게서 S를 보는 궁
    var palS = { spouse: 'day', child: 'time', parent: 'month', sib: 'month', kin: 'year' }[K], palO = { spouse: 'day', child: 'month', parent: 'time', sib: 'month', kin: 'year' }[K];
    // 별: S에게 O를 뜻하는 십성
    var star = K === 'spouse' ? (S.c.gender ? ['정재', '편재'] : ['정관', '편관']) : K === 'child' ? (S.c.gender ? ['편관', '정관'] : ['식신', '상관']) : K === 'parent' ? (O.c.gender ? ['편재'] : ['정인']) : K === 'sib' || K === 'friend' ? ['비견', '겁재'] : K === 'work' ? ['비견', '겁재'] : [];
    var starW = K === 'spouse' ? (S.c.gender ? '재성(財星)은 아내의 별' : '관성(官星)은 남편의 별') : K === 'child' ? (S.c.gender ? '관살(官殺)은 자녀의 별' : '식상(食傷)은 자녀의 별') : K === 'parent' ? (O.c.gender ? '편재(偏財)는 아버지의 별' : '정인(正印)은 어머니의 별') : K === 'sib' ? '비겁(比劫)은 형제의 별' : K === 'friend' ? '비겁(比劫)은 벗의 별' : K === 'work' ? '비겁(比劫)은 동료의 별' : '';
    var sN = ykNoun(K === 'child' ? 'parent' : K === 'parent' ? 'child' : K, S.c), oN = ykNoun(K, O.c);
    if (K === 'friend' || K === 'work' || K === 'kin') sN = oN;
    var out = [], tSO = tenGod(S.c.dayGan, O.c.dayGan), gSO = groupOf(tSO);
    // 1) 별: O의 일간이 S에게 그 관계의 별인지
    if (star.length) {
      var hit = star.indexOf(tSO) >= 0, same = !hit && star.some(function (t) { return groupOf(t) === gSO; });
      out.push(S.n + '의 사주에서 ' + starW + '입니다. ' + O.n + '의 일간 ' + GAN[O.c.dayGan] + pp(GK[O.c.dayGan], '은', '는') + ' ' + S.n + '에게 ' + tSO + '(' + TGH[tSO] + ')' + pp(tSO, '이라', '라') + (hit ? ', ' + oN + '의 별 자리 그대로 만난 정위(正位)의 인연입니다.' : same ? ', 같은 무리의 별로 만난 인연입니다.' : ', ' + oN + '의 별과는 다른 결로 만난 인연입니다. 정해진 역할보다 ' + tSO + '의 모습이 더 크게 느껴지기 쉽습니다.'));
      if (K === 'work' && gSO === 3) out.push('일간으로 보면 관성이라, 동료이면서도 윗사람처럼 기준을 잡아 주는 사람입니다.');
      // 그 별이 S의 원국에 어떻게 있는지 (투출·비중·희기·격국)
      var sg = groupOf(star[0]), pct = Math.round(S.a.gs[sg] / S.a.total * 100), r = S.a.role[sg];
      var tou = [['년간', S.c.year], ['월간', S.c.month], ['시간', S.c.time]].filter(function (x) { return x[1] && star.indexOf(tenGod(S.c.dayGan, x[1].g)) >= 0; }).map(function (x) { return x[0] + ' ' + GAN[x[1].g]; });
      var gk = star.some(function (t) { return S.a.gy.good.indexOf(t) >= 0; }) ? 1 : star.some(function (t) { return S.a.gy.bad.indexOf(t) >= 0; }) ? -1 : 0;
      out.push(S.n + '의 원국에서 이 별은 ' + (tou.length ? tou.join('·') + '에 드러나 있고' : '천간에 드러나지 않았고') + ' 비중은 ' + pct + '%이며, ' + (r > 0 ? '이 사주가 반기는 기운이라 ' + oN + '의 덕을 보기 쉽습니다' : r < 0 ? '이 사주가 아껴 써야 하는 기운이라 ' + oN + pp(oN, '과', '와') + '의 일에 마음을 많이 쓰게 되기 쉽습니다' : '좋고 나쁨이 크지 않은 기운입니다') + (gk > 0 ? '. 격국(' + S.a.gyeok + ')으로' + (r >= 0 ? '도' : '는') + ' 반기는 글자라 그 인연이 삶의 짜임을 돕습니다.' : gk < 0 ? '. 격국(' + S.a.gyeok + ')으로' + (r > 0 ? '는' : '도') + ' 꺼리는 글자라 거리와 역할을 잘 정해 두는 것이 좋습니다.' : '.'));
    }
    // 2) 자리: S의 그 궁과 O의 일주, O의 그 궁과 S의 일주
    var palTxt = function (X, pk, Y) {
      var p = X.c[pk]; if (!p) return '';
      var q = Y.c.day, z1 = p.z, z2 = q.z, zz = ZHI[z1] + ZHI[z2], hs = '자축인묘진사오미신유술해';
      var zr = z1 === z2 ? ['같은 글자', 1] : (z1 + z2) % 12 === 1 ? ['육합', 1] : Math.abs(z1 - z2) === 6 ? ['충', -1] : (z1 % 4 === z2 % 4) ? ['반합(삼합의 둘)', 1] : ['', 0];
      var gr = Math.abs(p.g - q.g) === 5 ? '천간합' : Math.abs(p.g - q.g) === 6 ? '천간충' : '';
      var zv = zRole(X.a, z1);
      return X.n + '의 ' + YK_PAL[pk][1] + ' ' + p.gz + pp(hs[z1], '과', '와') + ' ' + Y.n + '의 일주 ' + q.gz + pp(hs[z2], '은', '는') + ' ' + (zr[0] ? '지지가 ' + zz + ' ' + zr[0] + (zr[1] > 0 ? pp(zr[0].replace(/\(.*\)$/, ''), '으로', '로') + ' 이어져 그 자리에서 서로 잘 맞물립니다' : '이라 그 자리의 일로 생각과 속도가 엇갈리기 쉽습니다') : '지지끼리 크게 얽히지 않아 무난합니다') + '.' + (gr ? ' 천간은 ' + gr + (gr === '천간합' ? '으로 마음이 끌립니다.' : '이라 의견이 갈리기 쉽습니다.') : '') + ' ' + (zv > 0.3 ? '이 자리는 ' + X.n + '에게 반가운 글자라 그 인연에서 힘을 얻기 쉽습니다.' : zv < -0.3 ? '이 자리는 ' + X.n + '에게 아껴 쓸 글자라 그 인연에 마음 쓸 일이 생기기 쉽습니다.' : '').trim();
    };
    if (palS) { out.push(palTxt(S, palS, O)); if (palO !== palS || K === 'spouse' || K === 'sib') out.push(palTxt(O, palO, S)); }
    var lead = O.n + pp(O.n, '은', '는') + ' ' + S.n + '의 ' + oN + '입니다.';
    var h = '육친으로 본 인연 · ' + (K === 'friend' || K === 'work' || K === 'kin' ? oN : sN + '에게 ' + oN);
    var gl = S.n + '에게 ' + O.n + pp(O.n, '은', '는') + ' ' + oN + '이고, 일간으로는 ' + tSO + '(' + TGH[tSO] + ')입니다.';
    return { h: h, t: out.filter(Boolean).join(' ').replace(/\s{2,}/g, ' '), lead: lead, glance: gl };
  }
  function gunghap(a1, c1, a2, c2, n1, n2, rel) {
    var sr = stemRel(c1.dayGan, c2.dayGan), br = branchRel(c1.day.z, c2.day.z), s12 = supply(a1, a2), s21 = supply(a2, a1);
    var sup = (s12.v + s21.v) / 2;
    var tot = 0.3 * sr.v + 0.3 * br.v + 0.4 * Math.max(-1, Math.min(1, sup * 2.2));
    var score = Math.round(Math.max(5, Math.min(98, 55 + 45 * tot)));
    var grade = score >= 75 ? ['아주 잘 맞음', 'g2'] : score >= 62 ? ['잘 맞음', 'g1'] : score >= 48 ? ['무난', 'n'] : score >= 35 ? ['노력 필요', 'b1'] : ['맞춰 갈 일이 많음', 'b2'];
    var Y0 = new Date().getFullYear(), good = [], hard = [], cur = null;
    for (var y = Y0; y < Y0 + 40; y++) {
      var d1 = daeAt(c1, y), d2 = daeAt(c2, y); if (!d1 || !d2) continue;
      var v1 = pval(a1, d1.p), v2 = pval(a2, d2.p), k = v1 > 0.1 && v2 > 0.1 ? 'g' : v1 < -0.1 && v2 < -0.1 ? 'b' : '';
      if (cur && cur.k === k) cur.to = y; else { if (cur && cur.k) (cur.k === 'g' ? good : hard).push(cur); cur = { k: k, from: y, to: y }; }
    }
    if (cur && cur.k) (cur.k === 'g' ? good : hard).push(cur);
    var rng = function (r) { return r.from + (r.to > r.from ? '~' + r.to : '') + '년'; };
    var IGA = function (n) { return n === '나' ? '내가' : n + pp(n, '이', '가'); };
    var sTxt = function (s, me, you) { return you + '의 사주에는 ' + me + '에게 필요한 ' + EHG[s.yE] + '(' + E_KO[s.yE] + ') 기운이 ' + Math.round(s.yPct * 100) + '% 있어, ' + (s.v > 0.12 ? me + pp(me, '은', '는') + ' 곁에 있기만 해도 힘이 나고 마음이 편해지기 쉽습니다.' : s.v < -0.08 ? me + '에게는 서로 맞춰 갈 기운이 많아, 함께하는 시간만큼 각자의 시간도 넉넉히 두면 좋습니다.' : me + '에게 크게 보태지도 덜어 내지도 않는 무난한 기운입니다.'); };
    var story = [];
    var best = [['마음의 결', sr.v], ['생활의 합', br.v], ['서로 채워 주는 기운', sup * 2.2]].sort(function (x, y) { return y[1] - x[1]; });
    story.push({ h: '한마디로', t: n1 + pp(n1, '과', '와') + ' ' + n2 + '의 궁합은 ' + score + '점, ' + grade[0] + '입니다. ' + (best[0][1] > 0.2 ? '가장 큰 힘은 ' + best[0][0] + '에서 나오고, ' : '') + (best[2][1] < -0.1 ? best[2][0] + ' 쪽은 서로 노력이 필요한 부분입니다.' : '크게 걸리는 부분 없이 무난하게 어울립니다.') });
    story.push({ h: '마음의 결 · 일간 ' + GAN[c1.dayGan] + '·' + GAN[c2.dayGan], t: sr.t + (sr.giver === 0 ? ' 이 관계에서는 ' + IGA(n1) + ' 주로 챙겨 주는 쪽입니다.' : sr.giver === 1 ? ' 이 관계에서는 ' + IGA(n2) + ' 주로 챙겨 주는 쪽입니다.' : sr.ctrl === 0 ? ' 이 관계에서는 ' + IGA(n1) + ' 주도하는 편입니다.' : sr.ctrl === 1 ? ' 이 관계에서는 ' + IGA(n2) + ' 주도하는 편입니다.' : '') });
    story.push({ h: '생활의 합 · 일지 ' + ZHI[c1.day.z] + '·' + ZHI[c2.day.z], t: br.t });
    story.push({ h: '서로 채워 주는 기운', t: sTxt(s12, n1, n2) + ' ' + sTxt(s21, n2, n1) });
    story.push({ h: '함께하는 시기', t: (good.length ? '두 사람의 대운이 함께 좋은 때는 ' + good.slice(0, 2).map(rng).join('과 ') + '입니다. 이때 함께 큰 계획을 세우면 힘이 배로 실립니다.' : '앞으로 두 사람의 대운이 동시에 크게 좋아지는 때는 뚜렷하지 않아, 한 사람이 좋을 때 다른 사람을 끌어 주는 방식이 잘 맞습니다.') + (hard.length ? ' 반대로 ' + hard.slice(0, 2).map(rng).join('과 ') + '에는 둘 다 쉬어 갈 때라, 큰일을 동시에 벌이기보다 서로 쉬어 가게 돕는 편이 좋습니다.' : '') });
    var tip = br.v < -0.3 ? '생활 공간과 일정에서 각자의 영역을 정해 두면 서로 훨씬 편안해집니다.' : sr.v < -0.3 ? '의견이 갈릴 때는 결론을 바로 내지 말고 하루쯤 묵혔다가 다시 이야기하세요.' : sup < -0.04 ? '함께하는 시간만큼 각자 충전하는 시간을 챙기면 관계가 오래 갑니다.' : '지금처럼 서로의 장점을 말로 자주 표현해 주면 좋은 흐름이 오래 이어집니다.';
    story.push({ h: '잘 지내는 법', t: tip });
    // 더 자세한 궁합: 서로에게 어떤 존재인지, 네 기둥끼리의 인연, 성향의 호흡, 관계별 조언, 가까운 해의 흐름
    var at = function (h) { for (var i = 0; i < story.length; i++) if (story[i].h.indexOf(h) === 0) return i; return story.length - 1; };
    var REL_TG = { 비견: '대등하게 어깨를 나란히 하는 친구이자 동료', 겁재: '함께 달리며 서로 자극을 주는 선의의 경쟁자', 식신: '아끼고 챙겨 주고 싶은 편안한 사람', 상관: '내 재능과 말을 끌어내 주는 생기 있는 사람', 편재: '함께 있으면 활동 반경이 넓어지는 시원시원한 사람', 정재: '현실을 함께 꾸려 가는 든든한 살림의 짝', 편관: '나를 긴장시키며 단련시켜 주는 사람', 정관: '나를 반듯하게 잡아 주는 믿음직한 사람', 편인: '독특한 생각으로 영감을 주는 사람', 정인: '나를 보살피고 있는 그대로 받아 주는 사람' };
    var REL_S = { 비견: '대등한 친구', 겁재: '선의의 경쟁자', 식신: '챙겨 주고 싶은 사람', 상관: '재능을 끌어내 주는 사람', 편재: '활동을 넓혀 주는 사람', 정재: '든든한 살림의 짝', 편관: '나를 단련시켜 주는 사람', 정관: '믿음직한 기준이 되는 사람', 편인: '영감을 주는 사람', 정인: '나를 보살펴 주는 사람' };
    var t12 = tenGod(c1.dayGan, c2.dayGan), t21 = tenGod(c2.dayGan, c1.dayGan);
    var spouseN = function (c, t) { var g = groupOf(t); return c.gender && g === 2 ? ' 남명에게 재성은 아내의 별이라 연인·부부의 인연으로도 자연스럽습니다.' : !c.gender && g === 3 ? ' 여명에게 관성은 남편의 별이라 연인·부부의 인연으로도 자연스럽습니다.' : ''; };
    story.splice(at('마음의 결'), 0, { h: '서로에게 어떤 존재인지', t: n1 + '에게 ' + n2 + pp(n2, '은', '는') + ' ' + t12 + '(' + TGH[t12] + '), 곧 ' + REL_TG[t12] + '입니다.' + spouseN(c1, t12) + ' ' + n2 + '에게 ' + n1 + pp(n1, '은', '는') + ' ' + t21 + '(' + TGH[t21] + '), 곧 ' + REL_TG[t21] + '입니다.' + spouseN(c2, t21) });
    // 네 기둥끼리(같은 자리끼리)의 합·충·형
    var PAL = [['year', '년주', '집안과 바깥 관계(양가 어른, 사회적 배경)'], ['month', '월주', '사회생활과 부모·형제'], ['day', '일주', '두 사람 자신과 함께하는 생활'], ['time', '시주', '자녀와 노후, 함께 거두는 결실']];
    var XING = function (x, y) { var S3 = [[2, 5, 8], [1, 10, 7]]; if (x !== y && S3.some(function (g) { return g.indexOf(x) >= 0 && g.indexOf(y) >= 0; })) return true; return (x === 0 && y === 3) || (x === 3 && y === 0); };
    var palT = [];
    PAL.forEach(function (q) {
      var p1 = c1[q[0]], p2 = c2[q[0]]; if (!p1 || !p2 || q[0] === 'day') return;
      var z1 = p1.z, z2 = p2.z, zz = ZHI[z1] + ZHI[z2], gHap = Math.abs(p1.g - p2.g) === 5, gCh = Math.abs(p1.g - p2.g) === 6;
      var tz = (z1 + z2) % 12 === 1 ? '합' : Math.abs(z1 - z2) === 6 ? '충' : XING(z1, z2) ? '형' : (z1 !== z2 && z1 % 4 === z2 % 4) ? '삼합' : '';
      if (tz === '합' || tz === '삼합' || gHap) palT.push(q[1] + '끼리 ' + (gHap ? GAN[Math.min(p1.g, p2.g)] + GAN[Math.max(p1.g, p2.g)] + ' 천간합' : zz + ' ' + (tz === '합' ? '육합' : '삼합')) + '으로 ' + EHG[gHap ? ganE(p1.g, p2.g) : tz === '합' ? yukE(z1, z2) : samE(z1)] + ' 기운을 이루어, ' + q[2] + ' 쪽에서 손발이 잘 맞고 서로 힘이 되어 줍니다.');
      else if (tz === '충' || gCh) palT.push(q[1] + '끼리 ' + (gCh ? GAN[Math.min(p1.g, p2.g)] + GAN[Math.max(p1.g, p2.g)] + ' 천간충' : zz + ' 충') + '이라, ' + q[2] + ' 쪽에서 생각과 속도가 달라 서로 맞춰 갈 일이 생기기 쉽습니다. 이 영역의 일은 미리 충분히 이야기해 두면 좋습니다.');
      else if (tz === '형') palT.push(q[1] + '끼리 ' + zz + ' 형(刑)이라, ' + q[2] + ' 쪽에서 작은 일로 예민해지기 쉬우니 서로의 방식을 한 번 더 존중해 주세요.');
    });
    var cross = [];
    [[c1, c2, n1, n2], [c2, c1, n2, n1]].forEach(function (w) {
      var dz = w[0].day.z, oy = w[1].year.z;
      if ((dz + oy) % 12 === 1) cross.push(IGA(w[2]) + ' 앉은 자리(일지 ' + ZHI[dz] + ')가 ' + w[3] + '의 년지 ' + ZHI[oy] + pp('자축인묘진사오미신유술해'[oy], '과', '와') + ' 합해, ' + w[2] + pp(w[2], '은', '는') + ' ' + w[3] + '의 집안과도 잘 어울리기 쉽습니다.');
      else if (Math.abs(dz - oy) === 6) cross.push(IGA(w[2]) + ' 앉은 자리(일지 ' + ZHI[dz] + ')가 ' + w[3] + '의 년지 ' + ZHI[oy] + pp('자축인묘진사오미신유술해'[oy], '과', '와') + ' 충해, ' + w[3] + '의 집안 문화에 적응할 시간이 조금 더 필요할 수 있습니다.');
    });
    story.splice(at('서로 채워 주는'), 0, { h: '네 기둥으로 본 인연', t: (palT.length ? palT.join(' ') : '일주를 뺀 나머지 기둥끼리는 크게 합하거나 맞서는 관계가 없어, 집안·사회생활·자녀 쪽에서는 무난하게 어울립니다.') + (cross.length ? ' ' + cross.join(' ') : '') });
    // 열쇠 기운이 같은지
    var k1 = (el(c1.dayGan) + a1.yong) % 5, k2 = (el(c2.dayGan) + a2.yong) % 5;
    story[at('서로 채워 주는')].t += k1 === k2 ? ' 두 사람의 열쇠 기운이 ' + EHG[k1] + '(' + E_KO[k1] + ')로 같아, 같은 운이 올 때 함께 힘을 받습니다.' : ' 두 사람의 열쇠 기운은 ' + EHG[k1] + '(' + E_KO[k1] + ')와 ' + EHG[k2] + '(' + E_KO[k2] + ')로 달라, 한 사람이 쉬어 갈 때 다른 사람이 받쳐 주기 좋습니다.';
    // 성향과 호흡
    var L1 = a1.str.lv, L2 = a2.str.lv, GN5 = ['동료·자기주장', '표현·재능', '실속·현실', '책임·규칙', '배움·생각'];
    var top1 = [0, 1, 2, 3, 4].sort(function (x, y) { return a1.gs[y] - a1.gs[x]; })[0], top2 = [0, 1, 2, 3, 4].sort(function (x, y) { return a2.gs[y] - a2.gs[x]; })[0];
    var pace = L1 >= 3 && L2 >= 3 ? '둘 다 내 힘이 넉넉한 사주라 각자 앞장서려는 마음이 커서, 역할과 결정권을 미리 나눠 두면 함께 멀리 갑니다.' : L1 <= 1 && L2 <= 1 ? '둘 다 주변의 도움 속에서 힘을 내는 사주라, 서로 기대고 북돋아 줄 때 가장 편안합니다. 큰 결정은 믿을 만한 사람의 조언을 함께 들으면 좋습니다.' : Math.abs(L1 - L2) >= 2 ? (L1 > L2 ? IGA(n1) : IGA(n2)) + ' 앞에서 이끌고 ' + (L1 > L2 ? IGA(n2) : IGA(n1)) + ' 곁에서 받쳐 주는 호흡이 자연스럽습니다. 이끄는 쪽이 상대의 속도를 한 번씩 물어봐 주면 균형이 잡힙니다.' : '두 사람의 힘이 비슷해 주고받는 호흡이 대등합니다. 한쪽이 지칠 때 다른 쪽이 자연스럽게 앞에 서 주면 좋습니다.';
    story.splice(at('함께하는 시기'), 0, { h: '성향과 호흡', t: n1 + pp(n1, '은', '는') + ' ' + a1.str.head + '(' + a1.str.name.slice(3, 5) + ') 사주에 ' + a1.gyeok + ', ' + n2 + pp(n2, '은', '는') + ' ' + a2.str.head + '(' + a2.str.name.slice(3, 5) + ') 사주에 ' + a2.gyeok + '입니다. ' + pace + ' ' + (top1 === top2 ? '두 사람 모두 ' + GN5[top1] + '의 기운이 가장 강해 관심사가 비슷하고 대화가 잘 통합니다. 다만 같은 것을 원하기 쉬우니 양보의 순서를 정해 두면 좋습니다.' : n1 + pp(n1, '은', '는') + ' ' + GN5[top1] + ', ' + n2 + pp(n2, '은', '는') + ' ' + GN5[top2] + '의 기운이 가장 강해, 서로 다른 장점을 가져와 빈자리를 채워 주는 사이입니다.') });
    // 가까운 10년의 흐름(대운·세운을 함께 본 해마다의 기운)
    var yv = function (a, c, Y) { var d = daeAt(c, Y), g = ((Y - 4) % 10 + 10) % 10, z = ((Y - 4) % 12 + 12) % 12, se = { g: g, z: z, tg: tenGod(c.dayGan, g) }; return d ? (0.35 * pval(a, d.p) + 0.3 * pval(a, se)) / 0.65 : pval(a, se); };
    var years = [];
    for (var Y = Y0; Y < Y0 + 10; Y++) { var w1 = yv(a1, c1, Y), w2 = yv(a2, c2, Y); years.push({ y: Y, gz: GAN[((Y - 4) % 10 + 10) % 10] + ZHI[((Y - 4) % 12 + 12) % 12], c: w1 > 0.1 && w2 > 0.1 ? 'g' : w1 < -0.1 && w2 < -0.1 ? 'b' : (w1 > 0.1 && w2 < -0.1) || (w2 > 0.1 && w1 < -0.1) ? 'm' : 'n', up: w1 >= w2 ? n1 : n2 }); }
    var yG = years.filter(function (x) { return x.c === 'g'; }).map(function (x) { return x.y; }), yB = years.filter(function (x) { return x.c === 'b'; }).map(function (x) { return x.y; });
    var hi = story[at('함께하는 시기')];
    hi.years = years;
    hi.t = '앞으로 10년을 해마다 보면, ' + (yG.length ? yG.slice(0, 4).join('·') + '년은 두 사람 모두 기운이 오르는 해라 함께 새 일을 시작하기 좋고' : '두 사람이 동시에 크게 오르는 해는 뚜렷하지 않고') + ', ' + (yB.length ? yB.slice(0, 4).join('·') + '년은 함께 쉬어 가며 내실을 다지기 좋은 해입니다.' : '함께 쉬어 가야 할 해도 뚜렷하지 않습니다.') + ' 한쪽만 오르는 해에는 오르는 사람이 앞에서 끌어 주면 됩니다. ' + hi.t;
    // 관계별 조언
    var bv = br.v, rel3 = [];
    rel3.push({ h: '부부·연인이라면', t: (bv > 0.3 ? '배우자 자리가 서로 맞물려 함께 살수록 정이 깊어지는 사이입니다. 일상의 작은 습관을 함께 만들어 가면 관계가 더 단단해집니다.' : bv < -0.3 ? '배우자 자리가 서로 맞서 생활 리듬이 다르기 쉽습니다. 잠·식사·쉬는 방식처럼 매일 겹치는 일부터 각자의 방식을 인정해 주면 편해집니다.' : '생활의 결이 크게 엇갈리지 않아, 함께 정한 약속을 꾸준히 지키는 것만으로도 안정감이 쌓입니다.') + (spouseN(c1, t12) || spouseN(c2, t21) ? ' 서로를 배우자의 별로 보는 인연이라 애정 표현을 아끼지 않으면 좋습니다.' : '') });
    rel3.push({ h: '가족이라면', t: (sr.giver !== undefined ? IGA(sr.giver === 0 ? n1 : n2) + ' 베풀고 ' + (sr.giver === 0 ? n2 : n1) + pp(sr.giver === 0 ? n2 : n1, '이', '가') + ' 받는 흐름이 자연스러운 사이라, 받는 쪽이 고마움을 말로 표현하면 관계가 더 따뜻해집니다.' : sr.ctrl !== undefined ? IGA(sr.ctrl === 0 ? n1 : n2) + ' 이끄는 편이라, 이끄는 쪽이 결정 전에 한 번 물어봐 주면 서운함이 생기지 않습니다.' : '서로 대등한 사이라, 집안일과 역할을 분명히 나눠 두면 편안합니다.') + (palT.some(function (t) { return t.indexOf('년주') === 0 || t.indexOf('월주') === 0; }) ? ' 집안과 부모 쪽 일은 위의 네 기둥 풀이를 참고해 미리 이야기해 두세요.' : '') });
    rel3.push({ h: '친구·동료라면', t: (t12 === '비견' || t12 === '겁재' ? '같은 기운의 동료라 함께 목표를 세우면 서로 자극이 됩니다. 성과와 몫은 처음부터 분명히 나눠 두면 오래 갑니다.' : groupOf(t12) === 1 || groupOf(t21) === 1 ? '한 사람의 재능을 다른 사람이 끌어내 주는 사이라, 기획과 실행을 나눠 맡는 협업에 잘 맞습니다.' : groupOf(t12) === 3 || groupOf(t21) === 3 ? '한 사람이 기준을 잡고 다른 사람이 따라가며 배우는 사이라, 선배와 후배, 팀장과 팀원 같은 관계에서 힘을 냅니다.' : groupOf(t12) === 4 || groupOf(t21) === 4 ? '서로 배우고 가르쳐 주는 사이라, 함께 공부하거나 정보를 나누는 관계에서 빛납니다.' : '실속 있는 일로 엮이기 좋은 사이라, 함께 하는 일의 목표와 결과를 숫자로 정해 두면 손발이 잘 맞습니다.') });
    // 저장된 관계(본인 기준)가 있으면 그 관계의 조언을 먼저 보여 줍니다. rel = { kind, self: 0|1 }
    if (rel && rel.kind) {
      var K = rel.kind, sN = rel.self === 0 ? n1 : n2, oN = rel.self === 0 ? n2 : n1, sA = rel.self === 0 ? a1 : a2, oA = rel.self === 0 ? a2 : a1, sC = rel.self === 0 ? c1 : c2, oC = rel.self === 0 ? c2 : c1;
      var tSO = tenGod(sC.dayGan, oC.dayGan), oKey = (el(oC.dayGan) + oA.yong) % 5;
      var idx = K === 'spouse' ? 0 : K === 'friend' || K === 'work' ? 2 : 1;
      if (K === 'child' || K === 'parent') {
        var par = K === 'child' ? sN : oN, chi = K === 'child' ? oN : sN, pC = K === 'child' ? sC : oC, cC = K === 'child' ? oC : sC, cA = K === 'child' ? oA : sA;
        var tPC = tenGod(pC.dayGan, cC.dayGan), gPC = groupOf(tPC), cKey = (el(cC.dayGan) + cA.yong) % 5;
        rel3[1] = { h: '부모와 자녀로서', t: par + '에게 ' + chi + pp(chi, '은', '는') + ' ' + tPC + '(' + TGH[tPC] + ')' + pp(tPC, '으로', '로') + ', ' + (gPC === 1 ? '낳고 길러 주는 기운 그대로 자연스럽게 마음이 가는 자녀입니다. 다만 지나친 걱정은 잔소리로 들리기 쉬우니 믿고 지켜봐 주는 시간을 두세요.' : gPC === 4 ? '오히려 부모에게 힘과 위로가 되어 주는 자녀입니다. 자녀의 의견을 자주 물어봐 주면 관계가 더 깊어집니다.' : gPC === 3 ? '부모를 긴장시키며 철들게 하는 자녀입니다. 규칙은 분명히 하되 설명을 곁들이면 잘 따라옵니다.' : gPC === 2 ? '부모가 이끌어 주고 챙겨 줄수록 실속 있게 자라는 자녀입니다. 목표를 함께 정해 주면 힘을 냅니다.' : '친구처럼 대등하게 통하는 자녀입니다. 지시보다 의논하는 방식이 잘 맞습니다.') + ' ' + chi + '의 열쇠 기운이 ' + EHG[cKey] + '(' + E_KO[cKey] + ')이니 ' + ENV[cKey] + '을 만들어 주면 좋습니다.' };
      }
      var first = rel3.splice(idx, 1)[0];
      first.h = first.h.replace(/(이)?라면$|로서$/, '') + ' · ' + sN + '의 ' + REL_NM[K];
      rel3 = [first];
      story[at('서로에게 어떤 존재')].t = oN + pp(oN, '은', '는') + ' ' + sN + '의 ' + REL_NM[K] + '입니다. ' + story[at('서로에게 어떤 존재')].t;
    }
    // 육친론(六親論): 관계가 정해져 있으면 그 관계의 자리(宮)와 별(星)로 풉니다.
    // 자평진전 二十三「論宮分用神配六親」: 年月日時 = 祖父·父母·妻·子, 正印=母·偏財=父·正財=妻·官煞=子女·比肩=兄弟, 「既看妻宮，又看妻星」.
    // 연해자평 「六親總篇」: 여명은 官星=夫, 食神·傷官=子女. 친구·동료는 원전에 따로 자리가 없어 비겁(比肩=兄弟·朋輩)의 통설로 봅니다.
    if (rel && rel.kind && YK_OK[rel.kind]) {
      var yk = yukchin(rel, a1, c1, a2, c2, n1, n2);
      if (yk) {
        story.splice(at('마음의 결'), 0, { h: yk.h, t: yk.t });
        var glanceRel = yk.glance;
      }
    }
    story.splice(at('잘 지내는 법'), 0, { h: '관계별 조언', t: '', stages: rel3 });
    var PJ = rel && rel.kind && rel.kind !== 'spouse' ? '생활의 자리(일지)' : '배우자 자리(일지)';
    if (rel && rel.kind && rel.kind !== 'spouse') story.forEach(function (x) { if (x.t) x.t = x.t.replace(/배우자 자리\(일지\)/g, '생활의 자리(일지)').replace(/배우자 자리가/g, '생활의 자리가'); });
    var glance = [(glanceRel ? glanceRel + ' ' : '') + n1 + pp(n1, '과', '와') + ' ' + n2 + '의 궁합은 ' + score + '점, ' + grade[0] + '입니다.', n1 + '에게 ' + n2 + pp(n2, '은', '는') + ' ' + t12 + '(' + REL_S[t12] + '), ' + n2 + '에게 ' + n1 + pp(n1, '은', '는') + ' ' + t21 + '(' + REL_S[t21] + ')입니다.', (br.k === '무난' ? PJ + '는 특별한 합충 없이 무난하며' : PJ + '는 ' + br.k.replace(/\(.*\)/, '') + (br.v > 0.3 ? pp(br.k.replace(/\(.*\)/, ''), '으로', '로') + ' 생활의 결이 잘 맞고' : br.v < -0.3 ? pp(br.k.replace(/\(.*\)/, ''), '이라', '라') + ' 생활의 결을 맞춰 가는 사이이고' : pp(br.k.replace(/\(.*\)/, ''), '으로', '로') + ' 무난하며')) + ', 서로 채워 주는 기운은 ' + (sup > 0.06 ? '넉넉합니다.' : sup < -0.04 ? '조금 아쉬워 각자의 충전 시간이 필요합니다.' : '보통입니다.'), (yG.length ? '앞으로 10년 중 함께 좋은 해는 ' + yG.slice(0, 3).join('·') + '년' : '앞으로 10년은 서로 번갈아 끌어 주는 흐름') + (yB.length ? ', 함께 쉬어 갈 해는 ' + yB.slice(0, 3).join('·') + '년입니다.' : '입니다.')];
    var basis = ['일간 ' + GAN[c1.dayGan] + ' · ' + GAN[c2.dayGan] + ' · ' + sr.k + ' (' + (sr.v > 0 ? '+' : '') + sr.v + ')', '일지 ' + ZHI[c1.day.z] + ' · ' + ZHI[c2.day.z] + ' · ' + br.k + ' (' + (br.v > 0 ? '+' : '') + br.v + ')', n1 + ' ← ' + n2 + ' 오행 보완 ' + s12.v.toFixed(2) + ' (용신 ' + EHG[s12.yE] + ' ' + Math.round(s12.yPct * 100) + '%)', n2 + ' ← ' + n1 + ' 오행 보완 ' + s21.v.toFixed(2) + ' (용신 ' + EHG[s21.yE] + ' ' + Math.round(s21.yPct * 100) + '%)', '비중: 일간 30% · 일지 30% · 용신 보완 40%'];
    return { score: score, grade: grade, story: story, basis: basis, glance: glance, parts: { stem: sr, branch: br, s12: s12, s21: s21 } };
  }
  // 그룹 전체 오행 균형
  function groupBalance(list) {
    var es = [0, 0, 0, 0, 0];
    list.forEach(function (x) { for (var e = 0; e < 5; e++) es[e] += x.a.es[e] / x.a.total; });
    var T = es.reduce(function (p, q) { return p + q; }, 0), pct = es.map(function (v) { return v / T; });
    var hi = pct.indexOf(Math.max.apply(null, pct)), lo = pct.indexOf(Math.min.apply(null, pct));
    var giver = list.map(function (x) { return [x.n, x.a.es[lo] / x.a.total]; }).sort(function (p, q) { return q[1] - p[1]; })[0];
    var txt = '모두 모였을 때 ' + EHG[hi] + '(' + E_KO[hi] + ') 기운이 ' + Math.round(pct[hi] * 100) + '%로 가장 많아, ' + ['성장과 새 출발', '열정과 표현', '안정과 신뢰', '결단과 원칙', '지혜와 유연함'][hi] + '의 기운이 모임의 분위기를 이끕니다. ' + (pct[hi] >= 0.3 ? '다만 지나치면 ' + EM[hi][2] + '. ' : '') + '반대로 ' + EHG[lo] + '(' + E_KO[lo] + ') 기운은 ' + Math.round(pct[lo] * 100) + '%로 가장 적어 ' + EM[lo][3] + '. ' + (giver && giver[1] > 0.12 ? '이 빈자리는 ' + EHG[lo] + ' 기운을 가장 많이 가진 ' + giver[0] + pp(giver[0], '이', '가') + ' 채워 줄 수 있습니다.' : '이 기운은 모임 밖의 사람이나 활동으로 보태면 좋습니다.');
    return { pct: pct, hi: hi, lo: lo, txt: txt };
  }
  var E_EN = ['wood', 'fire', 'earth', 'metal', 'water'];

  /* ---------- 생활 풀이: 명리 풀이와 같은 내용·분량을 그대로 두고, 한자와 명리 용어만 일상어로 옮깁니다 ---------- */
  var EZ_GZ = { '甲': '갑', '乙': '을', '丙': '병', '丁': '정', '戊': '무', '己': '기', '庚': '경', '辛': '신', '壬': '임', '癸': '계', '子': '자', '丑': '축', '寅': '인', '卯': '묘', '辰': '진', '巳': '사', '午': '오', '未': '미', '申': '신', '酉': '유', '戌': '술', '亥': '해' };
  var EZ_EL = { '木': '나무', '火': '불', '土': '흙', '金': '쇠', '水': '물' };
  var EZ_ANI = '쥐소범토끼용뱀말양원숭이닭개돼지';
  var EZ_ZA = ['쥐', '소', '범', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  var EZ_GE = ['큰 나무', '풀꽃', '해', '촛불', '큰 산', '논밭 흙', '바위·무쇠', '보석', '큰물', '빗물'];
  function bat(w) { for (var i = w.length - 1; i >= 0; i--) { var c = w.charCodeAt(i) - 0xAC00; if (c >= 0 && c < 11172) return c % 28; if (/[0-9]/.test(w[i])) return '0136784'.indexOf(w[i]) >= 0 ? 1 : 0; } return 0; }
  var JOSA = { '이': ['이', '가'], '가': ['이', '가'], '을': ['을', '를'], '를': ['을', '를'], '은': ['은', '는'], '는': ['은', '는'], '과': ['과', '와'], '와': ['과', '와'], '이라': ['이라', '라'], '라': ['이라', '라'], '이며': ['이며', '며'], '며': ['이며', '며'], '이고': ['이고', '고'], '이나': ['이나', '나'], '이에요': ['이에요', '예요'], '예요': ['이에요', '예요'], '으로': ['으로', '로'], '로': ['으로', '로'], '이면': ['이면', '면'], '이자': ['이자', '자'] };
  function ezJosa(w, j) { if (!j) return ''; var v = JOSA[j]; if (!v) return j; var b = bat(w); if (j === '으로' || j === '로') return b && b !== 8 ? '으로' : '로'; return b ? v[0] : v[1]; }
  var JRE = '(으로|이라|이며|이고|이나|이에요|예요|이면|이자|이|가|을|를|은|는|과|와|라|며|로)?';
  // [용어, 쉬운 말, 뒤에 오면 안 되는 글자]
  var EZ_T = [
    ['조후용신', '계절 균형을 잡아 주는 기운'], ['희용운', '반가운 기운의 운'], ['기구운', '부담 되는 운'], ['한신운', '크게 상관없는 운'], ['희용', '반가운 기운'], ['기구', '부담 되는 기운'],
    ['용신', '나를 살리는 기운'], ['희신', '나를 돕는 기운'], ['기신', '부담 되는 기운'], ['구신', '부담을 키우는 기운'], ['한신', '크게 상관없는 기운'], ['상신', '도우미 기운'], ['희기', '반가움과 부담'],
    ['조후', '계절의 균형'], ['설기법', '흘려보내는 법'], ['제화법', '다스리는 법'], ['용신법', '살리는 기운 쓰는 법'], ['설기', '흘려보냄'], ['제화', '눌러 다스림'], ['왕지', '기운이 가장 센 글자'], ['본기', '본래 기운'], ['중기', '가운데 기운'], ['한난조습', '춥고 덥고 메마르고 축축함'], ['병약설', '병과 약으로 보는 법'], ['병약', '병과 약'],
    ['식상생재', '재주가 돈을 낳음'], ['식신생재', '재주가 돈을 낳음'], ['상관생재', '말솜씨가 돈을 낳음'], ['상관견관', '말솜씨가 일과 부딪힘'], ['재다신약', '돈은 많은데 내 힘이 약함'], ['살인상생', '압박이 배움으로 이어짐'], ['식신제살', '재주로 압박을 다스림'], ['재다', '돈 기운이 많음'], ['반극', '거꾸로 누름'], ['극충', '누르고 부딪힘'], ['합국', '모여 이룬 기운'], ['무관', '상관없음', '심'], ['재생관', '돈이 일을 키움'], ['관인상생', '일과 배움이 서로 받침'], ['재극인', '돈 일이 배움을 누름'], ['식상제관', '재주로 일의 부담을 다스림'], ['인성제식', '배움이 재주를 누름'], ['관살제겁', '일의 책임이 경쟁을 누름'], ['비겁탈재', '경쟁이 돈을 가져감'], ['비겁생식', '동료가 재주를 키움'], ['인생비', '도움이 나를 키움'], ['군겁쟁재', '여럿이 돈을 두고 다툼'],
    ['생극제화', '서로 살리고 누르는 관계'], ['형충회합', '얽힘·부딪힘·모임·짝'], ['형충파해', '얽힘·부딪힘·어긋남·서운함'], ['합충', '짝과 부딪힘'],
    ['칠살', '강한 압박'], ['비겁', '동료·경쟁 기운'], ['식상', '표현·재주 기운'], ['재성', '돈 기운'], ['관성', '일·책임 기운'], ['관살', '일·책임 기운'], ['인성', '배움·도움 기운'],
    ['비견', '나와 같은 기운'], ['겁재', '경쟁하는 기운'], ['식신', '재주·먹을복 기운'], ['상관', '표현·말솜씨 기운', '없|하'], ['편재', '큰돈·활동하는 돈 기운'], ['정재', '꾸준한 돈 기운'], ['편관', '강한 책임 기운'], ['정관', '바른 일·명예 기운'], ['편인', '독특한 배움 기운'], ['정인', '어머니 같은 도움 기운'], ['효신', '도움이 지나쳐 막힘'],
    ['십성', '열 가지 기운'], ['십신', '열 가지 기운'], ['오행', '다섯 기운'],
    ['종재격', '돈을 따르는 틀'], ['종살격', '책임을 따르는 틀'], ['종아격', '재주를 따르는 틀'], ['종강격', '센 기운을 따르는 틀'], ['종왕격', '센 기운을 따르는 틀'], ['화기격', '기운이 바뀌는 틀'],
    ['정관격', '바른 일 틀'], ['편관격', '강한 책임 틀'], ['칠살격', '강한 책임 틀'], ['정재격', '꾸준한 돈 틀'], ['편재격', '큰돈 틀'], ['식신격', '재주 틀'], ['상관격', '표현 틀'], ['정인격', '돌봄·배움 틀'], ['편인격', '독특한 배움 틀'], ['건록격', '자립 틀'], ['양인격', '승부사 틀'], ['월겁격', '승부사 틀'], ['평격', '평범한 틀'],
    ['격국', '타고난 틀'], ['성격', '틀이 잘 짜임', '이 |은 |이고|과 '], ['파격', '틀이 흔들림'], ['패격', '틀이 무너짐'], ['성패', '틀이 잘 짜였는지'], ['구응', '도와주는 기운'],
    ['천을귀인', '귀한 사람이 돕는 별'], ['천덕귀인', '하늘이 돕는 별'], ['월덕귀인', '달이 돕는 별'], ['태극귀인', '처음과 끝을 돕는 별'], ['학당귀인', '배움의 별'], ['문창귀인', '글솜씨의 별'], ['천덕', '하늘이 돕는 별'], ['월덕', '달이 돕는 별'], ['태극', '처음과 끝을 돕는 별'], ['학당', '배움의 별'], ['문창', '글솜씨의 별'], ['금여', '좋은 짝의 별'], ['괴강', '굳센 기운의 별'], ['일덕', '착한 덕의 별'], ['일귀', '귀한 날의 별'], ['금신', '쇠처럼 단단한 별'], ['백호', '사고 조심하는 별'], ['양인', '날 선 칼의 별'],
    ['역마살', '이동·변화의 별'], ['도화살', '인기·매력의 별'], ['화개살', '혼자 깊어지는 별'], ['망신살', '체면 조심하는 별'], ['겁살', '빼앗김 조심하는 별'], ['재살', '갇힘 조심하는 별'], ['천살', '하늘 뜻 따르는 별'], ['지살', '자리 옮기는 별'], ['년살', '인기·매력의 별'], ['월살', '막힘 조심하는 별'], ['육해살', '지치기 쉬운 별'], ['반안살', '안정·승진의 별'], ['장성살', '이끄는 사람의 별'], ['십이신살', '열두 별'], ['신살', '별'], ['귀인', '돕는 별'],
    ['진공망', '완전히 빈자리'], ['공망', '빈자리'], ['해공', '빈자리가 풀림'], ['전실', '빈자리가 채워짐'], ['진공', '완전히 빈자리'],
    ['십이운성', '자리별 힘'], ['장생지', '막 시작하는 자리'], ['건록지', '제자리를 잡은 자리'], ['제왕지', '가장 센 자리'], ['관대지', '어른이 되는 자리'], ['목욕지', '꾸미는 자리'], ['운성', '자리별 힘'], ['장생', '막 시작하는 힘'], ['목욕', '꾸미고 흔들리는 힘'], ['관대', '어른이 되는 힘'], ['건록', '제자리를 잡은 힘'], ['제왕', '가장 센 힘'],
    ['지장간', '속에 숨은 기운'], ['사령', '이달을 맡은 기운'], ['월령', '태어난 달의 계절'], ['투출', '겉으로 드러남'], ['투청', '겉으로 맑게 드러남'], ['통근', '뿌리 내림'], ['득령', '계절의 힘을 얻음'], ['실령', '계절의 힘을 못 얻음'], ['득지', '앉은 자리의 힘을 얻음'], ['득세', '주변의 힘을 얻음'], ['통관', '맞선 기운을 이어 줌'], ['원류', '기운의 흐름'], ['진신', '참된 기운'], ['가신', '가짜 기운'], ['유정', '정이 통함'], ['유력', '힘이 있음'], ['회국', '기운이 모임'], ['합거', '짝을 지어 묶임'], ['합반', '짝 때문에 묶임'], ['합화', '짝을 지어 기운이 바뀜'], ['해동', '언 것이 풀림'], ['조토', '메마른 흙'], ['습토', '축축한 흙'], ['조열', '메마르고 더움'], ['한습', '춥고 축축함'], ['숙살', '거두어들이는 서늘함'], ['복음', '같은 글자가 겹침'], ['반음', '정반대 글자가 맞섬'],
    ['신강한 사주', '내 힘이 센 사주'], ['신약한 사주', '내 힘이 약한 사주'], ['태강한 사주', '내 힘이 아주 센 사주'], ['태약한 사주', '내 힘이 아주 약한 사주'], ['신강한', '내 힘이 센'], ['신약한', '내 힘이 약한'], ['태강한', '내 힘이 아주 센'], ['태약한', '내 힘이 아주 약한'], ['신강해', '내 힘이 세'], ['신약해', '내 힘이 약해'], ['신강', '내 힘이 센 사주'], ['신약', '내 힘이 약한 사주'], ['태강', '내 힘이 아주 센 사주'], ['태약', '내 힘이 아주 약한 사주'], ['중화', '내 힘이 고른 사주'], ['강약', '기운의 세기'],
    ['천간합', '윗글자끼리 짝'], ['천간충', '윗글자끼리 부딪힘'], ['지지충', '아랫글자끼리 부딪힘'], ['육합', '짝 맞춤'], ['삼합', '세 글자 모임'], ['반합', '반쯤 모임'], ['방합', '계절 모임'], ['자형', '스스로 얽힘'], ['상생', '서로 살림'], ['상극', '서로 누름'], ['비화', '같은 기운끼리 어울림'],
    ['지장간', '속에 숨은 기운'], ['천간', '윗글자'], ['지지', '아랫글자'], ['원국', '타고난 사주'], ['명조', '사주'],
    ['년주', '태어난 해'], ['월주', '태어난 달'], ['일주', '태어난 날'], ['시주', '태어난 시'],
    ['년간', '태어난 해 윗글자'], ['월간', '태어난 달 윗글자'], ['년지', '태어난 해 아랫글자'], ['월지', '태어난 달 아랫글자'], ['일지', '배우자 자리'], ['시지', '태어난 시 아랫글자'], ['일간', '나를 뜻하는 글자'],
    ['대운', '10년 운'], ['세운', '한 해 운'], ['년운', '한 해 운'], ['월운', '한 달 운'], ['일운', '하루 운'], ['오늘의 일진', '오늘의 기운'], ['오늘 일진', '오늘 기운'], ['일진', '그날의 기운'], ['간지', '글자'],
    ['일진내정', '그날 찾아오는 일'], ['택일', '날 고르기'], ['발복', '복이 피어남'], ['성정', '타고난 성품'], ['총론', '전체 풀이'], ['수성', '지켜 냄'], ['태과', '지나침'], ['불급', '모자람'], ['회복탄력성', '다시 일어서는 힘']
  ];
  EZ_T.sort(function (a, b) { return b[0].length - a[0].length; });
  var EZ_RE = EZ_T.map(function (x) { return [new RegExp(x[0] + '(\\([^()]*\\))?' + JRE + (x[2] ? '(?!' + x[2] + ')' : ''), 'g'), x[1], x[0]]; });
  var EZ_UN = { 쇠: '기운이 꺾이는 자리', 병: '기운이 약해지는 자리', 사: '기운이 멈추는 자리', 묘: '기운이 저장되는 자리', 절: '기운이 끊기는 자리', 태: '기운이 새로 생기는 자리', 양: '기운을 기르는 자리' };
  function ezZA(r) { return r.split('').map(function (c) { var i = ZHI.indexOf(c); return i >= 0 ? EZ_GZ[c] + '(' + EZ_ZA[i] + ')' : EZ_GZ[c] + '(' + EZ_EL['木火土金水'[Math.floor(GAN.indexOf(c) / 2)]] + ')'; }).join('·'); }
  function ezGZ(s) { return s.replace(/[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥]/g, function (c) { return EZ_GZ[c]; }); }
  var EZ_VERB = [[/생(하는|하고|하면|하거나|하며|하여|해 주|해|합니다|한다)/g, { 하는: '살리는', 하고: '살리고', 하면: '살리면', 하거나: '살리거나', 하며: '살리며', 하여: '살려', '해 주': '살려 주', 해: '살려', 합니다: '살립니다', 한다: '살린다' }],
    [/극충하여/g, { '': '누르고 부딪혀' }], [/극(하는|하고|하면|하여|해|합니다|당하)/g, { 하는: '누르는', 하고: '누르고', 하면: '누르면', 하여: '눌러', 해: '눌러', 합니다: '누릅니다', 당하: '눌리' }],
    [/왕(한|해|하면|하고|하여|합니다)/g, { 한: '센', 해: '세져', 하면: '세면', 하고: '세고', 하여: '세져', 합니다: '셉니다' }]];
  var EZ_ONE = { 재: '돈', 관: '일', 인: '배움', 식: '재주', 살: '압박', 격: '틀', 국: '기운 모임', 녹: '제자리 힘' };
  function ez(t, cell12) {
    if (t == null) return t; t = String(t);
    if (!/[一-鿿가-힣]/.test(t)) return t;
    if (cell12) { var tt = t.trim(); if (EZ_UN[tt]) return t.replace(tt, EZ_UN[tt].replace(' 자리', '')); }
    t = t.replace(/「[^」]*」(이라|라고|이라고|라)?\s*/g, '');
    t = t.replace(/「[^」]*」/g, '');
    t = t.replace(/(?<!출처\s?:?\s*)(?:\s*(적천수|원주|임철초|자평진전|궁통보감|삼명통회|연해자평|명리정종|원문)\s*[:,]?\s*)+(?=[.,]|$)/g, '').replace(/\s*:\s*(?=[.,]|$)/g, '').replace(/[,.]\s*([,.])/g, '$1').replace(/\s+\./g, '.');
    // 간지 짝의 관계
    t = t.replace(/([子丑寅卯辰巳午未申酉戌亥]{2,3})\s?(충|형|파|해)(?=(?:이|을|은|과|으로|의|이라)?(?:[^가-힣]|$))/g, function (m, a, b) { return ezZA(a) + ' ' + { 충: '부딪힘', 형: '얽힘', 파: '어긋남', 해: '서운함' }[b]; });
    t = t.replace(/([甲乙丙丁戊己庚辛壬癸]{2})\s?(충|합)(?=(?:이|을|은|과|으로|의|이라)?(?:[^가-힣]|$))/g, function (m, a, b) { return ezZA(a) + ' ' + (b === '충' ? '부딪힘' : '짝'); });
    t = t.replace(/([甲乙丙丁戊己庚辛壬癸])([木火土金水])/g, function (m, g, e) { return EZ_GZ[g] + '(' + EZ_EL[e] + ')'; });
    // 두 글자 간지(기둥)는 한글 읽기로, 바로 뒤의 같은 읽기는 겹치지 않게
    t = t.replace(/([가-힣])?([甲乙丙丁戊己庚辛壬癸])([子丑寅卯辰巳午未申酉戌亥])(\s*([가-힣]{2})(?![가-힣]))?/g, function (m, pre, g, z, sp, ko) { var r = EZ_GZ[g] + EZ_GZ[z]; return (pre ? pre + ' ' : '') + r + (sp ? (ko === r ? '' : sp) : ''); });
    // 괄호 안: 한자 조각은 빼고 풀이만 남김
    t = t.replace(/\(([^()]*)\)/g, function (m, x) {
      if (!/[一-鿿]/.test(x)) return m;
      if (/^[甲乙丙丁戊己庚辛壬癸子丑寅卯辰巳午未申酉戌亥·,\s]+$/.test(x)) return '(' + ezGZ(x) + ')';
      if (/^[木火土金水]$/.test(x)) return '(' + EZ_EL[x] + ')';
      var parts = x.split(/[·,]\s*/).filter(function (q) { return !/[一-鿿]/.test(q) && q.trim(); });
      return parts.length ? '(' + parts.join(', ') + ')' : '';
    });
    t = t.replace(/([木火土金水])([木火土金水])(?![국])/g, function (m, a, b) { return EZ_EL[a] + '·' + EZ_EL[b]; });
    t = t.replace(/([목화토금수])\(([木火土金水])\)/g, function (m, a, b) { return EZ_EL[b]; });
    t = t.replace(/(나무|불|흙|쇠|물)\(([목화토금수])\)/g, '$1');
    t = t.replace(/([木火土金水])\s?(국|기운|운)/g, function (m, a, b) { return EZ_EL[a] + ' ' + (b === '국' ? '기운 모임' : b); });
    t = t.replace(/[木火土金水]/g, function (c) { return EZ_EL[c]; });
    t = t.replace(/(용신|희신|기신|구신|한신|병|약|기운) ([목화토금수])(의|이|가|을|를|은|는)?(?![가-힣])/g, function (m, a, b, j) { var w = EZ_EL['木火土金水'['목화토금수'.indexOf(b)]]; return a + ' ' + w + ezJosa(w, j); });
    t = t.replace(/(?<![가-힣])([목화토금수])\s?(기운|국)(?![가-힣])/g, function (m, b, k) { return EZ_EL['木火土金水'['목화토금수'.indexOf(b)]] + ' ' + (k === '국' ? '기운 모임' : k); });
    t = t.replace(/내 일간/g, '일간');
    t = t.replace(/(^|[^가-힣])시간(?=\s*[\u4e00-\u9fff·)]|\s[갑을병정무기경신임계]\()/g, '$1태어난 시 윗글자');
    // 12운성
    t = t.replace(/(일간|용신|기신) (쇠|병|사|묘|절|태|양)(?![가-힣])/g, function (m, a, b) { return a + ' ' + EZ_UN[b]; });
    t = t.replace(/(?<![가-힣])(쇠|병|사|묘|절|태|양)(?=에 놓|에서 시작)/g, function (m, a) { return EZ_UN[a]; });
    // 관계 한 글자
    t = t.replace(/(·|은|는|과|와|자리|일지) (충|형|파|해)(로|이|가|을|는|은|와|과|이라|라)?(?=[^가-힣(]|$)/g, function (m, a, b, j) { var w = { 충: '부딪힘', 형: '얽힘', 파: '어긋남', 해: '서운함' }[b]; return a + ' ' + w + ezJosa(w, j); });
    t = t.replace(/(^|[\s(·,])충(이|을|은|과|으로|이라)?(?=[\s,.)·]|입니다|하|$)/g, function (m, a, j) { return a + '부딪힘' + ezJosa('부딪힘', j); });
    t = t.replace(/(^|[\s(·,])충·합/g, '$1부딪힘·짝');
    // 용어
    EZ_RE.forEach(function (r) { t = t.replace(r[0], function (m, pa, j) { return r[1] + (pa || '') + ezJosa(r[1], j); }); });
    EZ_VERB.forEach(function (v) { t = t.replace(v[0], function (m, k) { return v[1][k || ''] || m; }); });
    t = t.replace(/(^|[^가-힣])(재|관|인|식|살|격|국|녹)(을|를|이|가|은|는|의|으로|로|에|과|와)(?![가-힣])/g, function (m, a, w, j) { var r = EZ_ONE[w]; return a + r + ezJosa(r, j); });
    // 남은 한 글자 간지: 읽기와 뜻
    t = t.replace(/[甲乙丙丁戊己庚辛壬癸]+/g, function (r) { return ezZA(r); });
    t = t.replace(/[子丑寅卯辰巳午未申酉戌亥]+/g, function (r) { return r.split('').map(function (c) { return EZ_GZ[c] + '(' + EZ_ZA[ZHI.indexOf(c)] + ')'; }).join('·'); });
    t = t.replace(/\)\((나무|불|흙|쇠|물|쥐|소|범|토끼|용|뱀|말|양|원숭이|닭|개|돼지)\)/g, ')');
    t = t.replace(/[一-鿿]+/g, '');
    t = t.replace(/(나무|불|흙|쇠|물)\((나무|불|흙|쇠|물|목|화|토|금|수)\)/g, '$1');
    t = t.replace(/(부담 되는|부담을 키우는|나를 살리는|나를 돕는|반가운|크게 상관없는) 기운 (나무|불|흙|쇠|물) 기운/g, '$1 $2 기운');
    t = t.replace(/(^|[\s,·])병(?= (나무|불|흙|쇠|물)(?![가-힣]))/g, '$1문제 되는 기운');
    t = t.replace(/(나무|불|흙|쇠|물)(은|는|이|가|을|를|과|와|으로|로)(?![가-힣])/g, function (m, w, j) { return w + ezJosa(w, j); });
    t = t.replace(/([가-힣])((?:\([^()]*\))+)(이|가|을|를|은|는|과|와|으로|로)(?![가-힣])/g, function (m, w, pa, j) { return w + pa + ezJosa(w, j); });
    t = t.replace(/\(([^()]+)\)/g, function (m, x, i, all) { return all.slice(Math.max(0, i - x.length), i) === x ? '' : m; });
    t = t.replace(/틀의 틀/g, '틀').replace(/사주 사주/g, '사주').replace(/\s*원문\s*:?\s*$/, '');
    t = t.replace(/\(\s*\)/g, '').replace(/\s+([,.)])/g, '$1').replace(/ {2,}/g, ' ').replace(/([^.])\.{2}(?!\.)/g, '$1.').replace(/[,.]\s*([,.])/g, '$1');
    if (/^\s*[.,]\s*$/.test(t)) return '';
    return t;
  }

  return { ez: ez, glossary: glossary, period: period, gunghap: gunghap, groupBalance: groupBalance, natal: natal, analyze: analyze, day: day, score: score, dayMark: dayMark, grade: grade, GROUP: GROUP, E_KO: E_KO };
});
