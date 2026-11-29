// Built by npm run build. Edit frontend/ sources instead.
const CARD_CSS="/* Card-local design tokens; an absent/neutral style follows Home Assistant. */\n.rs-root{--rs-base:var(--primary-background-color);--rs-panel:var(--ha-card-background,var(--card-background-color));--rs-ink:var(--primary-text-color);--rs-muted:var(--secondary-text-color);--rs-accent:var(--accent-color,var(--primary-color));--rs-bright:var(--primary-color);--rs-soft:var(--secondary-background-color);--rs-line:var(--divider-color);--rs-display:'Retro Space Display',sans-serif;box-sizing:border-box;container-type:inline-size;width:100%;min-width:0;color:var(--rs-ink);background:var(--rs-base);font:400 16px/1.4 'Retro Space Barlow',sans-serif;overflow-wrap:anywhere;color-scheme:normal}\n.rs-root[data-style=tour]{--rs-base:#eee6cf;--rs-panel:#f7f0da;--rs-ink:#162f37;--rs-muted:#3f5554;--rs-accent:#ad3e23;--rs-bright:#d75b30;--rs-soft:#c3d8c5;--rs-line:#162f37}\n.rs-root[data-style=mars]{--rs-base:#e9402d;--rs-panel:#ffedbd;--rs-ink:#141018;--rs-muted:#4e4142;--rs-accent:#8e281d;--rs-bright:#e9402d;--rs-soft:#edb846;--rs-line:#211e2b}\n.rs-root[data-style=console]{--rs-base:#202d37;--rs-panel:#2d3c48;--rs-ink:#f5e6c7;--rs-muted:#d1c6b3;--rs-accent:#edc77b;--rs-bright:#dfb267;--rs-soft:#354c5b;--rs-line:#b5b9ad}\n.rs-root[data-style=atomic]{--rs-base:#f0e4cb;--rs-panel:#fcf3df;--rs-ink:#183e43;--rs-muted:#3b5c5c;--rs-accent:#b4432a;--rs-bright:#e8b955;--rs-soft:#d5e3ce;--rs-line:#183e43}\n.rs-root[data-style=transit]{--rs-base:#e9e9df;--rs-panel:#f9f9ef;--rs-ink:#153638;--rs-muted:#425857;--rs-accent:#a93522;--rs-bright:#e8b94b;--rs-soft:#bfd7d3;--rs-line:#153638}\n.rs-root[data-style=deep]{--rs-base:#101f35;--rs-panel:#182d47;--rs-ink:#eee6ce;--rs-muted:#c1c7c8;--rs-accent:#f0b867;--rs-bright:#f0b867;--rs-soft:#25465b;--rs-line:#8098ae}\n.rs-root[data-style=disco]{--rs-base:#f2dcb6;--rs-panel:#fff0cf;--rs-ink:#492617;--rs-muted:#6c402b;--rs-accent:#a43b20;--rs-bright:#eab45e;--rs-soft:#eab45e;--rs-line:#6f3c21}\n.rs-root[data-style=blueprint]{--rs-base:#133d68;--rs-panel:#194773;--rs-ink:#f0f2df;--rs-muted:#c6dced;--rs-accent:#f6d17c;--rs-bright:#f6d17c;--rs-soft:#285e8c;--rs-line:#a1c5e2}\n.rs-root[data-style=streamline]{--rs-base:#e9e3d2;--rs-panel:#fbf4e1;--rs-ink:#153f43;--rs-muted:#3c5a57;--rs-accent:#98512a;--rs-bright:#98512a;--rs-soft:#d1dece;--rs-line:#153f43}\n.rs-root[data-style=terminal]{--rs-base:#171c19;--rs-panel:#1c2922;--rs-ink:#c5e8c6;--rs-muted:#a0c4a5;--rs-accent:#d4efac;--rs-bright:#d4efac;--rs-soft:#2b4030;--rs-line:#7c9b7c;--rs-display:'Courier New',monospace;font-family:'Courier New',monospace}\n.rs-root *,.rs-root *::before,.rs-root *::after{box-sizing:border-box}\n.rs-root :is(h1,h2,p){margin:0}\n.rs-root :is(button,a){font:inherit;color:inherit;touch-action:manipulation}\n.rs-root button,.rs-root .action{min-width:44px;min-height:44px;padding:9px 13px;border:1px solid var(--rs-line);background:var(--rs-soft);border-radius:0;cursor:pointer;white-space:normal;overflow-wrap:anywhere}\n.rs-root button:disabled{cursor:not-allowed;opacity:.55}\n.rs-root a{text-decoration:none}\n.rs-root :focus-visible{outline:3px solid var(--rs-ink);outline-offset:3px;box-shadow:0 0 0 3px var(--rs-panel)}\n.rs-root svg{display:block;max-width:100%;flex-shrink:0}\n.rs-root .panel{color:var(--rs-ink);position:relative;min-width:0;padding:20px;border:1px solid var(--rs-line);background:var(--rs-panel)}\n.rs-root .panel-head{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--rs-line)}\n.rs-root .panel-head h2{min-width:0;font:400 28px/1.1 var(--rs-display);letter-spacing:.7px}\n.rs-root :is(.serial,.eyebrow){font-size:11px;font-weight:600;letter-spacing:1.7px;text-transform:uppercase}\n.rs-root .serial{color:var(--rs-muted)}\n.rs-root .hero{position:relative;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding:24px 20px;isolation:isolate}\n.rs-root .hero>*{min-width:0;max-width:100%}\n.rs-root .hero h1{font:400 clamp(48px,17cqi,112px)/.95 var(--rs-display);letter-spacing:1px;margin:10px 0}\n.rs-root .hero .eyebrow{color:var(--rs-accent)}\n.rs-root .subtitle{font-size:14px;color:var(--rs-muted);margin-top:12px}\n.rs-root .art{width:clamp(90px,28cqi,220px);max-width:100%;height:auto;color:var(--rs-accent)}\n.rs-root .weather-face{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}\n.rs-root .weather-face svg{width:76px;height:76px}\n.rs-root .reading{min-width:0;font:400 clamp(36px,16cqi,88px)/1 var(--rs-display)}\n.rs-root .reading :is(b,strong){font:inherit}\n.rs-root .unit{font:600 12px/1.4 'Retro Space Barlow',sans-serif;letter-spacing:1px}\n.rs-root .sub{margin-top:10px;color:var(--rs-muted);font-size:13px}\n.rs-root .people{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(64px,100%),1fr));gap:16px 8px;text-align:center}\n.rs-root .person{min-width:0;padding:5px}\n.rs-root .avatar{position:relative;display:grid;place-items:center;width:50px;max-width:100%;height:50px;margin:0 auto 10px;border:1px solid var(--rs-ink);border-radius:50%;background:var(--rs-soft);font:400 23px/1 var(--rs-display)}\n.rs-root .name{min-width:0;font-weight:600}\n.rs-root .person :is(.name,.state){display:block}\n.rs-root .state{font-size:12px;white-space:normal;overflow-wrap:anywhere}\n.rs-root .person .state{color:var(--rs-muted);margin-top:4px}\n.rs-root .climate{display:flex;flex-direction:column;align-items:center}\n.rs-root .climate .panel-head{width:100%}\n.rs-root .gauge{position:relative;flex-shrink:0;width:210px;max-width:100%;aspect-ratio:1;margin:20px auto 15px;border:2px solid var(--rs-ink);border-radius:50%;background:repeating-conic-gradient(from -130deg,var(--rs-ink) 0 1deg,transparent 1deg 10deg)}\n.rs-root .gauge::before{content:'';position:absolute;inset:6%;border:1px solid var(--rs-line);border-radius:inherit;background:var(--rs-panel)}\n.rs-root .gauge-core{position:absolute;inset:14%;display:flex;flex-direction:column;justify-content:center;align-items:center;min-width:0;padding:8px;border:1px solid var(--rs-line);border-radius:inherit;background:var(--rs-soft);text-align:center}\n.rs-root .gauge-core::before{content:'';position:absolute;top:6px;left:50%;width:3px;height:12px;background:var(--rs-accent)}\n.rs-root .value{max-width:100%;font:400 clamp(32px,16cqi,65px)/1 var(--rs-display);overflow-wrap:anywhere}\n.rs-root .gauge .unit{margin-top:5px;font-size:10px}\n.rs-root .temp-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:14px 0 18px}\n.rs-root .temp-actions button{min-width:58px;font-size:24px}\n.rs-root .row{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:11px 0;border-bottom:1px solid var(--rs-line);font-size:14px}\n.rs-root .row:last-child{border-bottom:0}\n.rs-root .row .name{flex:1 1 100px}\n.rs-root .row .state{flex:0 1 auto}\n.rs-root .row :is(svg,ha-icon){width:24px;height:24px}\n.rs-root .energy .reading{margin:12px 0;font-size:43px}\n/* No sample fills: runtime data owns meter widths and bar heights. */\n.rs-root .meter{height:10px;margin-top:12px;border:1px solid var(--rs-line);background:var(--rs-soft)}\n.rs-root .meter i{display:block;height:100%;max-width:100%;background:var(--rs-accent)}\n.rs-root .bars{display:flex;align-items:flex-end;gap:5px;height:64px;border-bottom:1px solid var(--rs-line)}\n.rs-root .bars i{display:block;min-width:0;flex:1;max-height:100%;background:var(--rs-accent)}\n.rs-root .bars i:nth-child(3n){background:var(--rs-bright)}\n.rs-root :is(.nav,.shortcuts){display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}\n.rs-root :is(.nav,.shortcuts) a{display:flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;max-width:100%;padding:10px 18px;border:1px solid var(--rs-line);text-align:center}\n.rs-root .nav a.active{background:var(--rs-ink);color:var(--rs-base);font-weight:600}\n\n/* Printed orbital panels, capsule rail and hard ink shadows. */\n.rs-root[data-style=tour] .panel{border-width:2px;box-shadow:4px 4px 0 var(--rs-ink);margin:0 4px 4px 0}\n.rs-root[data-style=tour] .weather{background:var(--rs-soft)}\n.rs-root[data-style=tour] .climate{--rs-panel:#d9dfbd}\n.rs-root[data-style=tour] .gauge-core{background:#f7f0da}\n.rs-root[data-style=tour] .hero{border-top:6px solid transparent;border-image:linear-gradient(90deg,#162f37 0 33%,#d75b30 33% 66%,#c3d8c5 66%) 1}\n.rs-root[data-style=tour] .avatar::after{content:'';position:absolute;inset:-5px;border:1px solid var(--rs-ink);border-bottom-color:transparent;border-radius:50%;transform:rotate(-35deg);pointer-events:none}\n.rs-root[data-style=tour] .nav{border:2px solid var(--rs-line);border-radius:28px;padding:4px}\n.rs-root[data-style=tour] .nav a{border:0;border-radius:24px;flex:1 1 auto}\n.rs-root[data-style=tour] .nav a.active{background:var(--rs-accent);color:var(--rs-panel)}\n.rs-root[data-style=tour] .shortcuts a{border-radius:30px 30px 5px 5px;box-shadow:3px 3px 0 var(--rs-ink)}\n\n/* Saturated blocks, broken stripes and weighty squared outlines. */\n.rs-root[data-style=mars] .panel{border-width:3px}\n.rs-root[data-style=mars] .panel-head{border-bottom-width:2px}\n.rs-root[data-style=mars] .hero{border-bottom:8px solid var(--rs-ink);background:linear-gradient(135deg,transparent 80%,#edb846 80% 85%,transparent 85% 90%,#141018 90%)}\n.rs-root[data-style=mars] .hero .eyebrow{display:inline-block;padding:4px 10px;color:#ffedbd;background:#141018}\n.rs-root[data-style=mars] .weather{background:#efb940}\n.rs-root[data-style=mars] .family{background:#8dc5bc}\n.rs-root[data-style=mars] .energy{background:#edb846}\n.rs-root[data-style=mars] .climate{--rs-panel:#141018;--rs-ink:#ffedbd;--rs-muted:#ffedbd;--rs-line:#ffedbd}\n.rs-root[data-style=mars] .gauge-core{color:#141018}\n.rs-root[data-style=mars] .temp-actions button{background:#ffedbd;color:#141018}\n.rs-root[data-style=mars] .chores .row{border-bottom-style:dashed}\n.rs-root[data-style=mars] .nav{gap:0;background:#141018;color:#ffedbd}\n.rs-root[data-style=mars] .nav a{border-color:#ffedbd;flex:1 1 auto}\n.rs-root[data-style=mars] .nav a.active{background:#ffedbd;color:#141018}\n\n/* Recessed metal frames, screw heads and mechanical keys. */\n.rs-root[data-style=console] .panel{border-radius:8px;box-shadow:inset 0 0 0 4px #24333e}\n.rs-root[data-style=console] .panel::before,.rs-root[data-style=console] .panel::after{content:'+';position:absolute;right:6px;top:3px;color:var(--rs-muted);font:12px monospace;pointer-events:none}\n.rs-root[data-style=console] .panel::after{top:auto;bottom:3px}\n.rs-root[data-style=console] :is(.panel-head h2,.serial,.eyebrow){font-family:monospace;text-transform:uppercase}\n.rs-root[data-style=console] .panel-head h2{font-size:16px}\n.rs-root[data-style=console] .weather{background:#394d58}\n.rs-root[data-style=console] :is(.climate,.energy){--rs-panel:#182832}\n.rs-root[data-style=console] .avatar{border-radius:9px;background:#182832;font-family:monospace}\n.rs-root[data-style=console] .gauge-core{background:radial-gradient(circle at 35% 25%,#4b5a62,#24333e);box-shadow:0 5px 0 #080f15}\n.rs-root[data-style=console] .value{font-family:monospace;font-size:48px}\n.rs-root[data-style=console] .temp-actions button{border-color:#101d26;border-radius:5px;background:#dccda9;color:#17242e;box-shadow:0 4px 0 #0e1820}\n.rs-root[data-style=console] .nav{padding:5px;border:1px solid var(--rs-line);border-radius:5px;background:#18232d}\n.rs-root[data-style=console] .nav a{border-color:#6c7c83;border-radius:3px}\n.rs-root[data-style=console] .nav a.active{background:#edc77b;color:#202d37;box-shadow:inset 0 -4px 0 #b98d42}\n\n/* Asymmetric enamel corners and boomerang controls. */\n.rs-root[data-style=atomic]{background:radial-gradient(ellipse at 90% 0,#c7d9c7,transparent 46%),#f0e4cb}\n.rs-root[data-style=atomic] .hero h1{transform:skew(-5deg);transform-origin:center;letter-spacing:-1px}\n.rs-root[data-style=atomic] .hero::after{content:'';width:42px;height:42px;background:var(--rs-accent);clip-path:polygon(50% 0,58% 38%,100% 20%,65% 50%,100% 80%,58% 62%,50% 100%,42% 62%,0 80%,35% 50%,0 20%,42% 38%);pointer-events:none}\n.rs-root[data-style=atomic] .weather{border-radius:64px 9px 9px 9px;background:#e8b955;padding-top:26px}\n.rs-root[data-style=atomic] .family{border-radius:8px 60px 8px 8px}\n.rs-root[data-style=atomic] .climate{--rs-panel:#d5e3ce;border-radius:100px 100px 14px 14px;padding-top:34px;box-shadow:5px 6px 0 #183e43;margin:0 5px 6px 0}\n.rs-root[data-style=atomic] .climate .panel-head{justify-content:center;border:0}\n.rs-root[data-style=atomic] .gauge-core{background:#fcf3df}\n.rs-root[data-style=atomic] .chores{border-radius:8px 8px 40px 8px}\n.rs-root[data-style=atomic] .appliances{border-radius:8px 8px 8px 40px}\n.rs-root[data-style=atomic] .energy{--rs-ink:#fcf3df;--rs-muted:#fcf3df;--rs-line:#fcf3df;background:#183e43;border-radius:40px}\n.rs-root[data-style=atomic] .energy .bars i{background:#e8b955}\n.rs-root[data-style=atomic] :is(.avatar,.nav a,.shortcuts a){border-radius:28px 5px 28px 5px;border-width:2px}\n.rs-root[data-style=atomic] .nav a.active{background:#b4432a;color:#fcf3df;border-color:#b4432a}\n\n/* Wayfinding rail and station markers, not a page-wide sidebar. */\n.rs-root[data-style=transit] .hero{border-bottom:8px solid #a93522}\n.rs-root[data-style=transit] .panel{border:0;border-top:3px solid #153638}\n.rs-root[data-style=transit] .panel-head{border:0;padding-bottom:0}\n.rs-root[data-style=transit] .panel-head h2{font:600 19px/1.2 'Retro Space Barlow',sans-serif;letter-spacing:-.2px}\n.rs-root[data-style=transit] .serial{font:400 30px/1 var(--rs-display);color:#a93522}\n.rs-root[data-style=transit] .weather{background:#e8b94b}\n.rs-root[data-style=transit] :is(.family,.energy){background:#bfd7d3}\n.rs-root[data-style=transit] .avatar{border-radius:0;border-width:2px;background:#f9f9ef}\n.rs-root[data-style=transit] .climate{--rs-panel:#153638;--rs-ink:#f9f9ef;--rs-muted:#f9f9ef;--rs-line:#f9f9ef}\n.rs-root[data-style=transit] .climate .serial{color:#e8b94b}\n.rs-root[data-style=transit] .gauge-core{background:#153638}\n.rs-root[data-style=transit] .temp-actions button{background:#f9f9ef;color:#153638}\n.rs-root[data-style=transit] :is(.nav,.shortcuts){flex-direction:column;gap:8px;border-left:4px solid #153638;margin-left:8px;padding-left:17px}\n.rs-root[data-style=transit] :is(.nav,.shortcuts) a{position:relative;justify-content:flex-start;border:0;border-bottom:1px solid #153638;text-align:left}\n.rs-root[data-style=transit] :is(.nav,.shortcuts) a::before{content:'';position:absolute;left:-26px;top:16px;width:14px;height:14px;border:3px solid #153638;border-radius:50%;background:#e9e9df}\n.rs-root[data-style=transit] .nav a.active{background:#a93522;color:#f9f9ef}\n\n/* Celestial chart dots and concentric instruments. */\n.rs-root[data-style=deep]{background:radial-gradient(#6d869d55 .7px,transparent .8px) 0 0/24px 24px,radial-gradient(ellipse at 15% 5%,#28405a,transparent 52%),#101f35}\n.rs-root[data-style=deep] .hero h1{letter-spacing:4px}\n.rs-root[data-style=deep] .art{color:#91bcc8}\n.rs-root[data-style=deep] .panel{background:#182d47ed;border-radius:5px}\n.rs-root[data-style=deep] .panel-head h2{font:600 13px/1.4 'Retro Space Barlow',sans-serif;text-transform:uppercase;letter-spacing:1.7px}\n.rs-root[data-style=deep] .serial{color:#f0b867}\n.rs-root[data-style=deep] .weather{border:0;background:transparent}\n.rs-root[data-style=deep] .weather-face{width:195px;max-width:calc(100% - 16px);aspect-ratio:1;margin:8px auto;flex-direction:column;justify-content:center;gap:4px;padding:15px;border:1px solid #91bcc8;border-radius:50%;box-shadow:0 0 0 7px #101f35,0 0 0 8px #668ba3}\n.rs-root[data-style=deep] .weather-face .reading{font-size:60px}\n.rs-root[data-style=deep] .weather-face svg{width:40px;height:40px;color:#f0b867}\n.rs-root[data-style=deep] .family{background:#20384d}\n.rs-root[data-style=deep] .people{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 12px}\n.rs-root[data-style=deep] .avatar{border-color:#91bcc8;background:#13263b;box-shadow:0 0 0 4px #20384d,0 0 0 5px #536e84}\n.rs-root[data-style=deep] .climate{--rs-panel:#13263b;background:#13263b;border-radius:130px 130px 6px 6px;padding-top:42px}\n.rs-root[data-style=deep] .climate .panel-head{justify-content:center;border:0}\n.rs-root[data-style=deep] .gauge{border-color:#91bcc8;max-width:calc(100% - 16px);box-shadow:0 0 0 7px #13263b,0 0 0 8px #526f85}\n.rs-root[data-style=deep] .gauge-core{background:radial-gradient(#31516a,#182d47);border-color:#91bcc8}\n.rs-root[data-style=deep] .value{color:#f0b867}\n.rs-root[data-style=deep] .temp-actions button{border-radius:50%;min-width:48px;min-height:48px;border-color:#91bcc8}\n.rs-root[data-style=deep] .energy{border-radius:60px;background:#203b51}\n.rs-root[data-style=deep] .nav{border-bottom:1px solid #8098ae;padding-bottom:12px}\n.rs-root[data-style=deep] .nav a{border-color:transparent}\n.rs-root[data-style=deep] .nav a.active{border-color:#f0b867;border-radius:30px;color:#f0b867;background:transparent}\n\n/* Sunset bands and oversized, round-ended modules. */\n.rs-root[data-style=disco]{background:radial-gradient(ellipse at 90% 0,#e9b766,transparent 46%),#f2dcb6}\n.rs-root[data-style=disco] .hero{border-top:10px solid #492617;border-bottom:12px solid transparent;border-image:linear-gradient(#a43b20 0 33%,#eab45e 33% 66%,#492617 66%) 1}\n.rs-root[data-style=disco] .hero h1{font-size:clamp(56px,19cqi,132px);letter-spacing:-2px}\n.rs-root[data-style=disco] .panel{border:2px solid #492617;border-radius:26px;box-shadow:0 5px 0 #492617;margin-bottom:5px}\n.rs-root[data-style=disco] .weather{background:#eab45e;border-radius:65px 26px 26px 26px}\n.rs-root[data-style=disco] .family{background:#ecbc81}\n.rs-root[data-style=disco] .avatar{background:#fff0cf;border:2px solid #492617;box-shadow:0 0 0 4px #ecbc81,0 0 0 6px #492617}\n.rs-root[data-style=disco] .climate{--rs-panel:#a43b20;--rs-ink:#fff0cf;--rs-muted:#fff0cf;--rs-line:#fff0cf;border-radius:110px 110px 26px 26px;padding-top:35px}\n.rs-root[data-style=disco] .climate .panel-head{justify-content:center;border:0}\n.rs-root[data-style=disco] .gauge{width:180px;border:5px solid #fff0cf;background:none}\n.rs-root[data-style=disco] .gauge-core{background:transparent;border:0}\n.rs-root[data-style=disco] .gauge-core::before{display:none}\n.rs-root[data-style=disco] .temp-actions button{background:#fff0cf;color:#492617;border-radius:30px}\n.rs-root[data-style=disco] .energy{--rs-ink:#fff0cf;--rs-muted:#fff0cf;--rs-line:#fff0cf;background:#492617;border-radius:60px}\n.rs-root[data-style=disco] .bars i{background:#eab45e}\n.rs-root[data-style=disco] .nav{border-block:4px solid #a43b20;padding:8px 0}\n.rs-root[data-style=disco] .nav a{border:0;border-radius:30px}\n.rs-root[data-style=disco] .nav a.active{background:#a43b20;color:#fff0cf}\n.rs-root[data-style=disco] .shortcuts a{border-radius:50px 50px 15px 15px;border-width:2px;box-shadow:0 4px 0 #492617}\n\n/* Drafting grid, registration crosses and engineering cells. */\n.rs-root[data-style=blueprint]{background:#133d68;background-image:linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px);background-size:20px 20px}\n.rs-root[data-style=blueprint] .hero{border-bottom:1px solid #a1c5e2}\n.rs-root[data-style=blueprint] .hero h1{letter-spacing:5px}\n@supports (-webkit-text-stroke:1px white){.rs-root[data-style=blueprint] .hero h1{-webkit-text-stroke:1px #f0f2df;color:transparent}}\n.rs-root[data-style=blueprint] :is(.subtitle,.eyebrow,.serial){font-family:monospace}\n.rs-root[data-style=blueprint] .panel{background:#133d68c9}\n.rs-root[data-style=blueprint] .panel::before,.rs-root[data-style=blueprint] .panel::after{content:'+';position:absolute;left:3px;top:0;font:18px monospace;color:#f6d17c;pointer-events:none}\n.rs-root[data-style=blueprint] .panel::after{left:auto;top:auto;right:3px;bottom:0}\n.rs-root[data-style=blueprint] .panel-head h2{font:600 14px/1.4 'Retro Space Barlow',sans-serif;text-transform:uppercase;letter-spacing:1.5px}\n.rs-root[data-style=blueprint] .serial{color:#f6d17c}\n.rs-root[data-style=blueprint] .avatar{border:1px dashed #a1c5e2;background:transparent}\n.rs-root[data-style=blueprint] .avatar::after{content:'';position:absolute;inset:-5px;border:1px solid #a1c5e2;border-radius:50%;pointer-events:none}\n.rs-root[data-style=blueprint] .climate{--rs-panel:#1e4e7b;background:#1e4e7b}\n.rs-root[data-style=blueprint] .gauge-core{border-style:dashed;background:transparent}\n.rs-root[data-style=blueprint] .value{color:#f6d17c}\n.rs-root[data-style=blueprint] .bars i{background:transparent;border:1px solid #f6d17c}\n.rs-root[data-style=blueprint] .nav{padding:5px;border:1px solid #a1c5e2}\n.rs-root[data-style=blueprint] .nav a{border:0;font-family:monospace}\n.rs-root[data-style=blueprint] .shortcuts a{border-style:dashed}\n\n/* Double frames, speed-line rails and porthole instrument faces. */\n.rs-root[data-style=streamline]{background:linear-gradient(120deg,#d0ded3,#e9e3d2 48%,#e4d4b6)}\n.rs-root[data-style=streamline] .hero{border-block:4px double #153f43}\n.rs-root[data-style=streamline] .hero h1{letter-spacing:5px}\n.rs-root[data-style=streamline] .panel{border-radius:24px;padding:22px;box-shadow:inset 0 0 0 5px #e9e2cf}\n.rs-root[data-style=streamline] .panel-head{border-bottom:4px double var(--rs-ink)}\n.rs-root[data-style=streamline] .panel-head h2{font-size:24px;letter-spacing:2px}\n.rs-root[data-style=streamline] .serial{font:400 14px/1 var(--rs-display);letter-spacing:2px;color:#98512a}\n.rs-root[data-style=streamline] .weather{border-radius:70px 24px 24px 24px;background:#d1dece}\n.rs-root[data-style=streamline] .family{border-radius:24px 70px 24px 24px;background:#d1dece}\n.rs-root[data-style=streamline] .people{grid-template-columns:repeat(2,minmax(0,1fr))}\n.rs-root[data-style=streamline] .avatar{border:3px double #153f43;background:#fbf4e1}\n.rs-root[data-style=streamline] .climate{--rs-panel:#153f43;--rs-ink:#fbf4e1;--rs-muted:#fbf4e1;--rs-line:#fbf4e1;border-radius:150px 150px 24px 24px;padding-top:42px;box-shadow:inset 0 0 0 5px #416366}\n.rs-root[data-style=streamline] .climate .panel-head{justify-content:center;border:0;text-align:center}\n.rs-root[data-style=streamline] .gauge{border:5px double #fbf4e1}\n.rs-root[data-style=streamline] .gauge-core{border:5px double #153f43;background:#fbf4e1;color:#153f43}\n.rs-root[data-style=streamline] .temp-actions button{border:3px double #fbf4e1;border-radius:30px;background:#153f43;color:#fbf4e1}\n.rs-root[data-style=streamline] .energy{border-radius:60px;background:#d1dece}\n.rs-root[data-style=streamline] .bars{border:0;background:repeating-linear-gradient(0deg,transparent 0 15px,#153f4322 15px 16px)}\n.rs-root[data-style=streamline] .bars i{background:#153f43;border-radius:12px 12px 0 0}\n.rs-root[data-style=streamline] .nav{border-block:4px double #153f43;padding:7px 0}\n.rs-root[data-style=streamline] .nav a{border:0;border-right:1px solid #153f43}\n.rs-root[data-style=streamline] .nav a.active{border-radius:25px;background:#153f43;color:#fbf4e1}\n.rs-root[data-style=streamline] .shortcuts a{border:3px double #153f43;border-radius:42px 42px 8px 8px}\n\n/* Vector readout, segmented meters and raised hardware keys. */\n.rs-root[data-style=terminal]{background:linear-gradient(#141e17ed,#141e17ed),repeating-linear-gradient(transparent 0 3px,#0003 3px 4px)}\n.rs-root[data-style=terminal] .panel{background:transparent}\n.rs-root[data-style=terminal] :is(.panel-head,.row){border-bottom-style:dashed}\n.rs-root[data-style=terminal] .panel-head h2{font:600 13px/1.4 'Courier New',monospace;text-transform:uppercase;letter-spacing:.4px}\n.rs-root[data-style=terminal] .hero h1{font:600 clamp(30px,11cqi,66px)/1.1 'Courier New',monospace;letter-spacing:-2px;text-transform:uppercase}\n.rs-root[data-style=terminal] .hero h1::before{content:'> ';color:#d4efac}\n.rs-root[data-style=terminal] :is(.unit,.eyebrow,.serial,.state){font-family:'Courier New',monospace}\n.rs-root[data-style=terminal] .people{grid-template-columns:repeat(2,minmax(0,1fr))}\n.rs-root[data-style=terminal] .avatar{height:37px;border-radius:0;background:transparent;font:18px monospace}\n.rs-root[data-style=terminal] :is(.climate,.energy){--rs-panel:#203128;background:#203128}\n.rs-root[data-style=terminal] .gauge{width:100%;aspect-ratio:auto;height:205px;border:0;border-block:1px dashed #7c9b7c;border-radius:0;background:repeating-linear-gradient(90deg,#7c9b7c 0 1px,transparent 1px 18px)}\n.rs-root[data-style=terminal] .gauge::before{inset:9px 0;border:0;border-radius:0}\n.rs-root[data-style=terminal] .gauge-core{inset:34px 0;border:0;border-radius:0;background:#203128}\n.rs-root[data-style=terminal] .gauge-core::before{display:none}\n.rs-root[data-style=terminal] .value{font-size:clamp(30px,18cqi,82px)}\n.rs-root[data-style=terminal] .temp-actions button{font:22px monospace;box-shadow:3px 3px 0 #07100a}\n.rs-root[data-style=terminal] .meter{height:12px;background:transparent}\n.rs-root[data-style=terminal] .meter i{background:repeating-linear-gradient(90deg,#c5e8c6 0 5px,transparent 5px 8px)}\n.rs-root[data-style=terminal] .bars i{background:repeating-linear-gradient(0deg,#c5e8c6 0 4px,transparent 4px 7px)}\n.rs-root[data-style=terminal] .nav{border-block:1px solid #7c9b7c;padding:7px 0}\n.rs-root[data-style=terminal] .nav a{border:0;border-right:1px solid #7c9b7c;font-size:13px}\n.rs-root[data-style=terminal] .shortcuts a{border-radius:0;background:#25392b;box-shadow:2px 3px 0 #060d08}\n\n/* Respond to the card's width even inside a wide HA dashboard. */\n@container (max-width:320px){\n  .rs-root .panel{padding:16px}\n  .rs-root .panel-head{align-items:flex-start}\n  .rs-root .hero{padding:20px 16px;gap:12px}\n  .rs-root .hero .art{width:90px}\n  .rs-root .temp-actions{gap:8px}\n  .rs-root :is(.nav,.shortcuts) a{padding-inline:12px}\n  .rs-root[data-style=atomic] .weather{padding-top:26px}\n  .rs-root[data-style=atomic] .climate,.rs-root[data-style=deep] .climate,.rs-root[data-style=disco] .climate,.rs-root[data-style=streamline] .climate{padding-top:36px;border-top-left-radius:70px;border-top-right-radius:70px}\n  .rs-root[data-style=deep] .weather-face .reading{font-size:46px}\n}\n@media (prefers-reduced-motion:reduce){\n  .rs-root,.rs-root *,.rs-root *::before,.rs-root *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}\n}\n@media (forced-colors:active){\n  .rs-root[data-style=blueprint] .hero h1{color:CanvasText;-webkit-text-stroke:0}\n  .rs-root .nav a.active{outline:2px solid Highlight;outline-offset:-3px}\n}\n:host{display:block;min-width:0} .rs-root .empty{padding:20px 0;font-size:16px}.rs-root .feedback{margin:0;min-height:0;padding:0 12px;font-size:13px}.rs-root .feedback:not(:empty){padding-block:12px}.rs-root .spinner{display:inline-block;width:14px;height:14px;border:2px solid currentColor;border-top-color:transparent;border-radius:50%;animation:rs-spin 1s linear infinite}.rs-root .mode-label{display:block;width:100%;font-size:14px}.rs-root select{width:100%;min-height:44px;font:inherit;border:1px solid var(--rs-line);color:var(--rs-ink);background:var(--rs-panel);padding:8px;margin-top:6px}.rs-root .nav a{gap:8px}.rs-root .weather-face ha-icon{--mdc-icon-size:64px;width:64px;height:64px}.rs-root .feedback,.rs-root .empty{overflow-wrap:anywhere}@keyframes rs-spin{to{transform:rotate(360deg)}}\n";
const CARD_VERSION = '0.1.0';
const STYLES = {tour:'Grand Tour',mars:'Mars Modern',console:'Mission Control',atomic:'Atomic Home',transit:'Lunar Transit',deep:'Deep Space',disco:'Solar Disco',blueprint:'Orbital Blueprint',streamline:'Cosmic Streamline',terminal:'Space Terminal'};
const KINDS = ['heading','navigation','shortcuts','weather','presence','climate','status','goal','energy'];
function finite(value) {
  if (value === null || value === undefined || value === '' || typeof value === 'boolean') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}
function entityState(hass, id) {
  if (!id) return {label:'Not configured',available:false,entity:null};
  if (!hass) return {label:'Loading...',available:false,entity:null};
  const entity = hass.states?.[id];
  if (!entity) return {label:'Entity not found',available:false,entity:null};
  if (entity.state === 'unavailable') return {label:'Unavailable',available:false,entity};
  if (entity.state === 'unknown' || entity.state === '' || entity.state === null) return {label:'Unknown',available:false,entity};
  return {label:entity.state,available:true,entity};
}
function displayName(entity, fallback='Not configured') {
  return entity?.attributes?.friendly_name || entity?.entity_id || fallback;
}
function validateConfig(config) {
  if (!config || typeof config!=='object' || Array.isArray(config) || !KINDS.includes(config.kind || 'status')) throw Error('Choose a supported card type.');
  if (config.style && config.style !== 'auto' && !STYLES[config.style]) throw Error('Choose a supported Style.');
  if (config.kind === 'goal' && (finite(config.goal) === null || finite(config.goal) <= 0)) throw Error('Goal target must be a positive number.');
  const validEntity=id=>typeof id==='string' && /^[a-z_]+\.[a-z0-9_]+$/.test(id);
  if (config.entity!==undefined && !validEntity(config.entity)) throw Error('Choose a valid entity.');
  if (config.entities!==undefined && (!Array.isArray(config.entities) || config.entities.some(id=>!validEntity(id)))) throw Error('Choose valid entities.');
  if (config.items!==undefined && (!Array.isArray(config.items) || config.items.some(item=>!item || typeof item!=='object' || Array.isArray(item) || (item.path!==undefined && typeof item.path!=='string') || ['label','icon'].some(key=>item[key]!==undefined && typeof item[key]!=='string')))) throw Error('Configure navigation items as labelled destination objects.');
  return {...config,kind:config.kind || 'status',style:config.style || 'auto'};
}
function safePath(path) {
  return typeof path === 'string' && /^\/(?!\/)[^\s\\]*$/.test(path) ? path : null;
}
function goalReading(entity, goal) {
  const value = finite(entity?.state), target = finite(goal);
  return value === null || target === null || target <= 0 ? null : {value,target,percent:Math.max(0,Math.min(100,value/target*100))};
}
function climateControl(hass, id) {
  const state = entityState(hass,id), a = state.entity?.attributes || {};
  const target=finite(a.temperature), min=finite(a.min_temp), max=finite(a.max_temp), step=finite(a.target_temp_step) ?? (hass?.config?.unit_system?.temperature === '°F' ? 1 : 0.5);
  const features = Number(a.supported_features || 0);
  return {...state,target,min,max,step,unit:a.temperature_unit || hass?.config?.unit_system?.temperature || '',
    canSet:state.available && id?.startsWith('climate.') && (features & 1)!==0 && target!==null && min!==null && max!==null && min<=max && step>0,
    modes:state.available && id?.startsWith('climate.') && Array.isArray(a.hvac_modes) ? a.hvac_modes.filter(v=>typeof v==='string') : []};
}
function nextTemperature(control, direction) {
  if (!control.canSet || ![-1,1].includes(direction)) return null;
  const value=Math.round((control.target + direction*control.step)*10000)/10000;
  return value < control.min || value > control.max ? null : value;
}
function explicitAction(hass, entityId, action) {
  if (!action || !entityState(hass,entityId).available) return null;
  const domain=entityId.split('.')[0];
  // Sensor state never implies a write. Only an explicit, domain-matched binding is accepted.
  const allowed={light:['turn_on','turn_off','toggle'],switch:['turn_on','turn_off','toggle'],input_boolean:['turn_on','turn_off','toggle'],button:['press'],input_button:['press'],script:['turn_on'],scene:['turn_on']};
  const [serviceDomain,service]=String(action.service || '').split('.');
  if (domain!==serviceDomain || !allowed[domain]?.includes(service) || !hass.services?.[domain]?.[service]) return null;
  return {domain,service,data:{entity_id:entityId}};
}
function historySamples(result, id) {
  const values = Array.isArray(result?.[id]) ? result[id] : [];
  return values.map(row=>({value:finite(row.s ?? row.state),time:finite(row.lu ?? row.last_updated)}))
    .filter(row=>row.value!==null && row.time!==null);
}

function layoutSlotKinds(cards) {
  const seen=new Set();
  return cards.map(card=>{const kind=card.kind || 'status';const slot=seen.has(kind)?'extra':kind;seen.add(kind);return slot;});
}

const esc=value=>String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icon=name=>`<ha-icon icon="${esc(name)}" aria-hidden="true"></ha-icon>`;
const art=`<svg class="art" viewBox="0 0 240 150" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="120" cy="75" rx="108" ry="37" transform="rotate(-28 120 75)"/><circle cx="120" cy="75" r="54"/><circle cx="120" cy="75" r="37"/><path d="M5 75h230M120 5v140M16 14l9 9m-9 0 9-9M210 117v18m-9-9h18"/></g></svg>`;
function words(state){return state.available ? `● ${state.label}` : `${state.label==='Loading...'?'◐':'○'} ${state.label}`;}
function stateText(hass,id){const state=entityState(hass,id);return state.available && typeof hass.formatEntityState==='function' ? hass.formatEntityState(state.entity) : state.label;}
function listIds(config){return config.entities || (config.entity ? [config.entity] : []);}
class RetroSpaceCard extends HTMLElement {
  constructor(){
    super();this.attachShadow({mode:'open'});const style=document.createElement('style');style.textContent=CARD_CSS;this.shadowRoot.append(style);
    this._body=document.createElement('div');this.shadowRoot.append(this._body);this._pending=false;this._message='';this._history=null;this._historyKey='';this._historyPending=false;this._historyGeneration=0;this._actionGeneration=0;
    this._schedule=()=>{if(this._frame || !this.isConnected)return;this._frame=requestAnimationFrame(()=>{this._frame=0;this._render();});};
  }
  static getConfigElement(){return document.createElement('retro-space-card-editor');}
  static getStubConfig(){return {kind:'heading',title:'Retro Space UI',subtitle:'Choose a style and add your home controls.',style:'auto'};}
  setConfig(config){this._config=validateConfig(config);this._actionGeneration++;this._message='';this._historyKey='';this._history=null;this._historyPending=false;this._historyGeneration++;this._schedule();}
  set hass(hass){this._hass=hass;this._schedule();}
  get hass(){return this._hass;}
  getCardSize(){return this._config?.kind==='climate'?6:3;}
  getGridOptions(){return {columns:this._config?.kind==='heading'?12:6,rows:'auto',min_columns:3};}
  connectedCallback(){
    this._observer=new MutationObserver(this._schedule);
    let node=this.parentNode;while(node){if(node.nodeType===1)this._observer.observe(node,{attributes:true,attributeFilter:['style','class']});node=node.parentNode || node.host;}
    window.addEventListener('location-changed',this._schedule);window.addEventListener('popstate',this._schedule);this._schedule();
  }
  disconnectedCallback(){this._observer?.disconnect();cancelAnimationFrame(this._frame);this._frame=0;this._historyGeneration++;this._historyKey='';this._historyPending=false;window.removeEventListener('location-changed',this._schedule);window.removeEventListener('popstate',this._schedule);}
  _style(){const selected=this._config.style;if(selected!=='auto')return selected;const inherited=getComputedStyle(this).getPropertyValue('--retro-space-style').trim().replace(/["']/g,'');return STYLES[inherited]?inherited:'neutral';}
  _empty(label='Not configured'){return `<p class="empty" role="status">○ ${esc(label)}</p><p class="sub">Edit this card to choose what to show.</p>`;}
  _render(){
    if(!this._config)return;const c=this._config,h=this._hass,kind=c.kind;
    const titles={heading:'Retro Space UI',navigation:'Navigation',shortcuts:'Shortcuts',weather:'Weather',presence:'People at home',climate:'Climate control',status:'Status readings',goal:'Goal',energy:'Energy'};
    let content='';
    if(kind==='heading') content=`<div class="hero"><div><p class="eyebrow">${esc(c.eyebrow || 'Retro Space UI')}</p><h1>${esc(c.title || titles[kind])}</h1><p class="subtitle">${esc(c.subtitle || '')}</p></div>${art}</div>`;
    else {
      if(kind==='navigation'||kind==='shortcuts')content=this._navigation(c);
      else if(!h)content='<p role="status"><span class="spinner" aria-hidden="true"></span> ◐ Loading...</p>';
      else if(kind==='weather')content=this._weather(c,h);
      else if(kind==='presence')content=this._presence(c,h);
      else if(kind==='climate')content=this._climate(c,h);
      else if(kind==='goal')content=this._goal(c,h);
      else content=this._status(c,h);
      content=`<section class="panel ${kind} ${kind==='presence'?'family':''} ${c.section==='appliances'?'appliances':kind==='status'?'chores':''}"><div class="panel-head"><h2>${esc(c.title || titles[kind])}</h2><span class="serial">${esc(c.serial || '')}</span></div>${content}</section>`;
    }
    const focused=this.shadowRoot.activeElement?.dataset?.focus;
    this._body.innerHTML=`<div class="rs-root" data-style="${this._style()}">${content}<p class="feedback" role="status" aria-live="polite">${this._pending?'<span class="spinner" aria-hidden="true"></span> ◐ Sending action...':esc(this._message)}</p></div>`;
    this._body.querySelectorAll('[data-nav]').forEach(a=>a.addEventListener('click',event=>{if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey)return;event.preventDefault();history.pushState(null,'',a.getAttribute('href'));window.dispatchEvent(new Event('location-changed'));this._schedule();}));
    this._body.querySelectorAll('[data-temp]').forEach(b=>b.addEventListener('click',()=>this._temperature(Number(b.dataset.temp))));
    this._body.querySelector('[data-mode]')?.addEventListener('change',event=>this._mode(event.target.value));
    this._body.querySelectorAll('[data-action]').forEach(b=>b.addEventListener('click',()=>this._action(b.dataset.action)));
    this._body.querySelector('[data-retry]')?.addEventListener('click',()=>this._retryHistory());
    if(focused){const target=[...this._body.querySelectorAll('[data-focus]')].find(el=>el.dataset.focus===focused);target?.focus({preventScroll:true});}
    if(kind==='energy')this._loadHistory();
  }
  _navigation(c){
    if(!c.items?.length)return this._empty('Not configured');
    return `<nav aria-label="${esc(c.title || 'Navigation')}" class="${c.kind==='shortcuts'?'shortcuts':'nav'}">${c.items.map((item,index)=>{
      const path=safePath(item.path);if(!path)return `<span class="sub">○ ${esc(item.label || 'Shortcut')}: configure a local destination.</span>`;
      const active=location.pathname===path;
      return `<a data-focus="nav-${index}" data-nav href="${esc(path)}" ${active?'class="active" aria-current="page"':''}>${item.icon?icon(item.icon):''}<span>${active?'● Current: ':''}${esc(item.label || 'Open view')}</span></a>`;
    }).join('')}</nav>`;
  }
  _weather(c,h){
    const state=entityState(h,c.entity);if(!state.available)return this._empty(state.label);
    if(!c.entity.startsWith('weather.'))return this._empty('Choose a weather entity');
    const a=state.entity.attributes,temperature=finite(a.temperature);
    return `<div class="weather-face"><div><div class="reading">${temperature===null?'Unknown':esc(temperature)}<span class="unit"> ${esc(a.temperature_unit || '')}</span></div><p class="sub">● ${esc(stateText(h,c.entity))}</p></div>${icon(a.icon || 'mdi:weather-partly-cloudy')}</div><p class="sub">${a.humidity!==undefined?`Humidity ${esc(a.humidity)}%`:''}${a.wind_speed!==undefined?` · Wind ${esc(a.wind_speed)} ${esc(a.wind_speed_unit || '')}`:''}</p>`;
  }
  _presence(c,h){
    const ids=listIds(c);if(!ids.length)return this._empty();
    return `<div class="people">${ids.map(id=>{const s=entityState(h,id),name=displayName(s.entity,id),initials=c.initials?.[id] || name.split(/\s+/).slice(0,2).map(w=>w[0]).join('');return `<div class="person"><div class="avatar" aria-hidden="true">${c.icons?.[id]?icon(c.icons[id]):esc(initials)}</div><span class="name">${esc(name)}</span><span class="state">${s.available?'●':'○'} ${esc(stateText(h,id))}</span></div>`;}).join('')}</div>`;
  }
  _climate(c,h){
    const s=climateControl(h,c.entity);if(!s.available)return this._empty(s.label);
    if(!c.entity.startsWith('climate.'))return this._empty('Choose a climate control');
    const a=s.entity.attributes,down=nextTemperature(s,-1),up=nextTemperature(s,1);
    const controls=s.canSet?`<div class="temp-actions"><button data-focus="decrease" data-temp="-1" aria-label="Decrease target temperature" ${this._pending||down===null?'disabled':''}>−</button><button data-focus="increase" data-temp="1" aria-label="Increase target temperature" ${this._pending||up===null?'disabled':''}>+</button></div>`:'<p class="sub">○ Single target adjustment not supported by this device.</p>';
    return `<p class="state">● ${esc(stateText(h,c.entity))}${a.hvac_action?` · ${esc(a.hvac_action)}`:''}</p><div class="gauge"><div class="gauge-core"><span class="value">${s.target===null?'Unknown':esc(s.target)}</span><span class="unit">Target ${esc(s.unit)}</span></div></div><p class="sub">Current: ${finite(a.current_temperature)===null?'Unknown':esc(a.current_temperature)} ${esc(s.unit)}</p>${controls}${s.modes.length?`<label class="mode-label">Mode<select data-focus="mode" data-mode ${this._pending?'disabled':''}>${s.modes.map(mode=>`<option value="${esc(mode)}" ${mode===s.entity.state?'selected':''}>${esc(mode)}</option>`).join('')}</select></label>`:''}`;
  }
  _goal(c,h){
    const s=entityState(h,c.entity);if(!s.available)return this._empty(s.label);const reading=goalReading(s.entity,c.goal);if(!reading)return this._empty('A numeric reading and positive goal are required');
    return `<p class="reading">${esc(reading.value)} <span class="unit">${esc(s.entity.attributes.unit_of_measurement || '')}</span></p><p class="sub">Goal ${esc(reading.target)} · ${esc(Math.round(reading.value/reading.target*100))}% of goal</p><div class="meter" role="meter" aria-label="Goal progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${reading.percent}" aria-valuetext="${esc(reading.value)} of ${esc(reading.target)}"><i style="width:${reading.percent}%"></i></div>`;
  }
  _status(c,h){
    const ids=listIds(c);if(!ids.length)return this._empty();
    let content=ids.map(id=>{const s=entityState(h,id),action=explicitAction(h,id,c.actions?.[id]);
      return `<div class="row">${icon(c.icons?.[id] || s.entity?.attributes?.icon || 'mdi:circle-outline')}<span class="name">${esc(c.labels?.[id] || displayName(s.entity,id))}</span><span class="state">${s.available?'●':'○'} ${esc(stateText(h,id))}</span>${action?`<button class="action" data-focus="${esc(id)}" data-action="${esc(id)}" ${this._pending?'disabled':''}>${esc(c.actions[id].label || 'Run action')}</button>`:c.actions?.[id]?'<span class="sub">○ Action not supported</span>':''}</div>`;}).join('');
    if(c.kind==='energy'){
      if(this._history===null) content+='<p class="sub" role="status"><span class="spinner" aria-hidden="true"></span> ◐ Loading history...</p>';
      else if(!this._history.length)content+=`<p class="sub">○ No history available${this._historyError?': history request failed.':''}</p>${this._historyError?'<button data-retry>Retry history</button>':''}`;
      else {const max=Math.max(...this._history.map(r=>Math.abs(r.value)),1),unit=h.states[ids[0]]?.attributes?.unit_of_measurement || '';content+=`<div class="bars" role="img" aria-label="${esc(displayName(h.states[ids[0]],ids[0]))} recorded readings for the last 24 hours in ${esc(unit)}">${this._history.map(row=>`<i style="height:${Math.abs(row.value)/max*100}%" title="${esc(new Date(row.time*1000).toLocaleString())}: ${esc(row.value)} ${esc(unit)}"></i>`).join('')}</div><p class="sub">Recorded readings · last 24 hours · ${esc(unit)}</p>`;}
    }
    return content;
  }
  _retryHistory(){if(this._historyPending)return;this._historyKey='';return this._loadHistory();}
  async _loadHistory(){
    if(!this.isConnected || !this._hass || this._historyPending)return;const id=listIds(this._config)[0];if(!id){this._history=[];return;}
    const key=id+':'+Math.floor(Date.now()/300000);if(this._historyKey===key)return;this._historyKey=key;const generation=++this._historyGeneration;this._historyPending=true;this._history=null;this._historyError=false;this._schedule();
    try {const result=await this._hass.callWS({type:'history/history_during_period',start_time:new Date(Date.now()-86400000).toISOString(),end_time:new Date().toISOString(),entity_ids:[id],minimal_response:true,no_attributes:true,significant_changes_only:false});if(generation!==this._historyGeneration)return;this._history=historySamples(result,id).slice(-48);}
    catch{if(generation!==this._historyGeneration)return;this._history=[];this._historyError=true;}
    this._historyPending=false;this._schedule();
  }
  async _send(domain,service,data,verify){
    if(this._pending)return;const generation=this._actionGeneration;this._pending=true;this._message='';this._schedule();
    try {
      await this._hass.callService(domain,service,data);
      if(generation!==this._actionGeneration)return;
      if(verify){let acknowledged=false;for(let i=0;i<20;i++){if(generation!==this._actionGeneration)return;if(verify(this._hass)){acknowledged=true;break;}await new Promise(resolve=>setTimeout(resolve,250));}if(generation!==this._actionGeneration)return;this._message=acknowledged?'● State updated.':'◐ Request accepted; device state has not confirmed the change.';}
      else this._message='● Home Assistant acknowledged the action.';
    }catch{if(generation===this._actionGeneration)this._message='○ Action failed. Check your permission and device state before retrying.';}
    finally{this._pending=false;this._schedule();}
  }
  _temperature(direction){const id=this._config.entity,s=climateControl(this._hass,id),value=nextTemperature(s,direction);if(value===null)return;return this._send('climate','set_temperature',{entity_id:id,temperature:value},h=>Math.abs((finite(h.states[id]?.attributes.temperature)??Infinity)-value)<0.0001);}
  _mode(mode){const id=this._config.entity,s=climateControl(this._hass,id);if(!s.modes.includes(mode))return;return this._send('climate','set_hvac_mode',{entity_id:id,hvac_mode:mode},h=>h.states[id]?.state===mode);}
  _action(id){const action=explicitAction(this._hass,id,this._config.actions?.[id]);if(action)return this._send(action.domain,action.service,action.data);}
}
if(!customElements.get('retro-space-card'))customElements.define('retro-space-card',RetroSpaceCard);
window.customCards=window.customCards || [];
if(!window.customCards.some(card=>card.type==='retro-space-card'))window.customCards.push({type:'retro-space-card',name:'Retro Space UI',description:'Picture-free retro-space home controls',preview:true});
console.info(`Retro Space UI ${CARD_VERSION}`);

class RetroSpaceLayout extends HTMLElement {
  constructor(){super();this.attachShadow({mode:'open'});this._style=document.createElement('style');this._style.textContent=`
:host{display:block;min-width:0}.layout{max-width:1440px;margin:auto;padding:24px 36px;box-sizing:border-box}.board{display:grid;grid-template-columns:1.08fr 1.12fr .9fr;gap:18px;align-items:start}.slot{min-width:0}.slot[data-kind=heading],.slot[data-kind=navigation],.slot[data-kind=shortcuts]{grid-column:1/-1}.slot[data-kind=weather]{grid-column:1;grid-row:3}.slot[data-kind=presence]{grid-column:2;grid-row:3}.slot[data-kind=climate]{grid-column:3;grid-row:3/span 2}.slot[data-kind=status]{grid-column:1/span 2;grid-row:4}.slot[data-kind=energy]{grid-column:1/-1;grid-row:5}.slot[data-kind=goal],.slot[data-kind=extra]{grid-column:auto;grid-row:auto}
.layout[data-style=atomic] .slot[data-kind=climate],.layout[data-style=deep] .slot[data-kind=climate],.layout[data-style=streamline] .slot[data-kind=climate]{grid-column:2}.layout[data-style=atomic] .slot[data-kind=presence],.layout[data-style=deep] .slot[data-kind=presence],.layout[data-style=streamline] .slot[data-kind=presence]{grid-column:3}.layout[data-style=atomic] .slot[data-kind=status],.layout[data-style=deep] .slot[data-kind=status],.layout[data-style=streamline] .slot[data-kind=status]{grid-column:1;grid-row:4}
.layout[data-style=transit] .board{grid-template-columns:160px 1fr 1fr}.layout[data-style=transit] .slot[data-kind=heading]{grid-column:2/-1;grid-row:1}.layout[data-style=transit] .slot[data-kind=navigation]{grid-column:1;grid-row:1/span 5}.layout[data-style=transit] .slot[data-kind=weather]{grid-column:2;grid-row:2}.layout[data-style=transit] .slot[data-kind=presence]{grid-column:3;grid-row:2}.layout[data-style=transit] .slot[data-kind=climate]{grid-column:2;grid-row:3}.layout[data-style=transit] .slot[data-kind=status]{grid-column:3;grid-row:3}.layout[data-style=transit] .slot[data-kind=energy]{grid-column:2/-1;grid-row:4}
.layout[data-style=disco] .slot[data-kind=presence]{grid-column:1;grid-row:4}.layout[data-style=disco] .slot[data-kind=status]{grid-column:2;grid-row:3}.layout[data-style=blueprint] .slot[data-kind=climate]{grid-column:1;grid-row:4}.layout[data-style=blueprint] .slot[data-kind=status]{grid-column:3;grid-row:3}.layout[data-style=blueprint] .slot[data-kind=energy]{grid-column:2/span 2;grid-row:4}.layout[data-style=terminal] .slot[data-kind=presence]{grid-column:1;grid-row:4}.layout[data-style=terminal] .slot[data-kind=status]{grid-column:2;grid-row:3/span 2}
.layout[data-style=console]{margin:12px auto;border:2px solid #9ba59e;border-radius:20px;background:linear-gradient(120deg,#2e3e4a,#202d37);box-shadow:inset 0 0 0 6px #202d37}.layout[data-style=streamline]{margin:20px auto;border:2px solid #153f43;border-radius:38px;background:#f2ebd9}.layout[data-style=terminal]{margin:18px auto;border:12px solid #3c4139;border-radius:35px;background:#141e17;box-shadow:inset 0 0 0 3px #85917a}.layout[data-style=blueprint]{border-inline:1px solid #a1c5e2;background-image:linear-gradient(#ffffff0a 1px,transparent 1px),linear-gradient(90deg,#ffffff0a 1px,transparent 1px);background-size:20px 20px}
@media(max-width:1050px) and (min-width:701px){.layout{padding:20px}.board,.layout[data-style=transit] .board{grid-template-columns:1fr 1fr}.layout .board .slot{grid-column:auto;grid-row:auto}.layout .board .slot[data-kind=heading],.layout .board .slot[data-kind=navigation],.layout .board .slot[data-kind=energy]{grid-column:1/-1}}
@media(max-width:700px){.layout,.layout[data-style=console],.layout[data-style=streamline],.layout[data-style=terminal]{padding:16px 12px;margin:0;border-radius:16px}.layout .board{display:flex;flex-direction:column;gap:16px}.slot{width:100%}.layout[data-style=terminal]{border-width:6px}}`;
    this.shadowRoot.append(this._style);this._root=document.createElement('div');this._root.className='layout';this._board=document.createElement('div');this._board.className='board';this._root.append(this._board);this.shadowRoot.append(this._root);
  }
  setConfig(config){if(!config || !Array.isArray(config.cards))throw Error('Add cards to the Retro Space layout.');config.cards.forEach(validateConfig);this._config=config;this._board.replaceChildren();const slots=layoutSlotKinds(config.cards);for(const [index,cardConfig] of config.cards.entries()){const slot=document.createElement('div');slot.className='slot';slot.dataset.kind=slots[index];const card=document.createElement('retro-space-card');card.setConfig({...cardConfig,style:cardConfig.style || config.style || 'auto'});if(this._hass)card.hass=this._hass;slot.append(card);this._board.append(slot);}this._applyStyle();}
  set hass(hass){this._hass=hass;for(const card of this._board.querySelectorAll('retro-space-card'))card.hass=hass;this._applyStyle();}
  _applyStyle(){const override=this._config?.style;const inherited=getComputedStyle(this).getPropertyValue('--retro-space-style').trim().replace(/["']/g,'');this._root.dataset.style=STYLES[override]?override:STYLES[inherited]?inherited:'neutral';}
  connectedCallback(){
    this._themeChanged=()=>this._applyStyle();this._observer=new MutationObserver(this._themeChanged);
    let node=this.parentNode;while(node){if(node.nodeType===1)this._observer.observe(node,{attributes:true,attributeFilter:['style','class']});node=node.parentNode || node.host;}
    window.addEventListener('location-changed',this._themeChanged);this._applyStyle();
  }
  disconnectedCallback(){this._observer?.disconnect();window.removeEventListener('location-changed',this._themeChanged);}
  getCardSize(){return 12;}
  static getConfigElement(){const editor=document.createElement('retro-space-layout-editor');return editor;}
}
if(!customElements.get('retro-space-layout'))customElements.define('retro-space-layout',RetroSpaceLayout);


const EDITOR_DOMAINS={weather:['weather'],climate:['climate'],presence:['person','device_tracker','binary_sensor'],goal:['sensor','number','input_number','counter'],energy:['sensor']};
const EDITOR_LABELS={kind:'Card type',style:'Style',title:'Title',subtitle:'Subtitle',eyebrow:'Eyebrow',serial:'Serial',entity:'Entity',entities:'Entities',goal:'Goal target',label:'Label',path:'Local destination path',icon:'Icon',initials:'Initials',service:'Explicit action',actionLabel:'Action button label'};
const editorText=name=>({name,selector:{text:{}}});
const editorStyleField=(inherit=false)=>({name:'style',selector:{select:{mode:'dropdown',options:[...(inherit?[{value:'inherit',label:'Use layout style'}]:[]),{value:'auto',label:'Follow dashboard theme'},...Object.entries(STYLES).map(([value,label])=>({value,label}))]}}});
function editorSchema(config={}) {
  const kind=config.kind || 'status';
  const schema=[{name:'kind',selector:{select:{mode:'dropdown',options:KINDS.map(value=>({value,label:value[0].toUpperCase()+value.slice(1)}))}}},editorStyleField(true),...['title',...(kind==='heading'?['subtitle','eyebrow']:['serial'])].map(editorText)];
  if(['weather','climate','goal','presence','status','energy'].includes(kind)){
    const multiple=['presence','status','energy'].includes(kind);
    const entity={...(EDITOR_DOMAINS[kind]?{domain:EDITOR_DOMAINS[kind]}:{}),...(multiple?{multiple:true}:{})};
    schema.push({name:multiple?'entities':'entity',label:({weather:'Weather',climate:'Climate control',presence:'People at home',status:'Status readings',goal:'Goal reading',energy:'Energy readings'})[kind],selector:{entity}});
  }
  if(kind==='goal')schema.push({name:'goal',selector:{number:{min:0.000001,step:'any',mode:'box'}}});
  return schema;
}
function editorIds(config) {
  return Array.isArray(config.entities)?config.entities.filter(id=>typeof id==='string'):typeof config.entity==='string'&&config.entity?[config.entity]:[];
}
function changeEditorKind(config,kind) {
  if(!KINDS.includes(kind))return {...config};
  if((config.kind || 'status')===kind)return {...config,kind};
  const next={...config,kind};
  const ids=editorIds(config).filter(id=>!EDITOR_DOMAINS[kind] || EDITOR_DOMAINS[kind].includes(id.split('.')[0]));
  delete next.entity;delete next.entities;
  if(['weather','climate','goal'].includes(kind)){if(ids.length)next.entity=ids[0];}
  else if(['presence','status','energy'].includes(kind))next.entities=ids;
  const selected=new Set(editorIds(next));
  for(const field of ['initials','icons','labels','actions']){
    const supported=field==='initials'?kind==='presence':field==='actions'?kind==='status':field==='icons'?['presence','status','energy'].includes(kind):['status','energy'].includes(kind);
    delete next[field];
    if(supported && config[field])next[field]=Object.fromEntries(Object.entries(config[field]).filter(([id])=>selected.has(id)));
  }
  if(!['navigation','shortcuts'].includes(kind))delete next.items;
  if(kind!=='goal')delete next.goal;
  return next;
}
function applyEditorValues(config,values,schema=editorSchema(config)) {
  const changedKind=values.kind && values.kind!==(config.kind || 'status');
  const next=changedKind?changeEditorKind(config,values.kind):{...config};
  for(const {name} of schema){
    if(!Object.prototype.hasOwnProperty.call(values,name))continue;
    // A kind change must not reapply bindings from the previous kind's form.
    if(changedKind && ['entity','entities','goal'].includes(name))continue;
    // Inherit is an editor-only choice; auto explicitly follows the dashboard theme.
    if(name==='style' && values.style==='inherit'){delete next.style;continue;}
    if(values[name]===undefined)delete next[name];
    else next[name]=Array.isArray(values[name])?[...values[name]]:values[name];
  }
  return next;
}
function editorActionOptions(hass,id,configured) {
  const options=[{value:'',label:'No action (read only)'}];
  const domain=id.split('.')[0];
  // Ask the model's allowlist, without hiding choices when an entity is offline.
  const capabilities={states:{[id]:{state:'on'}},services:hass?.services};
  for(const service of Object.keys(hass?.services?.[domain] || {})){
    const value=domain+'.'+service;
    if(explicitAction(capabilities,id,{service:value}))options.push({value,label:value});
  }
  if(configured?.service && !options.some(option=>option.value===configured.service))options.push({value:configured.service,label:configured.service+' (unavailable or unsupported; retained)'});
  return options;
}
function updateEditorMap(config,field,id,value) {
  const map={...config[field]};
  if(value===undefined || value==='')delete map[id];else map[id]=value;
  return {...config,[field]:map};
}
function editEditorRows(rows,operation,index,direction) {
  const next=[...rows];
  if(operation==='add')next.push({label:'',path:'',icon:''});
  if(operation==='remove' && index>=0 && index<next.length)next.splice(index,1);
  if(operation==='move' && index>=0 && index<next.length && index+direction>=0 && index+direction<next.length)[next[index],next[index+direction]]=[next[index+direction],next[index]];
  return next;
}
function updateLayoutCard(config,index,card) {
  const cards=[...(config.cards || [])];cards[index]=card;return {...config,cards};
}
function editorIssues(config,hass) {
  const issues=[];const kind=config.kind || 'status';
  if(!KINDS.includes(kind))issues.push('Choose a supported card type.');
  if(config.style && config.style!=='auto' && !STYLES[config.style])issues.push('Choose a supported Style.');
  if(kind==='goal' && (finite(config.goal)===null || finite(config.goal)<=0))issues.push('Goal target must be a positive number.');
  if(['navigation','shortcuts'].includes(kind)){
    if(config.items && !Array.isArray(config.items))issues.push('Navigation items must be a list. Remove or replace the invalid list to continue.');
    else for(const [index,item] of (config.items || []).entries())if(!safePath(item?.path))issues.push('Destination '+(index+1)+': enter a local path starting with one slash, without spaces or backslashes.');
  }
  if(hass)for(const id of editorIds(config)){
    const state=hass.states?.[id];
    if(!state)issues.push(id+': entity not found; selection retained.');
    else if(['unavailable','unknown'].includes(state.state))issues.push(id+': '+state.state+'; selection retained.');
    if(EDITOR_DOMAINS[kind] && !EDITOR_DOMAINS[kind].includes(id.split('.')[0]))issues.push(id+': this entity domain is not supported by this card type.');
    if(kind==='goal' && state && !['unavailable','unknown'].includes(state.state) && finite(state.state)===null)issues.push(id+': the selected entity does not currently have a numeric reading.');
    const action=config.actions?.[id];
    if(action?.service && !editorActionOptions(hass,id).some(option=>option.value===action.service))issues.push(id+': configured action '+action.service+' is unavailable or unsupported; retained until you change it.');
    else if(action && !action.service)issues.push(id+': configured action has no service; retained until you change it.');
  }
  return issues;
}
function editorConfigEvent(config,EventClass=globalThis.CustomEvent) {
  return new EventClass('config-changed',{detail:{config},bubbles:true,composed:true});
}

let editorFormPromise;
function ensureEditorForm() {
  if(customElements.get('ha-form'))return Promise.resolve();
  if(editorFormPromise)return editorFormPromise;
  editorFormPromise=new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('Home Assistant did not load its native form. Reopen the editor or retry.')),8000);
    const load=async()=>{
      if(typeof window.loadCardHelpers!=='function')throw Error('Home Assistant card helpers are not ready. Wait for the dashboard to load, then retry.');
      const helpers=await window.loadCardHelpers();
      await helpers.createCardElement({type:'button'});
      await customElements.whenDefined('hui-button-card');
      const Button=customElements.get('hui-button-card');
      if(typeof Button.getConfigElement!=='function')throw Error('This Home Assistant version cannot load the native button editor.');
      await Button.getConfigElement();
      await customElements.whenDefined('ha-form');
    };
    load().then(()=>{clearTimeout(timer);resolve();},error=>{clearTimeout(timer);reject(error);});
  }).catch(error=>{editorFormPromise=undefined;throw error;});
  return editorFormPromise;
}

const EDITOR_CSS=`
:host{display:block;min-width:0;max-height:80vh;overflow-y:auto;overscroll-behavior:contain;padding:3px;color:var(--primary-text-color);font-family:var(--paper-font-body1_-_font-family,inherit)}
*{box-sizing:border-box}.content{display:grid;gap:16px;min-width:0;max-width:100%;overflow-wrap:anywhere}
ha-form{display:block;min-width:0;max-width:100%}fieldset,details{min-width:0;margin:0;border:1px solid var(--divider-color,#888);border-radius:8px;padding:12px}
legend{padding:0 6px;overflow-wrap:anywhere}summary{min-height:44px;cursor:pointer;padding:10px 0;font-weight:600}
.actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}button{min-height:44px;min-width:44px;padding:8px 14px;border:1px solid var(--divider-color,#888);border-radius:6px;color:var(--primary-text-color);background:var(--card-background-color,transparent);font:inherit;cursor:pointer;white-space:normal}
button:disabled{opacity:.5;cursor:default}button:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:3px}
p{margin:4px 0;white-space:pre-line;overflow-wrap:anywhere}.message:empty{display:none}.message{margin:8px 0}.error{color:var(--error-color,#b71c1c)}.nested{display:grid;gap:12px;padding-top:12px;min-width:0}
@media(max-width:400px){fieldset,details{padding:8px}.actions button{flex:1 1 88px}.content{gap:12px}}
`;
const EditorHTMLElement=globalThis.HTMLElement || class {};
class RetroSpaceEditorBase extends EditorHTMLElement {
  constructor(){
    super();this.attachShadow({mode:'open'});
    const style=document.createElement('style');style.textContent=EDITOR_CSS;
    this._message=document.createElement('p');this._message.className='message';this._message.setAttribute('role','status');this._message.setAttribute('aria-live','polite');
    this._content=document.createElement('div');this._content.className='content';
    this.shadowRoot.append(style,this._message,this._content);
    this._ready=Boolean(customElements.get('ha-form'));this._loading=false;
  }
  connectedCallback(){this._load();this._render();}
  async _load(){
    if(this._ready || this._loading)return;
    this._loading=true;this._loadError='';this._render();
    try{await ensureEditorForm();this._ready=true;}catch(error){this._loadError=error.message || 'Native form failed to load. Retry the editor.';}
    finally{this._loading=false;this._render();}
  }
  setConfig(config){
    const next={...config};
    if(JSON.stringify(this._config)===JSON.stringify(next))return;
    this._localError='';this._config=next;this._render();
  }
  set hass(hass){
    const signature=JSON.stringify(Object.entries(hass?.services || {}).map(([domain,services])=>[domain,Object.keys(services)]));
    const changed=this._serviceSignature!==signature;this._serviceSignature=signature;this._hass=hass;
    if(this._ready && this._config && !this._loadError)this._message.textContent=hass?'':'Loading Home Assistant entities and services...';
    if(changed)this._render();
    else{
      for(const form of this._content.querySelectorAll('ha-form'))form.hass=hass;
      for(const child of this._content.querySelectorAll('retro-space-card-editor'))child.hass=hass;
      this._updateIssues();
    }
  }
  get hass(){return this._hass;}
  _start(){
    this._content.replaceChildren();this._issues=null;
    this._message.classList.toggle('error',Boolean(this._loadError));
    this._message.textContent=this._loadError || (!this._ready?'◐ Loading Home Assistant native editor...':!this._config?'No configuration supplied.':!this._hass?'Loading Home Assistant entities and services...':'');
    if(this._loadError)this._button(this._content,'Retry native editor',()=>this._load());
    return Boolean(this._ready && this._config);
  }
  _paragraph(parent,text){const p=document.createElement('p');p.textContent=text;parent.append(p);return p;}
  _button(parent,label,callback,disabled=false){
    const button=document.createElement('button');button.type='button';button.textContent=label;button.disabled=disabled;
    button.addEventListener('click',event=>{
      event.stopPropagation();callback();
      if(!button.isConnected){
        const buttons=[...this._content.querySelectorAll('button')];
        (buttons.find(candidate=>candidate.textContent===label && !candidate.disabled) || buttons.at(-1))?.focus();
      }
    });parent.append(button);return button;
  }
  _actions(parent){const div=document.createElement('div');div.className='actions';parent.append(div);return div;}
  _group(parent,label){const fieldset=document.createElement('fieldset');const legend=document.createElement('legend');legend.textContent=label;fieldset.append(legend);parent.append(fieldset);return fieldset;}
  _form(parent,data,schema,changed){
    const form=document.createElement('ha-form');form.hass=this._hass;form.data={...data};form.schema=schema;
    form.computeLabel=field=>field.label || EDITOR_LABELS[field.name] || field.name;
    form.addEventListener('value-changed',event=>{
      event.stopPropagation();if(!event.detail?.value)return;
      try{
        this._localError='';
        // ha-form is controlled: feed back edits before the next field change.
        form.data={...form.data,...event.detail.value};changed(event.detail.value);
      }catch(error){this._localError=error.message || 'This change could not be saved.';this._updateIssues();}
    });parent.append(form);return form;
  }
  _commit(config,redraw=false){
    this._config=config;if(redraw)this._render();else this._updateIssues();
    this.dispatchEvent(editorConfigEvent(config));
  }
  _finish(){this._issues=this._paragraph(this._content,'');this._issues.setAttribute('role','status');this._issues.setAttribute('aria-live','polite');this._updateIssues();}
  _updateIssues(){if(this._issues)this._issues.textContent=this._localError || '';}
}

class RetroSpaceCardEditor extends RetroSpaceEditorBase {
  _render(){
    if(!this._start())return;
    const config=this._config,kind=config.kind || 'status',schema=editorSchema(config);
    this._form(this._content,{...config,kind,style:config.style ?? 'inherit',...(['presence','status','energy'].includes(kind)?{entities:editorIds(config)}:{})},schema,values=>{
      const before=this._config;
      const next=applyEditorValues(before,values,schema);
      const redraw=before.kind!==next.kind || before.entity!==next.entity || JSON.stringify(before.entities)!==JSON.stringify(next.entities);
      this._commit(next,redraw);
    });
    if(['navigation','shortcuts'].includes(kind))this._navigation();
    else if(['presence','status','energy'].includes(kind))this._entityRows(kind);
    else if(['weather','climate','goal'].includes(kind) && !config.entity)this._paragraph(this._content,'Not configured. Choose an entity above.');
    if(kind==='goal')this._paragraph(this._content,'Choose a numeric sensor, number, input number or counter and enter a positive goal target.');
    this._finish();
  }
  _navigation(){
    const items=this._config.items;
    if(items && !Array.isArray(items)){
      this._paragraph(this._content,'Navigation items are not a list. They have been retained. Replace the invalid list to start editing.');
      this._button(this._content,'Replace invalid navigation list',()=>this._commit({...this._config,items:[]},true));return;
    }
    if(!items?.length)this._paragraph(this._content,'No destinations configured. Add a destination to create a working navigation link.');
    (items || []).forEach((item,index)=>{
      const group=this._group(this._content,'Destination '+(index+1));
      this._form(group,item || {},[editorText('label'),editorText('path'),{name:'icon',selector:{icon:{}}}],values=>{
        const rows=[...this._config.items];rows[index]=applyEditorValues(rows[index] || {},values,[{name:'label'},{name:'path'},{name:'icon'}]);
        this._commit({...this._config,items:rows});
      });
      const actions=this._actions(group);
      this._button(actions,'Move destination '+(index+1)+' up',()=>this._commit({...this._config,items:editEditorRows(this._config.items,'move',index,-1)},true),index===0);
      this._button(actions,'Move destination '+(index+1)+' down',()=>this._commit({...this._config,items:editEditorRows(this._config.items,'move',index,1)},true),index===items.length-1);
      this._button(actions,'Remove destination '+(index+1),()=>this._commit({...this._config,items:editEditorRows(this._config.items,'remove',index)},true));
    });
    this._button(this._content,'Add destination',()=>this._commit({...this._config,items:editEditorRows(this._config.items || [],'add')},true));
  }
  _entityRows(kind){
    const ids=editorIds(this._config);
    if(!ids.length)this._paragraph(this._content,'Not configured. Choose entities above to customise their display'+(kind==='status'?' and optional explicit actions.':'.'));
    for(const id of ids){
      const group=this._group(this._content,id);
      const schema=[...(kind==='presence'?[editorText('initials')]:[editorText('label')]),{name:'icon',selector:{icon:{}}}];
      const data={initials:this._config.initials?.[id] || '',label:this._config.labels?.[id] || '',icon:this._config.icons?.[id] || ''};
      this._form(group,data,schema,values=>{
        let next=this._config;
        for(const {name} of schema)if(Object.prototype.hasOwnProperty.call(values,name))next=updateEditorMap(next,{initials:'initials',label:'labels',icon:'icons'}[name],id,values[name]);
        this._commit(next);
      });
      if(kind==='status')this._actionForm(group,id);
    }
    if(kind==='status')this._paragraph(this._content,'Rows are read only unless you explicitly select a supported action. Services are limited to those registered by Home Assistant for the selected entity domain.');
  }
  _actionForm(group,id){
    const configured=this._config.actions?.[id];
    const options=editorActionOptions(this._hass,id,configured);
    this._form(group,{service:configured?.service || '',actionLabel:configured?.label || ''},[{name:'service',selector:{select:{mode:'dropdown',options}}},editorText('actionLabel')],values=>{
      const previous=this._config.actions?.[id];
      const selected=Object.prototype.hasOwnProperty.call(values,'service')?values.service:previous?.service || '';
      let next=this._config;
      if(!selected){
        // Clearing is an explicit choice; unrelated label edits must not discard a retained binding.
        if(previous?.service)next=updateEditorMap(next,'actions',id,undefined);
      }else{
        const action={...previous,service:selected};
        if(Object.prototype.hasOwnProperty.call(values,'actionLabel'))action.label=values.actionLabel || '';
        next=updateEditorMap(next,'actions',id,action);
      }
      this._commit(next,previous?.service!==selected);
    });
  }
  _updateIssues(){
    if(!this._issues)return;
    this._issues.textContent=[this._localError,...editorIssues(this._config,this._hass)].filter(Boolean).join('\n');
  }
}

class RetroSpaceLayoutEditor extends RetroSpaceEditorBase {
  _render(){
    if(!this._start())return;
    this._form(this._content,{style:this._config.style || 'auto'},[editorStyleField()],values=>this._commit(applyEditorValues(this._config,values,[editorStyleField()])));
    if(this._config.cards!==undefined && !Array.isArray(this._config.cards)){
      this._paragraph(this._content,'The cards configuration is not a list and has been retained. Replace the invalid list to edit cards.');
      this._button(this._content,'Replace invalid card list',()=>this._commit({...this._config,cards:[]},true));this._finish();return;
    }
    const cards=this._config.cards || [];
    if(!cards.length)this._paragraph(this._content,'No cards configured. Add a card, choose its type, then select entities.');
    cards.forEach((config,index)=>{
      const details=document.createElement('details');details.open=this._openRows?.has(index) || false;
      const summary=document.createElement('summary');summary.textContent='Card '+(index+1)+': '+(config?.title || config?.kind || 'Status');details.append(summary);
      details.addEventListener('toggle',()=>{this._openRows ||= new Set();if(details.open)this._openRows.add(index);else this._openRows.delete(index);});
      const nested=document.createElement('div');nested.className='nested';details.append(nested);
      if(config && typeof config==='object' && !Array.isArray(config)){
        const child=document.createElement('retro-space-card-editor');child.setConfig(config);child.hass=this._hass;
        child.addEventListener('config-changed',event=>{
          event.stopPropagation();if(!event.detail?.config)return;
          const next=event.detail.config;
          summary.textContent='Card '+(index+1)+': '+(next.title || next.kind || 'Status');
          this._commit(updateLayoutCard(this._config,index,next));
        });nested.append(child);
      }else this._paragraph(nested,'This card entry is not a configuration object. It has been retained; remove it and add a new card to replace it.');
      const actions=this._actions(nested);
      this._button(actions,'Move card '+(index+1)+' up',()=>this._move(index,-1),index===0);
      this._button(actions,'Move card '+(index+1)+' down',()=>this._move(index,1),index===cards.length-1);
      this._button(actions,'Remove card '+(index+1),()=>{const next=[...this._config.cards];next.splice(index,1);this._openRows=new Set();this._commit({...this._config,cards:next},true);});
      this._content.append(details);
    });
    this._button(this._content,'Add card',()=>{
      const cards=[...(this._config.cards || []),{type:'custom:retro-space-card',kind:'heading'}];
      this._openRows=new Set([cards.length-1]);this._commit({...this._config,cards},true);
    });this._finish();
  }
  _move(index,direction){
    const cards=[...this._config.cards];[cards[index],cards[index+direction]]=[cards[index+direction],cards[index]];
    this._openRows=new Set([index+direction]);this._commit({...this._config,cards},true);
  }
}
if(globalThis.customElements){
  if(!customElements.get('retro-space-card-editor'))customElements.define('retro-space-card-editor',RetroSpaceCardEditor);
  if(!customElements.get('retro-space-layout-editor'))customElements.define('retro-space-layout-editor',RetroSpaceLayoutEditor);
}
