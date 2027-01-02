(() => {
  'use strict';
  const root=document.getElementById('research-explorer'); if(!root)return;
  const $=id=>document.getElementById('rx-'+id), qs=s=>root.querySelectorAll(s);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const papers=[
  {
    "short": "Branched-fin PCM melting",
    "focus": "Thermal energy storage",
    "role": "First author",
    "metric": "78.91%",
    "metricLabel": "Reduction in simulated melting time",
    "metric2": "22.50 min",
    "metric2Label": "Optimized melting time",
    "summary": "The angled Y-fin accelerates melting by strengthening heat conduction and natural-convection circulation in the shell-and-tube storage unit.",
    "method": "Eight branched fin configurations were studied using transient 2D CFD with n-eicosane PCM and natural convection. ANN, XGBoost and Random Forest models were trained on the simulation dataset and tested on unseen cases within the studied parameter range.",
    "contribution": "Study design, CFD simulations and validation, preparation of data and figures, and manuscript drafting.",
    "labels": [
      "Finless baseline",
      "Angled Y-fin"
    ],
    "values": [
      106.67,
      22.5
    ],
    "unit": "min",
    "precision": 2,
    "chartTitle": "Melting time comparison",
    "limitation": "Numerical results and ML predictions within the investigated geometries and operating range. Generalization beyond that range is not established.",
    "title": "Machine learning prediction of melting performance of phase change materials with branched fin designs in shell and tube thermal energy storage units",
    "journal": "Journal of Energy Storage",
    "authors": "Mahin Muntasim, Arup Das, Md. Maruful Islam Arnob, Syeda Tanjila Sarwar, Misbah Uddin Ahmed, Suvro Bhowmick",
    "year": "2026 · Vol. 175 · 123267",
    "citation": "Muntasim, M., Das, A., Arnob, M. M. I., Sarwar, S. T., Ahmed, M. U., & Bhowmick, S. (2026). Machine learning prediction of melting performance of phase change materials with branched fin designs in shell and tube thermal energy storage units. Journal of Energy Storage, 175, 123267. https://doi.org/10.1016/j.est.2026.123267",
    "bibtex": "@article{muntasim2026branched,\n  title={Machine learning prediction of melting performance of phase change materials with branched fin designs in shell and tube thermal energy storage units},\n  author={Muntasim, Mahin and Das, Arup and Arnob, Md. Maruful Islam and Sarwar, Syeda Tanjila and Ahmed, Misbah Uddin and Bhowmick, Suvro},\n  journal={Journal of Energy Storage},\n  volume={175},\n  pages={123267},\n  year={2026},\n  doi={10.1016/j.est.2026.123267}\n}",
    "doi": "https://doi.org/10.1016/j.est.2026.123267",
    "repo": "https://github.com/mahinmun2002/pcm-branched-fin-cfd-ml",
    "image": "assets/pcm-melting-graphical-abstract.webp",
    "caption": "Graphical abstract",
    "figures": [
      {
        "label": "Overview",
        "caption": "Full original graphical abstract",
        "src": "assets/pcm-melting-graphical-abstract.webp"
      },
      {
        "label": "Fin geometry",
        "caption": "Fig. 2 — Nine investigated fin configurations",
        "src": "assets/research-figures/paper-1-02-fin-geometry.png"
      },
      {
        "label": "Baseline CFD",
        "caption": "Fig. 10 — Baseline melting: liquid fraction and streamlines",
        "src": "assets/research-figures/paper-1-03-baseline-cfd.png"
      },
      {
        "label": "Fin CFD",
        "caption": "Fig. 14 — Liquid fraction and streamlines for Cases 6–9",
        "src": "assets/research-figures/paper-1-04-fin-cfd.png"
      },
      {
        "label": "Temperature",
        "caption": "Fig. 18 — Liquid fraction, temperature contours and average temperature profiles",
        "src": "assets/research-figures/paper-1-05-temperature.png"
      },
      {
        "label": "Rayleigh number",
        "caption": "Fig. 22 — Rayleigh number by fin configuration at 900 s",
        "src": "assets/research-figures/paper-1-06-rayleigh-number.png"
      },
      {
        "label": "Melting time",
        "caption": "Fig. 23 — Total melting time and enhancement ratio",
        "src": "assets/research-figures/paper-1-07-melting-time.png"
      },
      {
        "label": "Energy storage",
        "caption": "Fig. 24 — Stored energy and storage rate per unit mass",
        "src": "assets/research-figures/paper-1-08-energy-storage.png"
      },
      {
        "label": "Benchmark",
        "caption": "Fig. 25 — Comparison of melting times with previous studies",
        "src": "assets/research-figures/paper-1-09-benchmark.png"
      },
      {
        "label": "Correlation",
        "caption": "Fig. 29 — Correlation between geometric parameters and thermal outputs",
        "src": "assets/research-figures/paper-1-10-correlation.png"
      }
    ],
    "evidence": {
      "methodTitle": "From fin geometry to predictive thermal modelling",
      "methodLead": "A controlled CFD–ML investigation of how branched fin designs change heat transfer and melting dynamics in a shell-and-tube latent heat storage unit.",
      "method": [
        [
          "Geometry & materials",
          "Compared eight branched fin configurations with a finless reference using n-eicosane PCM. The finned designs maintained a common fin-to-unfinned area ratio of 3.52%."
        ],
        [
          "CFD formulation",
          "Solved transient two-dimensional natural-convection melting using the finite-volume enthalpy–porosity model. PCM started at 290 K, with an inner wall held at 328 K and an insulated outer shell."
        ],
        [
          "Numerical verification",
          "Checked mesh and time-step independence, then validated liquid-fraction and temperature histories against published benchmark results."
        ],
        [
          "Machine learning",
          "Used 73 CFD-derived observations with a 70:30 train–test split. Compared ANN, XGBoost regression and random forest with hyperparameter tuning and five-fold cross-validation. Tracked liquid fraction, melting time and final temperature."
        ]
      ],
      "findingTitle": "Angled branching accelerates PCM melting",
      "findingLead": "Case 8 achieved the shortest simulated melting duration among all nine cases.",
      "findings": [
        [
          "78.91% shorter melting time",
          "Reduced melting from 106.67 to 22.50 min relative to the unfinned reference."
        ],
        [
          "Underlying heat-transfer mechanism",
          "Extending angled branches toward the shell improved conductive heat penetration and promoted natural-convection circulation in otherwise slow-melting regions."
        ],
        [
          "0.9893 test R² for liquid fraction",
          "ANN achieved the best liquid-fraction prediction (MRE 2.21%). XGBoost regression attained a reported test R² of 1.0000 for melting time and final temperature."
        ],
        [
          "Below 3% relative error on unseen designs",
          "Two fully unseen geometry configurations were used to check model generalization within the tested parameter range."
        ]
      ],
      "scope": "Numerical melting-only study; the surrogate is not established outside the investigated geometry, PCM properties and boundary conditions.",
      "methodSource": "Sections 2–3, pp. 3–10",
      "findingSource": "Sections 4–5, pp. 27–30"
    },
    "anchor": "pcm-melting-paper",
    "q1": "https://www.scimagojr.com/journalsearch.php?q=21100400826&tip=sid"
  },
  {
    "short": "PCM charging & discharging",
    "focus": "Thermal cycling",
    "role": "Co-author",
    "metric": "38.04%",
    "metricLabel": "Reduction in simulated cycle time",
    "metric2": "167.25 min",
    "metric2Label": "Optimized cycle duration",
    "summary": "The optimized X-tip fin shortened the simulated charging–discharging cycle compared with the rectangular-fin baseline.",
    "method": "CFD and machine-learning models compare manufacturable fin configurations across PCM melting and solidification, isolating geometric effects through controlled comparisons.",
    "contribution": "CFD simulations, data analysis, validation, and manuscript drafting.",
    "labels": [
      "Rectangular-fin baseline",
      "Optimized X-tip fin"
    ],
    "values": [
      100,
      61.96
    ],
    "unit": "%",
    "precision": 2,
    "chartTitle": "Relative cycle duration",
    "limitation": "Relative cycle duration is normalized to the rectangular-fin baseline (100%). Results refer to simulated conditions.",
    "title": "CFD–ML predictive modeling of PCM thermal charging–discharging behavior using differently designed finned heat exchangers",
    "journal": "Applied Thermal Engineering",
    "authors": "Arup Das, Md. Sifat Khan, Mahin Muntasim, Syeda Tanjila Sarwar, Md. Maruful Islam Arnob, Suvro Bhowmick, Mohammad Rejaul Haque",
    "year": "2026 · Vol. 302 · 132081",
    "citation": "Das, A., Khan, M. S., Muntasim, M., Sarwar, S. T., Arnob, M. M. I., Bhowmick, S., & Haque, M. R. (2026). CFD–ML predictive modeling of PCM thermal charging–discharging behavior using differently designed finned heat exchangers. Applied Thermal Engineering, 302, 132081. https://doi.org/10.1016/j.applthermaleng.2026.132081",
    "bibtex": "@article{das2026pcmcycle,\n  title={CFD--ML predictive modeling of PCM thermal charging--discharging behavior using differently designed finned heat exchangers},\n  author={Das, Arup and Khan, Md. Sifat and Muntasim, Mahin and Sarwar, Syeda Tanjila and Arnob, Md. Maruful Islam and Bhowmick, Suvro and Haque, Mohammad Rejaul},\n  journal={Applied Thermal Engineering},\n  volume={302},\n  pages={132081},\n  year={2026},\n  doi={10.1016/j.applthermaleng.2026.132081}\n}",
    "doi": "https://doi.org/10.1016/j.applthermaleng.2026.132081",
    "repo": "https://github.com/mahinmun2002/pcm-cyclic-fintip-cfd-ml",
    "image": "assets/pcm-charging-discharging-graphical-abstract.webp",
    "caption": "Graphical abstract",
    "figures": [
      {
        "label": "Overview",
        "caption": "Full original graphical abstract",
        "src": "assets/pcm-charging-discharging-graphical-abstract.webp"
      },
      {
        "label": "Fin geometry",
        "caption": "Fig. 2 — Seven investigated four-sided fin configurations",
        "src": "assets/research-figures/paper-2-02-fin-geometry.png"
      },
      {
        "label": "ML workflow",
        "caption": "Fig. 7 — CFD–ML workflow; the figure shows a 70:30 split, whereas Section 3.3 reports 80:20",
        "src": "assets/research-figures/paper-2-03-ml-workflow.png"
      },
      {
        "label": "Liquid fraction",
        "caption": "Fig. 8 — Charging and discharging liquid fraction and streamlines",
        "src": "assets/research-figures/paper-2-04-liquid-fraction.png"
      },
      {
        "label": "Thermal fields",
        "caption": "Fig. 10 — Combined temperature and velocity fields during thermal cycling",
        "src": "assets/research-figures/paper-2-05-thermal-fields.png"
      },
      {
        "label": "Cycle time",
        "caption": "Fig. 13 — Charging, discharging and total cycle times for Cases 1–7",
        "src": "assets/research-figures/paper-2-06-cycle-time.png"
      },
      {
        "label": "Benchmark",
        "caption": "Fig. 18 — Melting and solidification times compared with literature",
        "src": "assets/research-figures/paper-2-07-benchmark.png"
      },
      {
        "label": "Correlation",
        "caption": "Fig. 23 — Correlation between geometric inputs and thermal outputs",
        "src": "assets/research-figures/paper-2-08-correlation.png"
      }
    ],
    "evidence": {
      "methodTitle": "Controlled optimization across a complete thermal cycle",
      "methodLead": "Evaluated fin-tip topology and radial height to improve both energy charging and discharging, rather than optimizing melting in isolation.",
      "method": [
        [
          "Topology screening",
          "Benchmarked six novel four-sided fin-tip designs against a conventional rectangular-fin reference. Optimized the best design, Case 4, by varying tip height under controlled geometric area constraints."
        ],
        [
          "Transient phase-change CFD",
          "Used a two-dimensional enthalpy–porosity formulation for consecutive melting and solidification. Evaluated temperature, evolving liquid fraction and flow structure."
        ],
        [
          "Verification & validation",
          "Performed grid convergence and time-step independence studies, with benchmark comparisons for the phase-change model."
        ],
        [
          "CFD-driven surrogate",
          "Trained ANN, XGBoost regression and random forest with geometric parameters and time as inputs; used an 80:20 train–test split and five-fold cross-validation. Evaluated liquid fraction, melting time, solidification time and temperature."
        ]
      ],
      "findingTitle": "Optimized fin-tip height cuts the full cycle duration",
      "findingLead": "Case 4(e), with a 27.4 mm fin-tip height, delivered the lowest simulated charging–discharging duration.",
      "findings": [
        [
          "38.04% shorter full cycle",
          "Achieved a total cycle of 167.25 min versus the rectangular-fin reference; a 13.64% improvement over the original Case 4."
        ],
        [
          "33.88 min melting duration",
          "Compared with 66.17 min for the initial Case 4 and 89.47 min for the rectangular baseline. The extended tips improve thermal reach and lower late-stage conduction resistance."
        ],
        [
          "1.0000 test R² for phase-change times",
          "Table 7 reports XGBoost regression at R² = 1.0000 for melting and solidification times within the evaluated dataset."
        ],
        [
          "0.34–2.53% unseen-case errors",
          "Two excluded designs and operating conditions provided an independent CFD comparison; all reported relative errors for melting and solidification were under 3%."
        ]
      ],
      "scope": "Results are simulation-based and dependent on the studied geometries, materials and operating conditions. Rounded R² values are not proof of error-free extrapolation.",
      "methodSource": "Sections 2–3, pp. 3–11",
      "findingSource": "Sections 4–5, pp. 20, 24–27; Table 7"
    },
    "anchor": "pcm-cycle-paper",
    "q1": "https://www.scimagojr.com/journalsearch.php?q=13688&tip=sid"
  },
  {
    "short": "Coronary hemodynamics",
    "focus": "Biomedical fluid dynamics",
    "role": "Co-author",
    "metric": "0.9994",
    "metricLabel": "Highest test R² (XGBoost)",
    "metric2": "0.9332",
    "metric2Label": "Lowest reported test R²",
    "summary": "A CFD–ML framework predicts pulsatile coronary flow under geometric abnormalities and pathological blood rheology.",
    "method": "Pulsatile non-Newtonian flow was simulated using the Carreau model in idealized healthy and pathological coronary arteries. CFD-derived data trained XGBoost, ANN and Random Forest regressors for velocity and wall shear stress.",
    "contribution": "Preliminary model design, CFD simulations, data collection, analysis, and manuscript review.",
    "labels": [
      "Lower reported test R²",
      "Upper reported test R²"
    ],
    "values": [
      0.9332,
      0.9994
    ],
    "unit": "",
    "precision": 4,
    "chartTitle": "Reported XGBoost test R² range",
    "limitation": "The paper reports excellent velocity prediction but larger errors for wall shear stress. These results are not patient-specific clinical validation.",
    "title": "A CFD–machine learning approach to coronary hemodynamic prediction under pathological blood rheology and complex vascular conditions",
    "journal": "Simulation Modelling Practice and Theory",
    "authors": "Arup Das, Syeda Tanjila Sarwar, Mahin Muntasim, Md. Sifat Khan, Suvro Bhowmick, Md. Maruful Islam Arnob, Mohammad Rejaul Haque",
    "year": "2026 · Vol. 153 · 103346",
    "citation": "Das, A., Sarwar, S. T., Muntasim, M., Khan, M. S., Bhowmick, S., Arnob, M. M. I., & Haque, M. R. (2026). A CFD–machine learning approach to coronary hemodynamic prediction under pathological blood rheology and complex vascular conditions. Simulation Modelling Practice and Theory, 153, 103346. https://doi.org/10.1016/j.simpat.2026.103346",
    "bibtex": "@article{das2026coronary,\n  title={A CFD--machine learning approach to coronary hemodynamic prediction under pathological blood rheology and complex vascular conditions},\n  author={Das, Arup and Sarwar, Syeda Tanjila and Muntasim, Mahin and Khan, Md. Sifat and Bhowmick, Suvro and Arnob, Md. Maruful Islam and Haque, Mohammad Rejaul},\n  journal={Simulation Modelling Practice and Theory},\n  volume={153},\n  pages={103346},\n  year={2026},\n  doi={10.1016/j.simpat.2026.103346}\n}",
    "doi": "https://doi.org/10.1016/j.simpat.2026.103346",
    "repo": "https://github.com/mahinmun2002/coronary-hemodynamics-cfd-ml",
    "image": "assets/coronary-arteries-and-pathologies.webp",
    "caption": "Coronary artery models",
    "figures": [
      {
        "label": "Coronary anatomy",
        "caption": "Fig. 1 — Heart anatomy and common coronary artery pathologies",
        "src": "assets/research-figures/paper-3-01-coronary-anatomy.png"
      },
      {
        "label": "Artery geometry",
        "caption": "Fig. 2 — Diseased, bypass-grafted and healthy coronary models",
        "src": "assets/research-figures/paper-3-02-artery-geometry.png"
      },
      {
        "label": "Inlet waveform",
        "caption": "Fig. 3 — Prescribed pulsatile inlet velocity over one cardiac cycle, reproduced from Ref. [5] of the paper",
        "src": "assets/research-figures/paper-3-03-inlet-waveform.png"
      },
      {
        "label": "ML workflow",
        "caption": "Fig. 7 — CFD–ML workflow for hemodynamic prediction",
        "src": "assets/research-figures/paper-3-04-ml-workflow.png"
      },
      {
        "label": "Pressure fields",
        "caption": "Fig. 18 — Pressure contours for healthy blood-2 at systole and diastole",
        "src": "assets/research-figures/paper-3-05-pressure-fields.png"
      },
      {
        "label": "Velocity fields",
        "caption": "Fig. 13 — Diabetic blood-flow velocity contours at systole and diastole",
        "src": "assets/research-figures/paper-3-06-velocity-fields.png"
      }
    ],
    "evidence": {
      "methodTitle": "Pulsatile coronary CFD with a data-driven surrogate",
      "methodLead": "Integrated coronary geometry, non-Newtonian blood rheology and transient flow modelling to examine how vascular abnormalities influence hemodynamic response.",
      "method": [
        [
          "Twelve simulated cases",
          "Crossed three idealized coronary geometries—healthy, diseased with stenosis and aneurysm, and diseased with bypass graft—with four blood variants."
        ],
        [
          "Physiological flow model",
          "Applied the Carreau shear-thinning viscosity model and a time-varying inlet waveform via a user-defined function. Resolved flow velocity, pressure and wall shear stress (WSS) over the cardiac cycle."
        ],
        [
          "Numerical independence",
          "Used a selected polyhedral mesh of approximately 790,000 elements and a 0.001 s time step; evaluated mesh refinement and cardiac-cycle consistency."
        ],
        [
          "ML prediction & testing",
          "Compared XGBoost regression, ANN and random forest using 120 CFD-derived data sets, a 70:30 train–test split and five-fold cross-validation. Predicted LAD/LCX velocity and WSS."
        ]
      ],
      "findingTitle": "Geometry and blood rheology jointly reshape coronary flow",
      "findingLead": "The simulations reveal distinct changes in flow and shear caused by vessel narrowing, dilation and bypass grafting.",
      "findings": [
        [
          "30–45% higher velocity",
          "Anemic blood showed higher velocities than healthy blood in the simulated conditions. Stenotic regions produced fast jets and locally elevated WSS; aneurysmal regions showed slower recirculation."
        ],
        [
          "15–20% less low-WSS exposure",
          "Bypass grafting reduced low-WSS exposure duration for the studied diabetic-blood case."
        ],
        [
          "0.9994 test R² for both branch velocities",
          "XGBoost regression predicted LAD and LCX velocities with high accuracy. For WSS, random forest attained R² = 0.9385, slightly above XGBoost (0.9332)."
        ],
        [
          "98.84–98.95% time saving",
          "The reported comparison of two cases showed substantially lower computation time for XGBoost predictions than conventional CFD."
        ]
      ],
      "scope": "Idealized, rigid-wall geometries and simplified boundary conditions limit patient-specific applicability. WSS prediction remains less reliable than velocity prediction; no clinical validation was established.",
      "methodSource": "Sections 2–3, pp. 7–8, 13–14",
      "findingSource": "Abstract; Sections 4–5, pp. 36–37; Table 9"
    },
    "anchor": "coronary-flow-paper",
    "q1": "https://www.scimagojr.com/journalsearch.php?q=12189&tip=sid"
  }
];
  let selected=0, figure=0, tab='overview', animationToken=0, inView=false, toastTimer;
  const film=$('filmstrip'), strip=$('gallery-strip'), dialog=$('viewer');
  const getPaper=()=>papers[selected];
  function image(src,alt=''){const img=document.createElement('img');img.src=src;img.alt=alt;img.decoding='async';return img;}
  function chooseFigure(index, focus=false){
    const p=getPaper(), len=p.figures.length;figure=(index+len)%len;const f=p.figures[figure];
    $('art').replaceChildren(image(f.src,f.caption));$('figcaption').textContent=f.caption;$('figure-count').textContent=`${figure+1} / ${len}`;
    $('zoom').setAttribute('aria-label','Enlarge '+f.label);qs('.gallery-choice').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===figure)));
    const active=strip.children[figure];if(active){const x=active.offsetLeft;const end=x+active.offsetWidth;if(x<strip.scrollLeft)strip.scrollTo({left:x,behavior:reduced.matches?'auto':'smooth'});else if(end>strip.scrollLeft+strip.clientWidth)strip.scrollTo({left:end-strip.clientWidth,behavior:reduced.matches?'auto':'smooth'});if(focus)active.focus({preventScroll:true});}
  }
  function renderGallery(){strip.replaceChildren();getPaper().figures.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='gallery-choice';b.setAttribute('aria-pressed','false');const thumb=document.createElement('span');thumb.className='gallery-thumb';const img=image(f.src);img.loading='lazy';thumb.append(img);const label=document.createElement('span');label.className='label';label.textContent=f.label;b.append(thumb,label);b.onclick=()=>chooseFigure(i);b.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();chooseFigure(e.key==='Home'?0:e.key==='End'?getPaper().figures.length-1:i+(e.key==='ArrowRight'?1:-1),true);}};strip.append(b);});strip.scrollLeft=0;chooseFigure(0);}
  $('prev').onclick=()=>chooseFigure(figure-1);$('next').onclick=()=>chooseFigure(figure+1);
  let touchX=null;$('zoom').addEventListener('touchstart',e=>touchX=e.changedTouches[0].clientX,{passive:true});$('zoom').addEventListener('touchend',e=>{if(touchX!==null){const d=e.changedTouches[0].clientX-touchX;if(Math.abs(d)>50){chooseFigure(figure+(d<0?1:-1));e.preventDefault();}}touchX=null;},{passive:false});
  $('zoom').onclick=()=>{const f=getPaper().figures[figure];$('big').src=f.src;$('big').alt=f.caption;$('bigtitle').textContent=f.label;$('bigcaption').textContent=f.caption;dialog.showModal();$('close').focus();};$('close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>$('zoom').focus());
  function renderChart(){const p=getPaper(),max=selected===2?1:Math.max(...p.values);$('chart').innerHTML='<div class="detail-label">Key finding</div><div class="chart-title">'+esc(p.chartTitle)+'</div>'+p.values.map((v,i)=>'<div class="bar-label"><span>'+esc(p.labels[i])+'</span><b>'+v.toFixed(p.precision)+' '+esc(p.unit)+'</b></div><div class="bar-bg"><div class="bar '+(i===0?'muted':'')+'" data-width="'+v/max*100+'" style="width:'+v/max*100+'%"></div></div>').join('')+'<div class="caption">'+esc(selected===0?'Simulation-based melting time; lower is better.':selected===1?'Normalized cycle duration; lower is better.':'R² from test predictions across targets; scale 0–1.')+'</div>';}
  function renderDetail(){const p=getPaper(),d=p.evidence,el=$('detail');if(tab==='overview'){el.innerHTML='<div class="detail-label">Personal contribution</div><h2>My contribution to the study</h2><p>'+esc(p.contribution)+'</p><div class="detail-label">Research context</div><p>'+esc(p.summary)+'</p>';}
    else if(tab==='methods'||tab==='findings'){const m=tab==='methods',rows=m?d.method:d.findings;el.innerHTML='<div class="detail-label">'+(m?'Computational methodology':'Research outcomes')+'</div><h2>'+esc(m?d.methodTitle:d.findingTitle)+'</h2><p class="detail-intro">'+esc(m?d.methodLead:d.findingLead)+'</p><div class="evidence-stack">'+rows.map((r,i)=>'<div class="evidence-row '+(m?'':'finding')+'"><span class="evidence-index" aria-hidden="true">'+String(i+1).padStart(2,'0')+'</span><div><strong>'+esc(r[0])+'</strong><p>'+esc(r[1])+'</p></div></div>').join('')+'</div>'+(m?'':'<div class="scope-note"><strong>Scope &amp; limitations</strong><p>'+esc(d.scope)+'</p></div>')+'<div class="source-note">Source: <a href="'+esc(p.doi)+'" target="_blank" rel="noopener">'+esc(m?d.methodSource:d.findingSource)+'</a></div>';}
    else {el.innerHTML='<div class="detail-label">Reference</div><div class="citation">'+esc(p.citation)+'</div><div class="actions" style="margin-top:12px"><button type="button" class="btn" data-copy="citation">Copy citation</button><button type="button" class="btn" data-copy="bibtex">Copy BibTeX</button></div><p class="caption">'+esc(p.doi)+'</p>';}
  }
  const tabs=[...qs('.tab')];function setTab(index){tab=tabs[index].dataset.tab;tabs.forEach((b,i)=>{b.setAttribute('aria-selected',String(i===index));b.tabIndex=i===index?0:-1;});$('panel').setAttribute('aria-labelledby',tabs[index].id);renderDetail();}
  tabs.forEach((b,i)=>{b.onclick=()=>setTab(i);b.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const j=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:tabs.length-1))%tabs.length;setTab(j);tabs[j].focus();}};});
  function animateMetrics(force=false){const token=++animationToken,p=getPaper(),fields=['metric','metric2'],values=fields.map(k=>{const m=p[k].match(/^(\d+(?:\.(\d+))?)(.*)$/);return m?{value:Number(m[1]),precision:(m[2]||'').length,suffix:m[3]}:null;});const bars=[...qs('.bar')];const animate=!reduced.matches&&(force||inView)&&!document.hidden;fields.forEach((k,i)=>{$(k).setAttribute('aria-label',p[k]);$(k).textContent=animate&&values[i]?(0).toFixed(values[i].precision)+values[i].suffix:p[k];});bars.forEach(b=>b.style.width=(animate?0:b.dataset.width)+'%');if(!animate)return;const start=performance.now();function step(now){if(token!==animationToken)return;const t=document.hidden?1:Math.min(1,(now-start)/1800),e=1-(1-t)**3;fields.forEach((k,i)=>{const n=values[i];if(n)$(k).textContent=t===1?p[k]:(n.value*e).toFixed(n.precision)+n.suffix;});bars.forEach(b=>b.style.width=(Number(b.dataset.width)*e)+'%');if(t<1)requestAnimationFrame(step);}requestAnimationFrame(step);}
  function render(){const p=getPaper();for(const k of ['journal','role','title','summary','metric','metricLabel','metric2','metric2Label'])$(k).textContent=p[k];$('date').textContent=p.year+' · '+p.focus;$('authors').innerHTML=esc(p.authors).replace('Mahin Muntasim','<strong>Mahin Muntasim</strong>');$('doi').href=p.doi;$('repo').href=p.repo;$('q1').href=p.q1;qs('.film').forEach((b,i)=>{b.setAttribute('aria-selected',String(i===selected));b.tabIndex=i===selected?0:-1;});renderGallery();renderDetail();renderChart();animateMetrics();}
  papers.forEach((p,i)=>{const b=document.createElement('button');b.type='button';b.className='film';b.id='rx-paper-'+(i+1);b.setAttribute('role','tab');b.setAttribute('aria-controls','rx-stage');b.setAttribute('aria-label',p.short);const img=image(p.figures[0].src);img.className='thumb';b.append(img);const label=document.createElement('div');label.innerHTML='<span class="tag">Q1 · '+esc(p.role)+'</span><strong>'+esc(p.short)+'</strong><small>'+esc(p.journal)+'</small>';b.append(label);b.onclick=()=>{selected=i;render();};b.onkeydown=e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();selected=e.key==='Home'?0:e.key==='End'?papers.length-1:(i+(e.key==='ArrowRight'?1:papers.length-1))%papers.length;render();film.children[selected].focus();}};film.append(b);});
  $('replay').onclick=()=>animateMetrics(true);$('citation-button').dataset.copy='citation';
  root.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;const text=getPaper()[b.dataset.copy];let ok=false;try{await navigator.clipboard.writeText(text);ok=true;}catch{const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.append(t);t.select();try{ok=document.execCommand('copy');}catch{}t.remove();b.focus();}$('toast').textContent=ok?'Copied to clipboard':'Copy unavailable in this browser';clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2500);if(ok){const label=b.dataset.label||b.textContent;b.dataset.label=label;b.textContent='Copied';clearTimeout(b.restore);b.restore=setTimeout(()=>b.textContent=label,1800);}});
  function applyHash(){const i=papers.findIndex(p=>'#'+p.anchor===location.hash);if(i>=0){selected=i;render();document.getElementById('publications').scrollIntoView({block:'start'});}}window.addEventListener('hashchange',applyHash);
  render();root.hidden=false;document.querySelectorAll('#publications > [data-published-paper]').forEach(el=>el.hidden=true);applyHash();
  if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{for(const e of entries){const before=inView;inView=e.isIntersecting;if(inView&&!before)animateMetrics();else if(!inView&&before)animateMetrics();}},{threshold:0.25});obs.observe($('metric').closest('.metric-row'));}else{inView=true;animateMetrics();}
  reduced.addEventListener?.('change',()=>animateMetrics());document.addEventListener('visibilitychange',()=>{if(document.hidden)animateMetrics();});
})();
