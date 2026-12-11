/* =====================================================================
   THOM SANG G.E S.L — Project sheets: before / after + process gallery
   (SOMJ Technology)
   ---------------------------------------------------------------------
   - Each card with data-project="id" opens its sheet in a pop-up.
   - Photos live in img/projects/<id>/ : before.jpg, after.jpg,
     step-1.jpg, step-2.jpg ... and card.jpg (grid thumbnail, 600x400).
   - TO ADD A PROJECT: add an entry below, put its photos in
     img/projects/<id>/, copy a PROJECT card in projects.html with the
     same data-project, and add the Spanish texts to js/i18n.js.
   - Texts are written in English; i18n.js translates them to Spanish.
   ===================================================================== */
(function () {
    "use strict";

    var PROJECTS = {
        "tank-cleaning": {
            title: "Bulk Tank Cleaning on a Supply Vessel",
            client: "Confidential client", place: "Equatorial Guinea", date: "August 2024",
            desc: "Cleaning of the bulk tanks of an offshore supply vessel under a confined-space entry permit: residue removal, washing of the tank interior and safe disposal of the waste, with our team in full PPE.",
            pair: false, steps: 5
        },
        "helipad": {
            title: "Helipad Construction",
            client: "Confidential client", place: "Malabo", date: "January 2026",
            desc: "High-pressure cleaning of the existing surface, preparation and complete repainting of the landing markings, including the wind sock.",
            pair: true, steps: 5
        },
        "crane-track": {
            title: "Crawler Crane Track Repair",
            client: "Confidential client", place: "Malabo", date: "November 2025",
            desc: "Track shoes cleaned, chipped and ground one by one, then primed and repainted before being reassembled on the crawler crane.",
            pair: true, steps: 3
        },
        "crane-frames": {
            title: "Crawler Crane Frames Sandblasting & Repainting",
            client: "Confidential client", place: "Malabo", date: "November 2025",
            desc: "Lifting and transport of the crawler frames to our yard, sandblasting to bare metal and a new protective paint system.",
            pair: true, steps: 2, v: 2
        },
        "ccu-repairs": {
            title: "CCU Repairs & Repainting",
            client: "Confidential client", place: "Malabo", date: "November 2025",
            desc: "Repair of offshore cargo carrying units: replacement of damaged steel sections, welding, new mesh panels and protective coating, ready for loading.",
            pair: true, steps: 8
        },
        "sea-chest": {
            title: "Underwater Sea Chest Cleaning",
            client: "Confidential client", place: "Port of Malabo", date: "June 2024",
            desc: "Our divers removed marine growth from the vessel's sea chest gratings, restoring the water flow to the cooling systems.",
            pair: true, steps: 3
        },
        "motor-rewinding": {
            title: "Electric Motor Rewinding",
            client: "Confidential client", place: "Malabo", date: "August 2026",
            desc: "Removal of the burnt winding, cleaning of the stator and complete rewinding with new insulation, tested before delivery.",
            pair: true, steps: 0
        },
        "electromechanical": {
            title: "Electromechanical Support on Vessels",
            client: "Confidential client", place: "Offshore", date: "2026",
            desc: "Removal and installation of large pipe sections and mechanical equipment on board, working alongside the vessel crew.",
            pair: false, steps: 2
        },
        "facade-cleaning": {
            title: "Building Facade Cleaning (Rope Access)",
            client: "Confidential client", place: "Malabo", date: "November 2026",
            desc: "Cleaning of glass and panel facades at height by our rope access team, without scaffolding and with full fall protection.",
            pair: false, steps: 5
        },
        "roof-repair": {
            title: "Warehouse Roof Repair",
            client: "Confidential client", place: "Malabo", date: "November 2025",
            desc: "Inspection and repair of an industrial warehouse roof using an aerial work platform.",
            pair: false, steps: 3
        },
        "aluminium-welding": {
            title: "Aluminium Pipe Welding on Board",
            client: "Confidential client", place: "Malabo", date: "July 2026",
            desc: "Repair of aluminium piping and rails on board a vessel by our certified welders.",
            pair: false, steps: 5
        },
        "blind-flanges": {
            title: "Blind Flange Fabrication",
            client: "Confidential client", place: "Malabo", date: "February 2026",
            desc: "Cutting, drilling and welding of steel blind flanges, finished with a protective coating.",
            pair: false, steps: 3
        },
        "fumigation": {
            title: "Office Fumigation",
            client: "Confidential client", place: "Malabo", date: "August 2026",
            desc: "Disinfection and pest control of office premises with certified products and full protective equipment.",
            pair: false, steps: 1
        }
    };

    var t = function (s) { return window.i18nT ? window.i18nT(s) : s; };
    var modalEl = document.getElementById("projectModal");
    if (!modalEl || !window.bootstrap) return;
    var modal = new bootstrap.Modal(modalEl);
    var current = null;

    function el(tag, cls, text) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (text != null) e.textContent = text;
        return e;
    }

    function photos(id, p) {
        var list = [];
        if (p.pair) list.push({ type: "pair" });
        for (var i = 1; i <= p.steps; i++) list.push({ type: "photo", src: "img/projects/" + id + "/step-" + i + ".jpg" });
        return list;
    }

    function showMedia(id, p, item) {
        var stage = modalEl.querySelector(".ps-stage");
        stage.innerHTML = "";
        if (item.type === "pair") {
            var ba = el("div", "ba");
            var after = el("img"); after.src = "img/projects/" + id + "/after.jpg?v=" + (p.v || 1); after.alt = t("After") + " - " + t(p.title);
            var wrap = el("div", "ba-before");
            var before = el("img"); before.src = "img/projects/" + id + "/before.jpg?v=" + (p.v || 1); before.alt = t("Before") + " - " + t(p.title);
            wrap.appendChild(before);
            var line = el("div", "ba-line");
            var lb = el("span", "ba-label ba-label-before", t("Before"));
            var la = el("span", "ba-label ba-label-after", t("After"));
            var range = el("input", "ba-range");
            range.type = "range"; range.min = "0"; range.max = "100"; range.value = "50";
            range.setAttribute("aria-label", t("Drag to compare before and after"));
            var set = function (v) { wrap.style.clipPath = "inset(0 " + (100 - v) + "% 0 0)"; line.style.left = v + "%"; };
            range.addEventListener("input", function () { set(range.value); });
            set(50);
            ba.appendChild(after); ba.appendChild(wrap); ba.appendChild(line); ba.appendChild(lb); ba.appendChild(la); ba.appendChild(range);
            stage.appendChild(ba);
            stage.appendChild(el("p", "ps-hint", t("Drag to compare before and after")));
        } else {
            var img = el("img", "ps-photo"); img.src = item.src; img.alt = t(p.title);
            stage.appendChild(img);
        }
        modalEl.querySelectorAll(".ps-thumb").forEach(function (b) {
            b.classList.toggle("active", b._item === item);
        });
    }

    function render(id) {
        var p = PROJECTS[id];
        if (!p) return;
        current = id;
        modalEl.querySelector(".ps-title").textContent = t(p.title);
        var meta = modalEl.querySelector(".ps-meta");
        meta.innerHTML = "";
        [["fa-building", p.client], ["fa-map-marker-alt", p.place], ["fa-calendar-alt", p.date]].forEach(function (m) {
            var li = el("li"); li.appendChild(el("i", "fa " + m[0])); li.appendChild(document.createTextNode(t(m[1])));
            meta.appendChild(li);
        });
        modalEl.querySelector(".ps-desc").textContent = t(p.desc);
        var list = photos(id, p);
        var thumbs = modalEl.querySelector(".ps-thumbs");
        thumbs.innerHTML = "";
        modalEl.querySelector(".ps-thumbs-title").style.display = list.length > 1 ? "" : "none";
        if (list.length > 1) {
            list.forEach(function (item, i) {
                var b = el("button", "ps-thumb"); b.type = "button"; b._item = item;
                var img = el("img");
                img.loading = "lazy";
                img.src = item.type === "pair" ? "img/projects/" + id + "/after.jpg?v=" + (p.v || 1) : item.src;
                img.alt = item.type === "pair" ? t("Before / After") : t("Process") + " " + i;
                b.appendChild(img);
                if (item.type === "pair") b.appendChild(el("span", "ps-thumb-tag", t("Before / After")));
                b.addEventListener("click", function () { showMedia(id, p, item); });
                thumbs.appendChild(b);
            });
        }
        showMedia(id, p, list[0]);
    }

    document.addEventListener("click", function (e) {
        var trigger = e.target.closest("[data-project]");
        if (!trigger) return;
        e.preventDefault();
        render(trigger.getAttribute("data-project"));
        modal.show();
    });

    // Re-render the open sheet when the language changes
    document.querySelectorAll(".lang-switch button").forEach(function (b) {
        b.addEventListener("click", function () {
            if (current && modalEl.classList.contains("show")) setTimeout(function () { render(current); }, 0);
        });
    });
    modalEl.addEventListener("hidden.bs.modal", function () { current = null; });
})();
