/* =========================================================
   catalog.js — Metas, kit de productos con tallas y promoción
   Los productos se dibujan como ilustraciones SVG tipo sticker.
   ========================================================= */
(function () {
    'use strict';
    var SC = window.SC, cfg = SC.cfg, esc = SC.esc;
    var K = '#0b0b0c';
    var st = 'stroke="' + K + '" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';

    var ART = {
        shoe: function (c) {
            return '<path d="M22 98h150c10 0 14 8 10 15-4 6-10 9-20 9H32c-10 0-15-8-10-24z" fill="#fff" ' + st + '/>' +
                '<path d="M26 99c3-28 22-46 48-50l22-2c8 14 22 20 40 22 24 2 40 12 44 29v2H26z" fill="' + c + '" ' + st + '/>' +
                '<path d="M30 112h146" stroke="' + K + '" stroke-width="3" stroke-dasharray="6 7"/>' +
                '<path d="M86 58l14 10M96 52l14 11M106 47l12 11" ' + st + ' fill="none"/>' +
                '<path d="M60 86l22-10 16 8 22-12 18 8 20-6" fill="none" ' + st + '/>' +
                '<path d="M28 80c6-2 12-1 16 4" fill="none" ' + st + '/>';
        },
        cleat: function (c) {
            return ART.shoe(c) + '<g fill="' + K + '"><rect x="40" y="120" width="10" height="10" rx="2"/><rect x="70" y="120" width="10" height="10" rx="2"/><rect x="118" y="120" width="10" height="10" rx="2"/><rect x="148" y="120" width="10" height="10" rx="2"/></g>';
        },
        dumbbell: function (c) {
            return '<rect x="58" y="62" width="84" height="14" rx="5" fill="#d4d4d0" ' + st + '/>' +
                '<rect x="30" y="36" width="20" height="66" rx="6" fill="' + c + '" ' + st + '/>' +
                '<rect x="46" y="46" width="14" height="46" rx="5" fill="#fff" ' + st + '/>' +
                '<rect x="150" y="36" width="20" height="66" rx="6" fill="' + c + '" ' + st + '/>' +
                '<rect x="140" y="46" width="14" height="46" rx="5" fill="#fff" ' + st + '/>' +
                '<path d="M36 50v38M156 50v38" stroke="' + K + '" stroke-width="3" opacity=".35"/>';
        },
        tub: function (c) {
            return '<rect x="66" y="26" width="68" height="18" rx="6" fill="' + K + '"/>' +
                '<path d="M62 44h76l-4 74c0 5-4 8-9 8H75c-5 0-9-3-9-8z" fill="#fff" ' + st + '/>' +
                '<rect x="66" y="64" width="68" height="36" fill="' + c + '" ' + st + '/>' +
                '<text x="100" y="88" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="800" font-style="italic" font-size="20" fill="' + K + '">WHEY</text>';
        },
        leggings: function (c) {
            return '<path d="M70 18h60l6 18-14 96H104l-4-74-4 74H78L64 36z" fill="' + c + '" ' + st + '/>' +
                '<path d="M68 30h64" ' + st + '/>' +
                '<path d="M84 60l-4 60M116 60l4 60" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
        },
        shirt: function (c) {
            return '<path d="M78 22l-34 16 12 26 14-6v66h60V58l14 6 12-26-34-16c-4 10-12 16-22 16s-18-6-22-16z" fill="' + c + '" ' + st + '/>' +
                '<path d="M80 70l20 10 20-10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>' +
                '<path d="M78 22c4 10 12 16 22 16s18-6 22-16" fill="none" ' + st + '/>';
        },
        ball: function (c) {
            return '<circle cx="100" cy="70" r="50" fill="#fff" ' + st + '/>' +
                '<path d="M100 48l18 13-7 21H89l-7-21z" fill="' + K + '"/>' +
                '<path d="M100 48V22M118 61l24-8M111 82l15 20M89 82l-15 20M82 61l-24-8" ' + st + '/>' +
                '<path d="M62 102c-6-6-10-14-12-22M140 40c6 6 9 12 10 20" fill="none" stroke="' + c + '" stroke-width="6" stroke-linecap="round"/>';
        },
        mat: function (c) {
            return '<rect x="36" y="40" width="110" height="60" rx="8" fill="' + c + '" ' + st + '/>' +
                '<circle cx="146" cy="70" r="32" fill="' + c + '" ' + st + '/>' +
                '<path d="M146 70m-20 0a20 20 0 1 0 20-20M146 70m-10 0a10 10 0 1 0 10-10" fill="none" ' + st + '/>' +
                '<path d="M50 58h70M50 82h70" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>';
        },
        bottle: function (c) {
            return '<rect x="86" y="14" width="28" height="14" rx="4" fill="' + K + '"/>' +
                '<path d="M80 34c0-4 4-6 8-6h24c4 0 8 2 8 6v8l6 10v68c0 6-4 10-10 10H84c-6 0-10-4-10-10V52l6-10z" fill="#fff" ' + st + '/>' +
                '<path d="M74 70h52v34H74z" fill="' + c + '" ' + st + '/>' +
                '<path d="M86 60v54" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>';
        }
    };
    function art(name, color) {
        var f = ART[name] || ART.shoe;
        return '<svg viewBox="0 0 200 140" class="art" aria-hidden="true">' + f(color || '#d4ff3a') + '</svg>';
    }

    document.querySelectorAll('[data-art]').forEach(function (el) {
        el.innerHTML = art(el.getAttribute('data-art'), el.getAttribute('data-color'));
    });

    /* ---------- Cinta superior ---------- */
    var tk = document.querySelector('[data-ticker]');
    if (tk && cfg.ticker) {
        var row = cfg.ticker.map(function (t) { return '<span>' + esc(t) + '</span><i>✦</i>'; }).join('');
        tk.innerHTML = row + row + row;
    }

    /* ---------- Metas ---------- */
    var goalsBox = document.querySelector('[data-goals]');
    var grid = document.querySelector('[data-products]');
    var kitTitle = document.querySelector('[data-kit-title]');
    var reset = document.querySelector('[data-kit-reset]');
    var current = null;

    if (goalsBox) {
        goalsBox.innerHTML = (cfg.goals || []).map(function (g, i) {
            return '<button type="button" class="goal reveal" aria-pressed="false" data-goal="' + esc(g.id) + '">' +
                '<span class="goal-num">0' + (i + 1) + '</span>' +
                (g.photo ? '<span class="goal-photo"><img src="' + esc(g.photo) + '" alt="" loading="lazy" width="600" height="450"></span>' : art(g.icon, '#d4ff3a')) +
                '<strong>' + esc(g.name) + '</strong>' +
                '<small>' + esc(g.hint) + '</small>' +
                '<span class="goal-go">Ver kit →</span>' +
            '</button>';
        }).join('');
        goalsBox.addEventListener('click', function (e) {
            var b = e.target.closest('[data-goal]');
            if (!b) return;
            setGoal(b.getAttribute('data-goal'), true);
        });
    }
    if (reset) reset.addEventListener('click', function () { setGoal(null, false); });

    function setGoal(id, scroll) {
        current = id;
        if (goalsBox) goalsBox.querySelectorAll('.goal').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-goal') === id)); });
        var g = (cfg.goals || []).filter(function (x) { return x.id === id; })[0];
        if (kitTitle) kitTitle.textContent = g ? 'Tu kit para ' + g.name.toLowerCase() : 'Todo el equipo';
        if (reset) reset.hidden = !g;
        render();
        if (scroll) {
            var target = document.getElementById('kit');
            if (target) target.scrollIntoView({ behavior: SC.reduceMotion ? 'auto' : 'smooth' });
        }
    }

    /* ---------- Productos ---------- */
    function card(p, idx) {
        var sizes = p.sizes || [];
        return '<article class="product reveal" data-idx="' + idx + '">' +
            '<div class="product-media' + (p.photo ? ' has-photo' : '') + '" style="--tile:' + esc(p.color || '#d4ff3a') + '">' + (p.photo ? '<img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy" width="640" height="480">' : art(p.icon, p.color)) +
                (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') +
            '</div>' +
            '<div class="product-body">' +
                '<div class="product-top">' +
                    '<h3>' + esc(p.name) + '</h3>' +
                    '<div class="price"><strong>' + SC.money(p.price) + '</strong>' + (p.oldPrice ? '<s>' + SC.money(p.oldPrice) + '</s>' : '') + '</div>' +
                '</div>' +
                (sizes.length ? '<div class="sizes" role="group" aria-label="Elige talla o variante">' + sizes.map(function (s) {
                    return '<button type="button" class="size" aria-pressed="false">' + esc(s) + '</button>';
                }).join('') + '</div>' : '<p class="one-size">Talla única</p>') +
                '<a class="btn btn-dark btn-block buy" href="#" target="_blank" rel="noopener noreferrer">Pedir por WhatsApp</a>' +
            '</div>' +
        '</article>';
    }
    function buyLink(el) {
        var p = cfg.products[+el.getAttribute('data-idx')];
        var sel = el.querySelector('.size[aria-pressed="true"]');
        var extra = (p.sizes && p.sizes.length) ? (sel ? ' — ' + sel.textContent : ' — talla por confirmar') : '';
        el.querySelector('.buy').href = SC.waUrl((cfg.messages.product || '') + p.name + extra + ' (' + SC.money(p.price) + ')');
    }
    function render() {
        var list = [];
        (cfg.products || []).forEach(function (p, i) {
            if (!current || (p.goals || []).indexOf(current) !== -1) list.push(card(p, i));
        });
        grid.innerHTML = list.join('');
        grid.querySelectorAll('.product').forEach(buyLink);
        SC.observeReveal(grid);
    }
    if (grid) {
        grid.addEventListener('click', function (e) {
            var b = e.target.closest('.size');
            if (!b) return;
            var box = b.parentNode;
            box.querySelectorAll('.size').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            buyLink(b.closest('.product'));
        });
        render();
    }

    /* ---------- Promoción ---------- */
    var pr = cfg.promo;
    if (pr) {
        var s = function (sel, v) { var el = document.querySelector(sel); if (el && v) el.textContent = v; };
        s('[data-promo-title]', pr.title);
        s('[data-promo-highlight]', pr.highlight);
        s('[data-promo-desc]', pr.description);
        s('[data-promo-until]', pr.until);
    }
})();
