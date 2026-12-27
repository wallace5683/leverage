/* 사주 계산 핵심 로직. 브라우저(window.SajuCore)와 Node(require) 양쪽에서 씁니다.
   만세력 자체(절기·간지·음력·대운 시작점)는 lunar-javascript 에 맡기고,
   여기서는 한국식 시간 보정, 십신, 12운성, 합충, 운 찾기만 합니다. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(require('lunar-javascript'));
  else root.SajuCore = factory(root);
})(this, function (L) {
  var Solar = L.Solar, Lunar = L.Lunar;
  var GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  var GAN_KO = '갑을병정무기경신임계', ZHI_KO = '자축인묘진사오미신유술해';
  var ELEM = ['wood', 'fire', 'earth', 'metal', 'water'];
  var ZHI_ELEM = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4];
  var ZHI_MAIN = [9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8]; // 지지 본기(정기) 천간
  var TEN = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  var STAGE = ['장생', '목욕', '관대', '건록', '제왕', '쇠', '병', '사', '묘', '절', '태', '양'];
  var STAGE_START = [11, 6, 2, 9, 2, 9, 5, 0, 8, 3];

  function tenGod(me, other) { // 둘 다 천간 index
    var rel = (Math.floor(other / 2) - Math.floor(me / 2) + 5) % 5;
    return TEN[rel][(me % 2) === (other % 2) ? 0 : 1];
  }
  function gi(ch) { return GAN.indexOf(ch); }
  function zi(ch) { return ZHI.indexOf(ch); }
  function stage(dayGan, z) {
    var s = STAGE_START[dayGan];
    return STAGE[dayGan % 2 === 0 ? (z - s + 12) % 12 : (s - z + 12) % 12];
  }
  // 간지 한 기둥을 일간 기준으로 풀어줌
  function pillar(gz, dayGan) {
    if (!gz || gz.length < 2) return null;
    var g = gi(gz[0]), z = zi(gz[1]);
    var p = { gz: gz, ko: GAN_KO[g] + ZHI_KO[z], g: g, z: z, ge: ELEM[Math.floor(g / 2)], ze: ELEM[ZHI_ELEM[z]] };
    if (dayGan != null) { p.tg = tenGod(dayGan, g); p.tz = tenGod(dayGan, ZHI_MAIN[z]); p.stage = stage(dayGan, z); }
    return p;
  }

  // 한국 썸머타임(시작·끝, 현지 시계 기준). 1948~60, 1987~88.
  var DST = [
    [1948, 6, 1, 0, 1948, 9, 13, 0], [1949, 4, 3, 0, 1949, 9, 11, 0], [1950, 4, 1, 0, 1950, 9, 10, 0],
    [1951, 5, 6, 0, 1951, 9, 9, 0], [1955, 5, 5, 0, 1955, 9, 9, 0], [1956, 5, 20, 0, 1956, 9, 30, 0],
    [1957, 5, 5, 0, 1957, 9, 22, 0], [1958, 5, 4, 0, 1958, 9, 21, 0], [1959, 5, 3, 0, 1959, 9, 20, 0],
    [1960, 5, 1, 0, 1960, 9, 18, 0], [1987, 5, 10, 2, 1987, 10, 11, 3], [1988, 5, 8, 2, 1988, 10, 9, 3]
  ];
  function utcMs(y, m, d, h, mi) { return Date.UTC(y, m - 1, d, h || 0, mi || 0); }
  function inDst(t) {
    for (var i = 0; i < DST.length; i++) {
      var r = DST[i];
      if (t >= utcMs(r[0], r[1], r[2], r[3]) && t < utcMs(r[4], r[5], r[6], r[7])) return true;
    }
    return false;
  }
  // 그 시각 한국 표준시의 UTC 오프셋(분). 1954.3.21~1961.8.9 는 UTC+8:30.
  function kstOffset(t) {
    return (t >= utcMs(1954, 3, 21, 0) && t < utcMs(1961, 8, 10, 0)) || t < utcMs(1912, 1, 1, 0) ? 510 : 540;
  }
  function fromMs(t) {
    var d = new Date(t);
    return Solar.fromYmdHms(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), 0);
  }

  /* 명식 계산.
     b = {y,m,d,h,mi,timeKnown,calendar:'solar'|'lunar',leap,gender:1|0,lon:경도 or null,dst:bool,ziSect:1|2}
     년·월주와 대운은 절입 '순간'으로(시계를 UTC+8로 바꿔 lunar-javascript 절기와 비교),
     일·시주는 출생지 지방평균시(경도 보정)로 정합니다. */
  function chart(b) {
    var h = b.timeKnown ? b.h : 12, mi = b.timeKnown ? b.mi : 0, sol;
    if (b.calendar === 'lunar') {
      sol = Lunar.fromYmdHms(b.y, b.leap ? -b.m : b.m, b.d, h, mi, 0).getSolar();
    } else sol = Solar.fromYmdHms(b.y, b.m, b.d, h, mi, 0);
    var clock = utcMs(sol.getYear(), sol.getMonth(), sol.getDay(), sol.getHour(), sol.getMinute());
    var notes = [], dstOn = b.timeKnown && b.dst !== false && inDst(clock);
    if (dstOn) { clock -= 3600000; notes.push('썸머타임 기간이라 1시간을 뺐습니다'); }
    var off = kstOffset(clock);
    var utc = clock - off * 60000;
    var abs = fromMs(utc + 480 * 60000); // lunar-javascript 기준(UTC+8) 시계
    var loc = b.lon && b.timeKnown ? fromMs(utc + Math.round(b.lon * 4) * 60000) : fromMs(clock);
    if (b.lon && b.timeKnown) {
      var diff = Math.round(b.lon * 4) - off;
      notes.push('경도 ' + b.lon + '° 보정: ' + (diff > 0 ? '+' : '−') + Math.abs(diff) + '분 → 지방시 ' + pad(loc.getHour()) + ':' + pad(loc.getMinute()));
    }
    var ecA = abs.getLunar().getEightChar(); ecA.setSect(2);
    var ecL = loc.getLunar().getEightChar(); ecL.setSect(b.ziSect || 1);
    var dayGan = gi(ecL.getDayGan());
    var yun = ecA.getYun(b.gender, 2);
    var st = yun.getStartSolar();
    var start = { y: st.getYear(), m: st.getMonth(), d: st.getDay() };
    var dys = yun.getDaYun(11).slice(1).map(function (dy, i) {
      return { p: pillar(dy.getGanZhi(), dayGan), y: start.y + 10 * i, m: start.m, d: start.d, age: dy.getStartAge() };
    });
    return {
      solar: sol, notes: notes, dayGan: dayGan, timeKnown: b.timeKnown, gender: b.gender,
      year: pillar(ecA.getYear(), dayGan), month: pillar(ecA.getMonth(), dayGan),
      day: pillar(ecL.getDay(), dayGan), time: b.timeKnown ? pillar(ecL.getTime(), dayGan) : null,
      forward: yun.isForward(), start: start,
      startText: yun.getStartYear() + '년 ' + yun.getStartMonth() + '개월 ' + yun.getStartDay() + '일',
      daYun: dys,
      hide: { year: ecA.getYearHideGan(), month: ecA.getMonthHideGan(), day: ecL.getDayHideGan(), time: b.timeKnown ? ecL.getTimeHideGan() : [] },
      kong: ecL.getDayXunKong(),
      // 그 달의 중기(中氣: 雨水·春分·穀雨·小滿·夏至·大暑·處暑·秋分·霜降·小雪·冬至·大寒)를 지나서 났는지
      jieDays: (function () { var j = abs.getLunar().getPrevJie(); return j ? abs.getJulianDay() - j.getSolar().getJulianDay() : null; })(),
      late: (function () { var lu = abs.getLunar(), j = lu.getPrevJie(), q = lu.getPrevQi(); return !!(j && q && q.getSolar().toYmdHms() > j.getSolar().toYmdHms()); })()
    };
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymdNum(y, m, d) { return y * 10000 + m * 100 + d; }

  // 하루치 정보. 년·월운은 그날 한국시간 23:59 기준(절입일부터 새 달로 표시).
  function day(y, m, d, c) {
    var noon = Solar.fromYmdHms(y, m, d, 12, 0, 0), lu = noon.getLunar();
    var late = Solar.fromYmdHms(y, m, d, 22, 59, 0).getLunar();
    var o = {
      y: y, m: m, d: d, lm: Math.abs(lu.getMonth()), ld: lu.getDay(), leap: lu.getMonth() < 0,
      ilgin: pillar(lu.getDayInGanZhi()), wol: pillar(late.getMonthInGanZhiExact()), se: pillar(late.getYearInGanZhiExact())
    };
    var jq = lu.getJieQi();
    if (jq) {
      var t = lu.getCurrentJieQi().getSolar();
      var k = new Date(Date.UTC(t.getYear(), t.getMonth() - 1, t.getDay(), t.getHour() + 1, t.getMinute()));
      o.jq = { name: jq, time: pad(k.getUTCHours()) + ':' + pad(k.getUTCMinutes()), jie: isJie(jq) };
    }
    if (c) {
      var dg = c.dayGan;
      o.il = pillar(o.ilgin.gz, dg); o.wol = pillar(o.wol.gz, dg); o.se = pillar(o.se.gz, dg);
      var n = ymdNum(y, m, d), dy = null;
      for (var i = 0; i < c.daYun.length; i++) if (n >= ymdNum(c.daYun[i].y, c.daYun[i].m, c.daYun[i].d)) dy = c.daYun[i];
      o.dae = dy ? dy.p : null;
      o.il.un = [{ k: '세운', g: o.se.g, z: o.se.z }, { k: '월운', g: o.wol.g, z: o.wol.z }]; // 일진은 그해 세운·그달 월운과 함께 봅니다(reading.js unAdj)
      o.rel = relations(o.il, c);
    }
    return o;
  }
  var JIE = '立春惊蛰清明立夏芒种小暑立秋白露寒露立冬大雪小寒'.match(/../g);
  function isJie(n) { return JIE.indexOf(n) >= 0; }

  // 일운과 원국 사이의 천간합·충, 지지 육합·충 (예: 乙庚합 (년간))
  function relations(p, c) {
    var out = [], cols = [['년', c.year], ['월', c.month], ['일', c.day], ['시', c.time]];
    cols.forEach(function (col) {
      var q = col[1]; if (!q) return;
      var dg = Math.abs(p.g - q.g), a = p.gz[0] + q.gz[0], b = p.gz[1] + q.gz[1];
      if (dg === 5) out.push(a + '합 (' + col[0] + '간)');
      if (dg === 6 && Math.min(p.g, q.g) < 4) out.push(a + '충 (' + col[0] + '간)');
      if (Math.abs(p.z - q.z) === 6) out.push(b + '충 (' + col[0] + '지)');
      if ((p.z + q.z) % 12 === 1) out.push(b + '합 (' + col[0] + '지)');
    });
    return out;
  }

  var JQ_KO = { '冬至': '동지', '小寒': '소한', '大寒': '대한', '立春': '입춘', '雨水': '우수', '惊蛰': '경칩', '春分': '춘분', '清明': '청명', '谷雨': '곡우', '立夏': '입하', '小满': '소만', '芒种': '망종', '夏至': '하지', '小暑': '소서', '大暑': '대서', '立秋': '입추', '处暑': '처서', '白露': '백로', '秋分': '추분', '寒露': '한로', '霜降': '상강', '立冬': '입동', '小雪': '소설', '大雪': '대설' };
  // 세운 한 해(입춘~다음 해 소한 전)의 열두 절월: 절입일(한국시간)과 끝날, 월주
  function jieMonths(Y, c) {
    var out = [];
    for (var k = 0; k < 12; k++) {
      var yy = Y + Math.floor((1 + k) / 12), mm = (1 + k) % 12 + 1;
      var t = Solar.fromYmd(yy, mm, 15).getLunar().getPrevJie().getSolar();
      var kst = new Date(Date.UTC(t.getYear(), t.getMonth() - 1, t.getDay(), t.getHour() + 1, t.getMinute()));
      out.push({ y: kst.getUTCFullYear(), m: kst.getUTCMonth() + 1, d: kst.getUTCDate(), p: day(yy, mm, 15, c).wol });
    }
    out.forEach(function (x, i) {
      var n = out[i + 1], e;
      if (n) e = new Date(Date.UTC(n.y, n.m - 1, n.d - 1));
      else { var t2 = Solar.fromYmd(Y + 1, 2, 15).getLunar().getPrevJie().getSolar(), k2 = new Date(Date.UTC(t2.getYear(), t2.getMonth() - 1, t2.getDay(), t2.getHour() + 1, t2.getMinute())); e = new Date(Date.UTC(k2.getUTCFullYear(), k2.getUTCMonth(), k2.getUTCDate() - 1)); }
      x.ey = e.getUTCFullYear(); x.em = e.getUTCMonth() + 1; x.ed = e.getUTCDate();
    });
    return out;
  }
  return { chart: chart, day: day, jieMonths: jieMonths, pillar: pillar, tenGod: tenGod, JQ_KO: JQ_KO, GAN_KO: GAN_KO, ZHI_KO: ZHI_KO };
});
