/* VSM Scholars — personalised course brochure.
   Builds a 4-page A4 PDF in the browser. jsPDF is fetched only on first use. */
(function () {
  var INK = [10, 15, 12], MUT = [92, 103, 97], LINE = [228, 232, 229];
  var G = [15, 169, 88];            /* set per course before drawing */
  var GTXT = [255, 255, 255];       /* text that sits on G */
  function hex2rgb(h) {
    h = String(h || '').replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  var M = 18, W = 210, H = 297, data = null, lib = null;
  var WA = 'https://wa.me/917668072336';

  function load(src) {
    return new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = src; s.onload = ok; s.onerror = function () { no(new Error('load ' + src)); };
      document.head.appendChild(s);
    });
  }
  async function ready() {
    if (!data) data = await (await fetch('/brochure-data.json')).json();
    if (!lib) { await load('/vendor/jspdf.min.js'); lib = window.jspdf.jsPDF; }
    return { data: data, jsPDF: lib };
  }

  /* age gives us one honest, tailored line — the reason we ask for it */
  function fitLine(age, course) {
    var a = parseInt(age, 10);
    if (!a || a < 10 || a > 90) return 'You will be on live client work in the first weeks, not at the end of the course.';
    if (a <= 21) return 'Most people your age join while studying. The weekday batches are built for that, and you will have client work in your portfolio before you graduate.';
    if (a <= 27) return 'At your stage the portfolio matters more than the certificate. Everything in ' + course + ' here is built on live client accounts, so you leave with work you can open in an interview.';
    if (a <= 40) return 'Plenty of people join at your stage while already working. Weekend batches exist for exactly that, with the same trainer and the same client work as the weekday batch.';
    return 'A good number of our students join to run marketing for their own business rather than to look for a job. Say so at the demo and the trainer will angle the work that way.';
  }

  function wrap(doc, text, x, y, w, lh) {
    var lines = doc.splitTextToSize(text, w);
    for (var i = 0; i < lines.length; i++) doc.text(lines[i], x, y + i * lh);
    return y + lines.length * lh;
  }
  function foot(doc, d, n) {
    doc.setDrawColor(LINE[0], LINE[1], LINE[2]).setLineWidth(0.3).line(M, H - 16, W - M, H - 16);
    doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(MUT[0], MUT[1], MUT[2]);
    doc.text('VSM Scholars  ·  Meerut & Noida  ·  ' + d.site, M, H - 11);
    doc.link(M, H - 15, 62, 5.5, { url: 'https://' + d.site });
    doc.text(d.phone, W - M, H - 11, { align: 'right' });
    doc.link(W - M - 34, H - 15, 34, 5.5, { url: 'tel:' + d.tel });
    doc.setFontSize(7.5).text(String(n), W / 2, H - 11, { align: 'center' });
  }
  function head(doc, kicker) {
    doc.setFillColor(G[0], G[1], G[2]).rect(0, 0, W, 2.6, 'F');
    doc.setFont('helvetica', 'bold').setFontSize(9).setTextColor(G[0], G[1], G[2]);
    doc.text(kicker.toUpperCase(), M, 18);
  }

  async function build(opts) {
    var r = await ready(), d = r.data;
    var course = d.courses.filter(function (c) { return c.slug === opts.course; })[0] || d.courses[0];
    var name = (opts.name || '').trim().replace(/\s+/g, ' ').slice(0, 42);
    /* the course's own colour carries through the whole document */
    if (course.color) { G = hex2rgb(course.color.c); GTXT = hex2rgb(course.color.cf); }
    else { G = [15, 169, 88]; GTXT = [255, 255, 255]; }

    var doc = new r.jsPDF({ unit: 'mm', format: 'a4' });
    doc.setProperties({ title: course.name + ' — VSM Scholars', author: 'VSM Scholars' });

    /* ---------- 1. cover ---------- */
    doc.setFillColor(INK[0], INK[1], INK[2]).rect(0, 0, W, 150, 'F');
    doc.setFillColor(G[0], G[1], G[2]).rect(0, 0, W, 4, 'F');
    doc.setFont('helvetica', 'bold').setFontSize(13).setTextColor(255, 255, 255);
    doc.text('VSM SCHOLARS', M, 28);
    doc.setFont('helvetica', 'normal').setFontSize(7.6).setTextColor(150, 160, 154);
    doc.text('T H E   D I G I T A L   S C H O O L', M, 34);

    doc.setFont('helvetica', 'bold').setFontSize(34).setTextColor(255, 255, 255);
    var ty = 68, tl = doc.splitTextToSize(course.name, W - M * 2 - 10);
    for (var i = 0; i < tl.length; i++) { doc.text(tl[i], M, ty); ty += 14; }
    doc.setFillColor(G[0], G[1], G[2]).rect(M, ty - 4, 26, 2.4, 'F');

    doc.setFont('helvetica', 'normal').setFontSize(11).setTextColor(190, 198, 193);
    wrap(doc, course.blurb, M, ty + 12, W - M * 2 - 14, 6);

    doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(150, 160, 154);
    doc.text(course.modules.length + ' modules  ·  Meerut & Noida  ·  Weekday, weekend and online batches', M, 136);

    /* personalised strip */
    if (name) {
      doc.setFillColor(246, 249, 247).rect(0, 150, W, 26, 'F');
      doc.setFont('helvetica', 'normal').setFontSize(8.4).setTextColor(MUT[0], MUT[1], MUT[2]);
      doc.text('PREPARED FOR', M, 161);
      doc.setFont('helvetica', 'bold').setFontSize(16).setTextColor(INK[0], INK[1], INK[2]);
      doc.text(name, M, 170);
      doc.setFont('helvetica', 'normal').setFontSize(8).setTextColor(MUT[0], MUT[1], MUT[2]);
      doc.text(new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }), W - M, 170, { align: 'right' });
    }

    var y = name ? 192 : 172;
    doc.setFont('helvetica', 'bold').setFontSize(10.5).setTextColor(INK[0], INK[1], INK[2]);
    doc.text(name ? 'Why this course fits where you are' : 'How this course works', M, y);
    doc.setFont('helvetica', 'normal').setFontSize(10).setTextColor(MUT[0], MUT[1], MUT[2]);
    y = wrap(doc, fitLine(opts.age, course.name), M, y + 7, W - M * 2, 5.6);

    var facts = [
      ['Taught inside a working agency', 'VSM Marketing has run client campaigns since 2021. You work on those accounts, not practice files.'],
      ['One-to-one review', 'Work comes back with notes from the trainer, not a mark out of ten.'],
      ['A portfolio you can defend', 'You leave with work that went out under a client\u2019s name.'],
      ['Rated ' + d.rating + ' on Google', 'By students and parents across both campuses.']
    ];
    y += 8;
    for (var f = 0; f < facts.length; f++) {
      doc.setFillColor(G[0], G[1], G[2]).circle(M + 1.5, y - 1.4, 1.5, 'F');
      doc.setFont('helvetica', 'bold').setFontSize(9.6).setTextColor(INK[0], INK[1], INK[2]);
      doc.text(facts[f][0], M + 7, y);
      doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(MUT[0], MUT[1], MUT[2]);
      y = wrap(doc, facts[f][1], M + 7, y + 5, W - M * 2 - 9, 4.8) + 5;
    }
    foot(doc, d, 1);

    /* ---------- 2 & 3. the modules ---------- */
    var perPage = 4, page = 1;
    for (var mi = 0; mi < course.modules.length; mi++) {
      if (mi % perPage === 0) {
        doc.addPage(); page++;
        head(doc, mi === 0 ? 'What the course covers' : 'What the course covers, continued');
        doc.setFont('helvetica', 'bold').setFontSize(20).setTextColor(INK[0], INK[1], INK[2]);
        doc.text(mi === 0 ? course.modules.length + ' modules, in order' : 'Continued', M, 32);
        y = 46;
      }
      var m = course.modules[mi];
      doc.setFont('helvetica', 'bold').setFontSize(22).setTextColor(233, 238, 234);
      doc.text(String(mi + 1).padStart(2, '0'), M, y + 1);
      doc.setFont('helvetica', 'bold').setFontSize(11.5).setTextColor(INK[0], INK[1], INK[2]);
      doc.text(m.name, M + 14, y);
      doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(MUT[0], MUT[1], MUT[2]);
      var yy = wrap(doc, m.lead, M + 14, y + 5.4, W - M * 2 - 16, 4.7);
      for (var l = 0; l < m.learn.length; l++) {
        doc.setFillColor(G[0], G[1], G[2]).rect(M + 14, yy + 1.1, 1.6, 1.6, 'F');
        doc.setFontSize(8.6);
        yy = wrap(doc, m.learn[l], M + 19, yy + 3, W - M * 2 - 21, 4.3) + 1.4;
      }
      y = yy + 8;
      if ((mi + 1) % perPage === 0 || mi === course.modules.length - 1) foot(doc, d, page);
    }

    /* ---------- 4. admissions, campuses, call ---------- */
    doc.addPage(); page++;
    head(doc, 'Joining a batch');
    doc.setFont('helvetica', 'bold').setFontSize(20).setTextColor(INK[0], INK[1], INK[2]);
    doc.text('How to start', M, 32);
    var steps = [
      ['Book a free demo class', 'Sit in a running batch and watch a normal class. Nothing to pay, nothing owed if you walk away.'],
      ['Talk to the office', 'Course, batch timing and the fee plan in writing, including instalments. We do not publish fees because the right plan depends on your course and batch.'],
      ['Pick your batch', 'Weekday, weekend or online, at Meerut or Noida. A new batch starts every month.'],
      ['Start on live work', 'You are on real client accounts in the first weeks, not at the end.']
    ];
    y = 44;
    for (var s = 0; s < steps.length; s++) {
      doc.setFont('helvetica', 'bold').setFontSize(10.5).setTextColor(G[0], G[1], G[2]);
      doc.text(String(s + 1), M, y);
      doc.setFont('helvetica', 'bold').setFontSize(10.5).setTextColor(INK[0], INK[1], INK[2]);
      doc.text(steps[s][0], M + 7, y);
      doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(MUT[0], MUT[1], MUT[2]);
      y = wrap(doc, steps[s][1], M + 7, y + 5.2, W - M * 2 - 9, 4.7) + 7;
    }

    y += 2;
    doc.setFont('helvetica', 'bold').setFontSize(13).setTextColor(INK[0], INK[1], INK[2]);
    doc.text('Campuses', M, y); y += 8;
    for (var c2 = 0; c2 < d.locations.length; c2++) {
      var L = d.locations[c2];
      doc.setFont('helvetica', 'bold').setFontSize(10).setTextColor(INK[0], INK[1], INK[2]);
      doc.text(L.city, M, y);
      doc.setFont('helvetica', 'normal').setFontSize(9).setTextColor(MUT[0], MUT[1], MUT[2]);
      doc.text(L.line, M, y + 5);
      doc.text(L.hours, M, y + 10);
      y += 18;
    }

    /* call + whatsapp, both tappable in the PDF */
    var bw = W - M * 2, bh = 52;
    doc.setFillColor(INK[0], INK[1], INK[2]).roundedRect(M, y, bw, bh, 3.5, 3.5, 'F');
    doc.setFont('helvetica', 'normal').setFontSize(8.4).setTextColor(150, 160, 154);
    doc.text('TAP EITHER BUTTON BELOW \u2014 THEY WORK FROM THIS FILE', M + 9, y + 11);

    var gap = 7, half = (bw - 18 - gap) / 2, by = y + 17, bhh = 26;

    /* call */
    doc.setFillColor(G[0], G[1], G[2]).roundedRect(M + 9, by, half, bhh, 3, 3, 'F');
    doc.setFont('helvetica', 'bold').setFontSize(12.5).setTextColor(GTXT[0], GTXT[1], GTXT[2]);
    doc.text('Call us now', M + 9 + half / 2, by + 11.5, { align: 'center' });
    doc.setFont('helvetica', 'normal').setFontSize(9.6);
    doc.text(d.phone, M + 9 + half / 2, by + 19.5, { align: 'center' });
    doc.link(M + 9, by, half, bhh, { url: 'tel:' + d.tel });

    /* whatsapp */
    var wx = M + 9 + half + gap;
    doc.setDrawColor(255, 255, 255).setLineWidth(0.45).roundedRect(wx, by, half, bhh, 3, 3, 'S');
    doc.setFont('helvetica', 'bold').setFontSize(12.5).setTextColor(255, 255, 255);
    doc.text('Message on WhatsApp', wx + half / 2, by + 11.5, { align: 'center' });
    doc.setFont('helvetica', 'normal').setFontSize(9.6).setTextColor(190, 198, 193);
    doc.text('Batch timings & fees', wx + half / 2, by + 19.5, { align: 'center' });
    var waMsg = WA + '?text=' + encodeURIComponent(
      'Hi, I have the ' + course.name + ' brochure. ' + (name ? 'My name is ' + name + '. ' : '') +
      'Please share batch timings and fees.').replace(/[()]/g, '');
    doc.link(wx, by, half, bhh, { url: waMsg });

    y += bh + 9;
    doc.setFont('helvetica', 'normal').setFontSize(8.8).setTextColor(MUT[0], MUT[1], MUT[2]);
    doc.text('Or open ' + d.site + ' and book a free demo class \u2014 nothing to pay, nothing owed.', M, y);
    doc.link(M, y - 3.5, 92, 5, { url: 'https://' + d.site + '/free-demo-class/' });
    foot(doc, d, page);

    var file = 'VSM Scholars - ' + course.name + (name ? ' - ' + name : '') + '.pdf';
    doc.save(file.replace(/[^\w\s.\-]/g, ''));
    return true;
  }

  window.VSMBrochure = { build: build, prime: ready };
})();
