/* ==========================================================================
   Advanced Cyber-Physical Systems Laboratory (ACPS Lab)
   Coded Interactive Research & Architecture Figures
   Self-contained IIFE — zero global namespace pollution
   ========================================================================== */

(function () {
  'use strict';

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  };

  var ARROW_RIGHT =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M4 10h12M11 5l5 5-5 5"/></svg>';

  var ARROW_DOWN =
    '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M10 4v12M5 11l5 5 5-5"/></svg>';

  var ARROW_LOOP =
    '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M16 10a6 6 0 1 1-1.76-4.24"/><path d="M16 3v4h-4"/></svg>';

  function connectorHtml() {
    return (
      '<div class="cpf-conn" aria-hidden="true">' +
      '<span class="cpf-conn-h">' + ARROW_RIGHT + '</span>' +
      '<span class="cpf-conn-v">' + ARROW_DOWN + '</span>' +
      '</div>'
    );
  }

  function wireTablist(tablist, onSelect) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    function activate(tab, moveFocus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.setAttribute('tabindex', selected ? '0' : '-1');
      });
      if (moveFocus) tab.focus();
      onSelect(tab.getAttribute('data-key'), tab);
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        activate(tab, false);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(idx + 1) % tabs.length];
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(idx - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activate(next, true);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. CP-LOOP (index.html)
     ------------------------------------------------------------------------ */
  function renderCpLoop(root, uid) {
    var stages = [
      {
        key: 'sense',
        num: '01',
        name: 'Sense',
        brief: 'Physical tests & field sensors',
        inputs: 'Steel coupons, water-tank transducers, hull sensors, unmanned boat',
        methods: 'Temperature chamber, high-speed camera, water tank & ROS2/IoT acquisition',
        outputs: 'Measured stress-strain, fracture, acoustic & motion datasets'
      },
      {
        key: 'model',
        num: '02',
        name: 'Model',
        brief: 'Validated physics simulation',
        inputs: 'Measured material curves, hull meshes, boundary & acoustic loads',
        methods: 'Nonlinear FEA (VUMAT/UMAT), vibro-acoustics, OptiX GPU ray-shooting',
        outputs: 'Full-scale collapse, URN transfer & target strength predictions'
      },
      {
        key: 'learn',
        num: '03',
        name: 'Learn',
        brief: 'Physics-informed surrogates',
        inputs: 'FE simulation ensembles, geometric bounds, buckling equations',
        methods: 'PINN & DNN surrogates trained with composite physics loss',
        outputs: 'Fast physics-informed surrogates for design optimization'
      },
      {
        key: 'twin',
        num: '04',
        name: 'Twin',
        brief: 'Live digital twin feedback',
        inputs: 'Real-time ROS2 / IoT telemetry & physical asset state',
        methods: 'Unity-ROS / MuJoCo-ROS2 synchronization, 3D twin & remote steering control',
        outputs: 'Live health monitoring & closed-loop commands back to 01 Sense'
      }
    ];

    root.innerHTML =
      '<div class="cpf-head">' +
        '<div class="cpf-title-group">' +
          '<span class="cpf-eyebrow">' + ARROW_LOOP + '<span>Closed-Loop Architecture</span></span>' +
          '<h3 class="cpf-title">How the work connects</h3>' +
          '<p class="cpf-sub">Select a stage to inspect inputs, methods, and outputs.</p>' +
        '</div>' +
      '</div>' +
      '<div class="cpf-loop-grid" role="tablist" aria-label="Cyber-physical system stages">' +
        stages.map(function (s, i) {
          return (
            '<button type="button" class="cpf-stage-btn" role="tab" id="' + uid + '-tab-' + s.key + '"' +
            ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + uid + '-panel"' +
            ' tabindex="' + (i === 0 ? '0' : '-1') + '" data-key="' + s.key + '">' +
              '<span class="cpf-stage-top">' +
                '<span class="cpf-stage-num">' + s.num + '</span>' +
                '<span class="cpf-stage-arrow" aria-hidden="true">' + ARROW_RIGHT + '</span>' +
              '</span>' +
              '<span class="cpf-stage-name">' + esc(s.name) + '</span>' +
              '<span class="cpf-stage-brief">' + esc(s.brief) + '</span>' +
            '</button>'
          );
        }).join('') +
      '</div>' +
      '<div class="cpf-loop-cycle" aria-hidden="true">' +
        stages.map(function (s, i) {
          return '<span class="cpf-loop-cycle-step' + (i === 0 ? ' is-active' : '') + '" data-cycle="' + s.key + '">' + s.num + ' ' + esc(s.name) + '</span>' +
            (i < stages.length - 1 ? '<span>&rarr;</span>' : '<span>&#8634; 01</span>');
        }).join('') +
      '</div>' +
      '<div class="cpf-detail-panel" role="tabpanel" id="' + uid + '-panel" aria-labelledby="' + uid + '-tab-sense" tabindex="0" aria-live="polite">' +
        '<div class="cpf-detail-head">' +
          '<h4 class="cpf-detail-title" data-role="detail-title"></h4>' +
          '<span class="cpf-chip cpf-chip--teal" data-role="detail-step"></span>' +
        '</div>' +
        '<div class="cpf-io-grid">' +
          '<div class="cpf-io-col"><span class="cpf-io-label">Inputs</span><p class="cpf-io-text" data-role="detail-in"></p></div>' +
          '<div class="cpf-io-col"><span class="cpf-io-label">Methods</span><p class="cpf-io-text" data-role="detail-meth"></p></div>' +
          '<div class="cpf-io-col"><span class="cpf-io-label">Outputs</span><p class="cpf-io-text" data-role="detail-out"></p></div>' +
        '</div>' +
      '</div>';

    var panel = root.querySelector('#' + uid + '-panel');
    var titleEl = root.querySelector('[data-role="detail-title"]');
    var stepEl = root.querySelector('[data-role="detail-step"]');
    var inEl = root.querySelector('[data-role="detail-in"]');
    var methEl = root.querySelector('[data-role="detail-meth"]');
    var outEl = root.querySelector('[data-role="detail-out"]');
    var cycleEls = Array.prototype.slice.call(root.querySelectorAll('[data-cycle]'));

    function updateStage(key) {
      var st = stages.filter(function (s) { return s.key === key; })[0] || stages[0];
      panel.setAttribute('aria-labelledby', uid + '-tab-' + st.key);
      titleEl.textContent = st.num + ' ' + st.name + ' — ' + st.brief;
      stepEl.textContent = st.key === 'twin' ? 'Feeds back to 01 Sense' : 'Stage ' + st.num + ' of 04';
      inEl.textContent = st.inputs;
      methEl.textContent = st.methods;
      outEl.textContent = st.outputs;
      cycleEls.forEach(function (el) {
        el.classList.toggle('is-active', el.getAttribute('data-cycle') === st.key);
      });
    }

    updateStage('sense');
    wireTablist(root.querySelector('[role="tablist"]'), updateStage);
  }

  /* ------------------------------------------------------------------------
     2. FRACTURE PIPELINE (research.html#structures)
     ------------------------------------------------------------------------ */
  function renderFracturePipeline(root, uid) {
    var ICONS = {
      coupon: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="7" width="14" height="6" rx="1.5"/><path d="M8 7v6M12 7v6"/></svg>',
      locus: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 16L10 4l7 12H3z"/><path d="M6.5 11.5h7"/></svg>',
      fea: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="4" width="14" height="12" rx="1.5"/><path d="M3 10h14M10 4v12"/></svg>'
    };

    var conditions = {
      cryogenic: {
        label: 'Cryogenic',
        summary: 'Captures low-temperature hardening and fracture behavior before full-scale FEA.',
        stages: [
          {
            step: '01',
            title: 'Coupon Testing',
            icon: ICONS.coupon,
            desc: 'Cryogenic & sub-zero temperature chamber tensile, notched, and shear coupons with high-speed imaging.',
            chips: ['Cryogenic / Quasi-Static', 'Temp. Chamber', 'High-Speed Cam']
          },
          {
            step: '02',
            title: '3D Fracture Locus & VUMAT/UMAT',
            icon: ICONS.locus,
            desc: 'Calibrates temperature-dependent plasticity and 3D fracture locus across stress triaxiality (η) and Lode parameter (θ̄).',
            chips: ['Triaxiality η', 'Lode θ̄', 'VUMAT / UMAT']
          },
          {
            step: '03',
            title: 'Full-Scale Nonlinear FEA',
            icon: ICONS.fea,
            desc: 'Simulates LNG/LH₂ cargo containment, punching tear, and structural collapse under thermal-mechanical loads.',
            chips: ['Cryogenic Tanks', 'Punching Tear', 'Reserve Strength']
          }
        ]
      },
      hydrogen: {
        label: 'Hydrogen',
        summary: 'Links hydrogen-charged ductility loss to subsea pipeline and tank safety margins.',
        stages: [
          {
            step: '01',
            title: 'Coupon Testing',
            icon: ICONS.coupon,
            desc: 'Hydrogen-charged tensile and notched-bar fracture tests for marine and pipeline steels.',
            chips: ['H₂-Charged Steel', 'Notched / Tensile', 'Ductile Fracture']
          },
          {
            step: '02',
            title: '3D Fracture Locus & VUMAT/UMAT',
            icon: ICONS.locus,
            desc: 'Couples hydrogen-assisted ductility loss and triaxiality degradation into user-defined ductile fracture subroutines.',
            chips: ['H₂ Degradation', '3D Locus', 'VUMAT / UMAT']
          },
          {
            step: '03',
            title: 'Full-Scale Nonlinear FEA',
            icon: ICONS.fea,
            desc: 'Evaluates defect tolerance and collapse strength of hydrogen pipelines and subsea risers.',
            chips: ['H₂ Pipelines', 'Subsea Risers', 'Ductile Fracture']
          }
        ]
      },
      impact: {
        label: 'High-Rate Impact',
        summary: 'Resolves dynamic strain-rate hardening and element erosion for ship collision, grounding, and punching.',
        stages: [
          {
            step: '01',
            title: 'Coupon Testing',
            icon: ICONS.coupon,
            desc: 'High-strain-rate dynamic tensile and punching rigs paired with high-speed camera imaging.',
            chips: ['High Strain Rate', 'High-Speed Cam', 'Dynamic Shear']
          },
          {
            step: '02',
            title: '3D Fracture Locus & VUMAT/UMAT',
            icon: ICONS.locus,
            desc: 'Models rate-sensitive hardening and dynamic fracture strain in explicit VUMAT.',
            chips: ['Rate Sensitivity', 'Explicit VUMAT', 'Element Erosion']
          },
          {
            step: '03',
            title: 'Full-Scale Nonlinear FEA',
            icon: ICONS.fea,
            desc: 'Evaluates full-scale ship collision, grounding indentation, and stiffened-plate rupture energy.',
            chips: ['Ship Collision', 'Grounding', 'Crashworthiness']
          }
        ]
      }
    };

    var keys = ['cryogenic', 'hydrogen', 'impact'];

    root.innerHTML =
      '<div class="cpf-head">' +
        '<div class="cpf-title-group">' +
          '<span class="cpf-eyebrow">Constitutive &amp; Ductile Fracture Pipeline</span>' +
          '<h3 class="cpf-title">From coupon calibration to full-scale structural assessment</h3>' +
          '<p class="cpf-sub">Switch extreme-environment conditions to inspect how material models carry into nonlinear FEA.</p>' +
        '</div>' +
        '<div class="cpf-tabs" role="tablist" aria-label="Extreme test condition">' +
          keys.map(function (k, i) {
            return '<button type="button" class="cpf-tab" role="tab" id="' + uid + '-cond-' + k + '"' +
              ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + uid + '-flow"' +
              ' tabindex="' + (i === 0 ? '0' : '-1') + '" data-key="' + k + '">' + esc(conditions[k].label) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="cpf-panel-wrap" role="tabpanel" id="' + uid + '-flow" aria-labelledby="' + uid + '-cond-cryogenic" tabindex="0" aria-live="polite">' +
        '<div class="cpf-flow" data-role="flow"></div>' +
        '<div class="cpf-footnote" data-role="summary"></div>' +
      '</div>';

    var panelEl = root.querySelector('#' + uid + '-flow');
    var flowEl = root.querySelector('[data-role="flow"]');
    var summaryEl = root.querySelector('[data-role="summary"]');

    function renderCondition(key) {
      var cond = conditions[key] || conditions.cryogenic;
      panelEl.setAttribute('aria-labelledby', uid + '-cond-' + key);
      flowEl.innerHTML = cond.stages.map(function (st, idx) {
        var highlight = idx === 1 ? ' cpf-node--highlight' : '';
        var card =
          '<div class="cpf-node' + highlight + '">' +
            '<div class="cpf-node-head">' +
              '<span class="cpf-node-icon">' + st.icon + '</span>' +
              '<span class="cpf-node-step">Stage ' + st.step + '</span>' +
            '</div>' +
            '<h4 class="cpf-node-title">' + esc(st.title) + '</h4>' +
            '<p class="cpf-node-desc">' + esc(st.desc) + '</p>' +
            '<div class="cpf-chip-row">' +
              st.chips.map(function (c, ci) {
                return '<span class="cpf-chip' + (ci === 0 ? ' cpf-chip--accent' : '') + '">' + esc(c) + '</span>';
              }).join('') +
            '</div>' +
          '</div>';
        return idx < cond.stages.length - 1 ? card + connectorHtml() : card;
      }).join('');
      summaryEl.innerHTML = '<span><strong>Condition focus (' + esc(cond.label) + '):</strong> ' + esc(cond.summary) + '</span>' +
        '<span class="cpf-chip cpf-chip--teal">Test &rarr; Constitutive Model &rarr; FEA</span>';
    }

    renderCondition('cryogenic');
    wireTablist(root.querySelector('[role="tablist"]'), renderCondition);
  }

  /* ------------------------------------------------------------------------
     3A. URN CONTROL (research.html#urn) — Underwater Radiated Noise ONLY
     ------------------------------------------------------------------------ */
  function renderUrnControl(root, uid) {
    var ICONS = {
      wave: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 10c2-4 4-4 6 0s4 4 6 0 3-3 4 0"/></svg>',
      mount: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5h12M4 15h12M7 5l6 3-6 4 6 3"/></svg>',
      hull: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 12c4-5 12-5 16 0"/><circle cx="7" cy="14" r="1.2"/><circle cx="10" cy="14" r="1.2"/><circle cx="13" cy="14" r="1.2"/></svg>',
      target: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6"/><circle cx="10" cy="10" r="2.2"/></svg>'
    };

    var paths = {
      machinery: {
        label: 'Machinery & Mounts',
        subtitle: 'Structure-borne URN path: isolating onboard machinery vibration before it reaches the hull.',
        note: 'Preloaded hyperelastic mounts attenuate structure-borne force transmissibility across operational frequencies.',
        badge: 'Materials 2024 · 2025',
        nodes: [
          {
            step: '01 Excitation',
            title: 'Onboard Machinery',
            icon: ICONS.wave,
            desc: 'Broadband and tonal vibration loads generated by propulsion gearboxes and auxiliary equipment.',
            chips: ['Force Spectrum', 'Structure-Borne']
          },
          {
            step: '02 Isolation',
            title: 'Resilient Mount',
            icon: ICONS.mount,
            desc: 'Hyperelastic elastomer mounts characterized under static preload for nonlinear dynamic stiffness.',
            chips: ['Preload FEA', 'Transmissibility']
          },
          {
            step: '03 Transfer',
            title: 'Stiffened Hull Plate',
            icon: ICONS.hull,
            desc: 'Fluid-loaded structural vibration and vibro-acoustic transfer functions validated in water tanks.',
            chips: ['Transfer Function', 'Radiation Eff.']
          },
          {
            step: '04 Far-Field',
            title: 'Reduced URN Level',
            icon: ICONS.target,
            desc: 'Lowered far-field acoustic radiation verified via reverberant tank cross-correlation tests.',
            chips: ['Quiet Hull', 'Water-Tank Test']
          }
        ]
      },
      bubble: {
        label: 'Air-Bubble Layer',
        subtitle: 'Hull-water acoustic decoupling: attenuating radiated sound via compliant micro air-bubble caps.',
        note: 'Air-bubble cap layers beneath one-side fluid-loaded plates create strong impedance mismatch and insertion loss.',
        badge: 'Applied Acoustics 2026',
        nodes: [
          {
            step: '01 Hull Vibration',
            title: 'Fluid-Loaded Plate',
            icon: ICONS.wave,
            desc: 'Flexural vibration of stiffened marine plating excited by internal machinery or hull pressure.',
            chips: ['One-Side Wetted', 'Vibro-Acoustic']
          },
          {
            step: '02 Barrier',
            title: 'Air-Bubble Cap Layer',
            icon: ICONS.hull,
            desc: 'Discrete micro air-bubble caps forming a compliant acoustic shield along the wetted hull surface.',
            chips: ['Impedance Mismatch', 'Resonance Band']
          },
          {
            step: '03 Attenuation',
            title: 'Acoustic Insertion Loss',
            icon: ICONS.mount,
            desc: 'Substantial reduction in acoustic radiation efficiency and transmitted pressure amplitude.',
            chips: ['Insertion Loss', 'FE-BEM / FEM']
          },
          {
            step: '04 Verification',
            title: 'Reverberant Tank URN',
            icon: ICONS.target,
            desc: 'Experimental confirmation of radiated noise drop using suspended stiffened-plate box tests.',
            chips: ['Tank Validation', 'URN Reduction']
          }
        ]
      },
      propeller: {
        label: 'Propeller & Pump-Jet',
        subtitle: 'Hydro-vibro-acoustic coupling: linking fluctuating hydrodynamic blade loads to structural noise.',
        note: 'Coupled fluid-structure-acoustic modeling assesses blade strength, fatigue, and radiated tonal noise.',
        badge: 'KRISO Joint R&D',
        nodes: [
          {
            step: '01 Flow Load',
            title: 'Unsteady Wake Loads',
            icon: ICONS.wave,
            desc: 'Fluctuating hydrodynamic pressures acting on marine propeller and pump-jet rotor blades.',
            chips: ['Blade-Passing Freq.', 'Hydro-Load']
          },
          {
            step: '02 Structural',
            title: 'Blade & Shaft Dynamics',
            icon: ICONS.mount,
            desc: 'Coupled modal response, structural strength, and fatigue evaluation under cyclic thrust.',
            chips: ['Modal FEA', 'Fatigue Life']
          },
          {
            step: '03 Coupling',
            title: 'Fluid-Structure-Acoustic',
            icon: ICONS.hull,
            desc: 'Propagation of hull- and blade-excited vibration into the surrounding acoustic fluid domain.',
            chips: ['Vibro-Acoustic', 'Added Mass']
          },
          {
            step: '04 Output',
            title: 'Propulsor URN Spectrum',
            icon: ICONS.target,
            desc: 'Predicted far-field narrowband and broadband propulsor noise guiding quiet blade design.',
            chips: ['Quiet Propulsor', 'Design Feedback']
          }
        ]
      }
    };

    var keys = ['machinery', 'bubble', 'propeller'];

    root.innerHTML =
      '<div class="cpf-head">' +
        '<div class="cpf-title-group">' +
          '<span class="cpf-eyebrow">Underwater Radiated Noise (URN) · Inside &rarr; Out</span>' +
          '<h3 class="cpf-title">Structure-borne vibration &amp; self-noise attenuation paths</h3>' +
        '</div>' +
        '<div class="cpf-tabs" role="tablist" aria-label="URN control path">' +
          keys.map(function (k, i) {
            return '<button type="button" class="cpf-tab" role="tab" id="' + uid + '-urn-' + k + '"' +
              ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + uid + '-urnflow"' +
              ' tabindex="' + (i === 0 ? '0' : '-1') + '" data-key="' + k + '">' + esc(paths[k].label) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="cpf-panel-wrap" role="tabpanel" id="' + uid + '-urnflow" aria-labelledby="' + uid + '-urn-machinery" tabindex="0" aria-live="polite">' +
        '<p class="cpf-sub" data-role="urn-sub" style="margin:0 0 0.75rem"></p>' +
        '<div class="cpf-flow" data-role="urnflow"></div>' +
        '<div class="cpf-footnote" data-role="urn-note"></div>' +
      '</div>';

    var subEl = root.querySelector('[data-role="urn-sub"]');
    var panelEl = root.querySelector('#' + uid + '-urnflow');
    var flowEl = root.querySelector('[data-role="urnflow"]');
    var noteEl = root.querySelector('[data-role="urn-note"]');

    function renderPath(key) {
      var p = paths[key] || paths.machinery;
      subEl.textContent = p.subtitle;
      panelEl.setAttribute('aria-labelledby', uid + '-urn-' + key);
      flowEl.innerHTML = p.nodes.map(function (n, idx) {
        var tone = idx === 1 ? ' cpf-node--highlight' : (idx === 3 ? ' cpf-node--teal' : '');
        var card =
          '<div class="cpf-node' + tone + '">' +
            '<div class="cpf-node-head">' +
              '<span class="cpf-node-icon">' + n.icon + '</span>' +
              '<span class="cpf-node-step">' + esc(n.step) + '</span>' +
            '</div>' +
            '<h4 class="cpf-node-title">' + esc(n.title) + '</h4>' +
            '<p class="cpf-node-desc">' + esc(n.desc) + '</p>' +
            '<div class="cpf-chip-row">' +
              n.chips.map(function (c, ci) {
                return '<span class="cpf-chip' + (ci === 0 ? ' cpf-chip--accent' : '') + '">' + esc(c) + '</span>';
              }).join('') +
            '</div>' +
          '</div>';
        return idx < p.nodes.length - 1 ? card + connectorHtml() : card;
      }).join('');
      noteEl.innerHTML = '<span><strong>' + esc(p.label) + ':</strong> ' + esc(p.note) + '</span>' +
        '<span class="cpf-chip cpf-chip--teal">' + esc(p.badge) + '</span>';
    }

    renderPath('machinery');
    wireTablist(root.querySelector('[role="tablist"]'), renderPath);
  }

  /* ------------------------------------------------------------------------
     3B. TS & RCS SIGNATURE (research.html#signature) — Target Strength & RCS ONLY
     ------------------------------------------------------------------------ */
  function renderTsSignature(root, uid) {
    var ICONS = {
      wave: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M2 10c2-4 4-4 6 0s4 4 6 0 3-3 4 0"/></svg>',
      hull: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 12c3-5 11-5 14 0l-2 3H5l-2-3z"/></svg>',
      ray: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 5l7 5-7 5M10 10h7"/></svg>',
      target: '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6"/><circle cx="10" cy="10" r="2.2"/></svg>'
    };

    var modes = {
      ts: {
        label: 'Acoustic Target Strength (TS)',
        subtitle: 'Active sonar observability: predicting and lowering echo scattering from underwater hulls.',
        note: 'Combines NVIDIA OptiX GPU ray-shooting, small-tank cumulative energy testing, and acoustic metamaterials.',
        badge: 'IJNAOE 2026 · OptiX GPU',
        nodes: [
          {
            step: '01 Active Ping',
            title: 'Incident Sonar Wave',
            icon: ICONS.wave,
            desc: 'Plane or spherical acoustic illumination sweeping aspect angles across near- and far-field ranges.',
            chips: ['Aspect Sweep', 'Near / Far Field']
          },
          {
            step: '02 Surface',
            title: 'Hull & Metamaterial',
            icon: ICONS.hull,
            desc: 'Complex hull geometry, appendages, anechoic coatings, and equivalent acoustic impedance surfaces.',
            chips: ['Metamaterials', 'TS Absorbers']
          },
          {
            step: '03 Solver & Tank',
            title: 'OptiX SBR & Small Tank',
            icon: ICONS.ray,
            desc: 'GPU-accelerated shooting-and-bouncing rays validated by cumulative-energy small-tank measurements.',
            chips: ['NVIDIA OptiX', 'Cumulative Energy']
          },
          {
            step: '04 Signature',
            title: 'Monostatic & Bistatic TS',
            icon: ICONS.target,
            desc: 'Full 360-degree monostatic and bistatic TS polar signatures for low-observability hull design.',
            chips: ['Monostatic TS', 'Bistatic Conversion']
          }
        ]
      },
      rcs: {
        label: 'Radar Cross Section (RCS)',
        subtitle: 'Electromagnetic observability: mapping naval scatterers to anti-ship missile hit-point risk.',
        note: 'Links faceted hull electromagnetic scattering centers directly to range-dependent aim-point distributions.',
        badge: 'SNAK 2024 · Survivability',
        nodes: [
          {
            step: '01 Illumination',
            title: 'Radar Seeker Wave',
            icon: ICONS.wave,
            desc: 'Incoming radar illumination across azimuth, elevation, and tactical engagement distances.',
            chips: ['Azimuth / Range', 'Seeker Geometry']
          },
          {
            step: '02 Scatterers',
            title: 'Superstructure Facets',
            icon: ICONS.hull,
            desc: 'Multi-bounce reflections and dominant scattering hotspots across mast, deckhouse, and hull facets.',
            chips: ['Hotspot Mapping', 'Facet Mesh']
          },
          {
            step: '03 Estimation',
            title: 'RCS & Aim-Point Model',
            icon: ICONS.ray,
            desc: 'Electromagnetic scattering center (ESC) aggregation and fast surrogate aim-point estimation.',
            chips: ['ESC Calculation', 'Concept-Stage SW']
          },
          {
            step: '04 Survivability',
            title: 'Hit-Point Distribution',
            icon: ICONS.target,
            desc: '95% impact confidence ellipses supporting stealth shaping and naval survivability assessment.',
            chips: ['Hit Distribution', 'Stealth Design']
          }
        ]
      }
    };

    var keys = ['ts', 'rcs'];

    root.innerHTML =
      '<div class="cpf-head">' +
        '<div class="cpf-title-group">' +
          '<span class="cpf-eyebrow">Active Scattering &amp; Observability · Outside &rarr; In &rarr; Out</span>' +
          '<h3 class="cpf-title">Acoustic target strength (TS) &amp; radar survivability (RCS)</h3>' +
        '</div>' +
        '<div class="cpf-tabs" role="tablist" aria-label="Signature survivability mode">' +
          keys.map(function (k, i) {
            return '<button type="button" class="cpf-tab" role="tab" id="' + uid + '-sig-' + k + '"' +
              ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + uid + '-tsflow"' +
              ' tabindex="' + (i === 0 ? '0' : '-1') + '" data-key="' + k + '">' + esc(modes[k].label) + '</button>';
          }).join('') +
        '</div>' +
      '</div>' +
      '<div class="cpf-panel-wrap" role="tabpanel" id="' + uid + '-tsflow" aria-labelledby="' + uid + '-sig-ts" tabindex="0" aria-live="polite">' +
        '<p class="cpf-sub" data-role="ts-sub" style="margin:0 0 0.75rem"></p>' +
        '<div class="cpf-flow" data-role="tsflow"></div>' +
        '<div class="cpf-footnote" data-role="ts-note"></div>' +
      '</div>';

    var subEl = root.querySelector('[data-role="ts-sub"]');
    var panelEl = root.querySelector('#' + uid + '-tsflow');
    var flowEl = root.querySelector('[data-role="tsflow"]');
    var noteEl = root.querySelector('[data-role="ts-note"]');

    function renderMode(key) {
      var m = modes[key] || modes.ts;
      subEl.textContent = m.subtitle;
      panelEl.setAttribute('aria-labelledby', uid + '-sig-' + key);
      flowEl.innerHTML = m.nodes.map(function (n, idx) {
        var tone = idx === 2 ? ' cpf-node--highlight' : (idx === 3 ? ' cpf-node--teal' : '');
        var card =
          '<div class="cpf-node' + tone + '">' +
            '<div class="cpf-node-head">' +
              '<span class="cpf-node-icon">' + n.icon + '</span>' +
              '<span class="cpf-node-step">' + esc(n.step) + '</span>' +
            '</div>' +
            '<h4 class="cpf-node-title">' + esc(n.title) + '</h4>' +
            '<p class="cpf-node-desc">' + esc(n.desc) + '</p>' +
            '<div class="cpf-chip-row">' +
              n.chips.map(function (c, ci) {
                return '<span class="cpf-chip' + (ci === 0 ? ' cpf-chip--accent' : '') + '">' + esc(c) + '</span>';
              }).join('') +
            '</div>' +
          '</div>';
        return idx < m.nodes.length - 1 ? card + connectorHtml() : card;
      }).join('');
      noteEl.innerHTML = '<span><strong>' + esc(m.label) + ':</strong> ' + esc(m.note) + '</span>' +
        '<span class="cpf-chip cpf-chip--teal">' + esc(m.badge) + '</span>';
    }

    renderMode('ts');
    wireTablist(root.querySelector('[role="tablist"]'), renderMode);
  }

  /* ------------------------------------------------------------------------
     4. PINN ARCHITECTURE (research.html#pinn)
     ------------------------------------------------------------------------ */
  function renderPinnArchitecture(root) {
    var nnSvg =
      '<svg class="cpf-nn-svg" viewBox="0 0 120 54" fill="none" aria-hidden="true">' +
      '<g stroke="currentColor" stroke-opacity="0.35" stroke-width="1.2">' +
      '<line x1="16" y1="12" x2="50" y2="8"/><line x1="16" y1="12" x2="50" y2="22"/>' +
      '<line x1="16" y1="12" x2="50" y2="36"/><line x1="16" y1="12" x2="50" y2="48"/>' +
      '<line x1="16" y1="27" x2="50" y2="8"/><line x1="16" y1="27" x2="50" y2="22"/>' +
      '<line x1="16" y1="27" x2="50" y2="36"/><line x1="16" y1="27" x2="50" y2="48"/>' +
      '<line x1="16" y1="42" x2="50" y2="8"/><line x1="16" y1="42" x2="50" y2="22"/>' +
      '<line x1="16" y1="42" x2="50" y2="36"/><line x1="16" y1="42" x2="50" y2="48"/>' +
      '<line x1="50" y1="8" x2="82" y2="16"/><line x1="50" y1="8" x2="82" y2="38"/>' +
      '<line x1="50" y1="22" x2="82" y2="16"/><line x1="50" y1="22" x2="82" y2="38"/>' +
      '<line x1="50" y1="36" x2="82" y2="16"/><line x1="50" y1="36" x2="82" y2="38"/>' +
      '<line x1="50" y1="48" x2="82" y2="16"/><line x1="50" y1="48" x2="82" y2="38"/>' +
      '<line x1="82" y1="16" x2="106" y2="18"/><line x1="82" y1="16" x2="106" y2="36"/>' +
      '<line x1="82" y1="38" x2="106" y2="18"/><line x1="82" y1="38" x2="106" y2="36"/>' +
      '</g>' +
      '<g fill="currentColor">' +
      '<circle cx="16" cy="12" r="3.5"/><circle cx="16" cy="27" r="3.5"/><circle cx="16" cy="42" r="3.5"/>' +
      '<circle cx="50" cy="8" r="3.5"/><circle cx="50" cy="22" r="3.5"/><circle cx="50" cy="36" r="3.5"/><circle cx="50" cy="48" r="3.5"/>' +
      '<circle cx="82" cy="16" r="3.5"/><circle cx="82" cy="38" r="3.5"/>' +
      '<circle cx="106" cy="18" r="4" opacity="0.85"/><circle cx="106" cy="36" r="4" opacity="0.85"/>' +
      '</g></svg>';

    root.innerHTML =
      '<div class="cpf-head">' +
        '<div class="cpf-title-group">' +
          '<span class="cpf-eyebrow">Physics-Informed Surrogate</span>' +
          '<h3 class="cpf-title">PINN &amp; Data-Integrated Architecture</h3>' +
        '</div>' +
        '<button type="button" class="cpf-toggle" aria-pressed="true" data-role="physics-toggle">Highlight physics loss</button>' +
      '</div>' +
      '<div class="cpf-pinn-stack">' +
        '<div class="cpf-pinn-row">' +
          '<div class="cpf-pinn-box">' +
            '<h4 class="cpf-pinn-box-title">Inputs <span class="cpf-mono">x<sub>1</sub>&hellip;x<sub>n</sub></span></h4>' +
            '<p class="cpf-pinn-box-sub">Shell radius, thickness, stiffener spacing, material props</p>' +
          '</div>' +
          connectorHtml() +
          '<div class="cpf-pinn-box cpf-pinn-box--nn">' +
            nnSvg +
            '<h4 class="cpf-pinn-box-title">Neural Network</h4>' +
            '<p class="cpf-pinn-box-sub">Multi-layer surrogate</p>' +
          '</div>' +
          connectorHtml() +
          '<div class="cpf-pinn-box">' +
            '<h4 class="cpf-pinn-box-title">Predictions <span class="cpf-mono">P<sub>cr</sub>, P<sub>c</sub></span></h4>' +
            '<p class="cpf-pinn-box-sub">Elastic buckling &amp; collapse pressure</p>' +
          '</div>' +
        '</div>' +
        '<div class="cpf-loss-card is-highlighted" data-role="loss-card">' +
          '<div class="cpf-loss-head">' +
            '<h4 class="cpf-loss-title">Composite Training Loss</h4>' +
            '<span class="cpf-chip cpf-chip--teal" data-role="loss-badge">Physics constraints active</span>' +
          '</div>' +
          '<div class="cpf-loss-eq">' +
            '<span class="cpf-loss-term">L<sub>total</sub> =</span>' +
            '<span class="cpf-loss-term">L<sub>data</sub></span>' +
            '<span>+</span>' +
            '<span class="cpf-loss-term cpf-loss-term--physics">&lambda;<sub>geo</sub>&middot;L<sub>geo</sub></span>' +
            '<span>+</span>' +
            '<span class="cpf-loss-term cpf-loss-term--physics">&lambda;<sub>buckle</sub>&middot;L<sub>buckle</sub></span>' +
          '</div>' +
          '<div class="cpf-loss-breakdown">' +
            '<div class="cpf-loss-item"><strong>L<sub>data</sub></strong>FE &amp; test collapse fidelity</div>' +
            '<div class="cpf-loss-item cpf-loss-item--physics"><strong>&lambda;<sub>geo</sub>&middot;L<sub>geo</sub></strong>Geometry &amp; stiffener limits</div>' +
            '<div class="cpf-loss-item cpf-loss-item--physics"><strong>&lambda;<sub>buckle</sub>&middot;L<sub>buckle</sub></strong>Buckling &amp; upper-bound physics</div>' +
          '</div>' +
        '</div>' +
        '<div class="cpf-pinn-bottom">' +
          '<span class="cpf-feedback-pill">' + ARROW_LOOP + '<span>Backpropagation updates NN weights</span></span>' +
          '<span class="cpf-opt-pill">Design Optimization &rarr;</span>' +
        '</div>' +
      '</div>';

    var toggleBtn = root.querySelector('[data-role="physics-toggle"]');
    var lossCard = root.querySelector('[data-role="loss-card"]');
    var lossBadge = root.querySelector('[data-role="loss-badge"]');

    toggleBtn.addEventListener('click', function () {
      var active = toggleBtn.getAttribute('aria-pressed') === 'true';
      var next = !active;
      toggleBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
      lossCard.classList.toggle('is-highlighted', next);
      lossBadge.textContent = next ? 'Physics constraints active' : 'Data + physics terms';
    });
  }

  /* ------------------------------------------------------------------------
     5. DIGITAL TWIN LOOP (research.html#digital-twin)
     ------------------------------------------------------------------------ */
  function renderDtLoop(root, uid) {
    var nodes = [
      {
        key: 'asset',
        badge: '01 Physical Layer',
        title: 'Physical Asset / Sensors',
        sub: 'Unmanned boat, onboard motion/IoT/vision sensors & shore helm',
        flow: 'Streams hull & motion telemetry via ROS2; receives steering commands from the 3D Twin.'
      },
      {
        key: 'telemetry',
        badge: '02 Transport',
        title: 'Unity-ROS / ROS2 Telemetry',
        sub: 'Bidirectional topic messaging, time-synced state packets',
        flow: 'Bridges field sensors, shore helm, and virtual simulation environments.'
      },
      {
        key: 'engine',
        badge: '03 Simulation Engine',
        title: '3D Physics & Simulation Engine',
        sub: 'Unity-ROS vessel twin & MuJoCo-ROS2 simulation',
        flow: 'Runs real-time vessel dynamics in Unity-ROS and mobile obstacle simulation in MuJoCo-ROS2.'
      },
      {
        key: 'console',
        badge: '04 Twin Layer',
        title: '3D Twin & Remote Control',
        sub: 'Synchronized 3D viewport & shore helm',
        flow: 'Renders synchronized 3D vessel state for operators and dispatches remote guidance commands back through ROS2.'
      }
    ];

    root.innerHTML =
      '<div class="cpf-head">' +
        '<div class="cpf-title-group">' +
          '<span class="cpf-eyebrow">' + ARROW_LOOP + '<span>Bidirectional Sync</span></span>' +
          '<h3 class="cpf-title">Unmanned Vessel Digital Twin</h3>' +
        '</div>' +
      '</div>' +
      '<div class="cpf-dt-grid" role="tablist" aria-label="Digital twin loop nodes">' +
        nodes.map(function (n, i) {
          return (
            '<button type="button" class="cpf-dt-node" role="tab" id="' + uid + '-dt-' + n.key + '"' +
            ' aria-selected="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + uid + '-dt-panel"' +
            ' tabindex="' + (i === 0 ? '0' : '-1') + '" data-key="' + n.key + '">' +
              '<span class="cpf-dt-node-head">' +
                '<span class="cpf-dt-badge">' + esc(n.badge) + '</span>' +
                '<span class="cpf-chip">&#8596; Sync</span>' +
              '</span>' +
              '<span class="cpf-dt-node-title">' + esc(n.title) + '</span>' +
              '<span class="cpf-dt-node-sub">' + esc(n.sub) + '</span>' +
            '</button>'
          );
        }).join('') +
      '</div>' +
      '<div class="cpf-dt-bridge" role="tabpanel" id="' + uid + '-dt-panel" aria-labelledby="' + uid + '-dt-asset" tabindex="0" aria-live="polite">' +
        '<div class="cpf-dt-bridge-main" data-role="dt-flow"></div>' +
        '<span class="cpf-chip cpf-chip--teal" data-role="dt-link"></span>' +
      '</div>';

    var panel = root.querySelector('#' + uid + '-dt-panel');
    var flowEl = root.querySelector('[data-role="dt-flow"]');
    var linkEl = root.querySelector('[data-role="dt-link"]');

    function updateNode(key) {
      var node = nodes.filter(function (n) { return n.key === key; })[0] || nodes[0];
      panel.setAttribute('aria-labelledby', uid + '-dt-' + node.key);
      flowEl.innerHTML = '<strong>' + esc(node.title) + ':</strong> ' + esc(node.flow);
      linkEl.textContent = 'Asset \u2194 ROS2 \u2194 Unity/MuJoCo \u2194 3D Twin';
    }

    updateNode('asset');
    wireTablist(root.querySelector('[role="tablist"]'), updateNode);
  }

  /* ------------------------------------------------------------------------
     Mount all .cp-figure[data-figure] containers
     ------------------------------------------------------------------------ */
  var RENDERERS = {
    'cp-loop': renderCpLoop,
    'fracture-pipeline': renderFracturePipeline,
    'urn-control': renderUrnControl,
    'ts-signature': renderTsSignature,
    'pinn-architecture': renderPinnArchitecture,
    'dt-loop': renderDtLoop
  };

  function mountAll() {
    var containers = document.querySelectorAll('.cp-figure[data-figure]');
    Array.prototype.forEach.call(containers, function (el, idx) {
      if (el.dataset.figureMounted === '1') return;
      var type = el.getAttribute('data-figure');
      var render = RENDERERS[type];
      if (!render) return;
      el.dataset.figureMounted = '1';
      render(el, 'cpf-' + type + '-' + idx);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountAll);
  } else {
    mountAll();
  }
})();
