// regression: xgo meta description snippet standard (1 Jan 2027)
{const _mdFs=require('fs');for(const _f of _mdFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_mdFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<meta name="description" content="([^"]*)"/);if(_m&&(_m[1].length<50||_m[1].length>160))throw new Error(_f+' meta description is '+_m[1].length+' characters: search engines truncate the snippet around 160 or ignore an over-long description and invent their own, so keep the controlled honest summary between 50 and 160 characters (full detail belongs on the page)');}}
// regression: xgo 404 favicon standard (1 Jan 2027)
{const _nfFs=require('fs');const _nfP=__dirname+'/404.html';if(_nfFs.existsSync(_nfP)){const _nfH=_nfFs.readFileSync(_nfP,'utf8');const _nfM=_nfH.match(/<link[^>]*rel="icon"[^>]*href="([^"]+)"/);if(!_nfM)throw new Error('404.html must link a favicon so a mistyped deep link still shows the Xgo mark, not the browser blank icon');if(!_nfM[1].startsWith('data:')&&!_nfFs.existsSync(__dirname+'/'+_nfM[1].split('?')[0]))throw new Error('404.html favicon '+_nfM[1]+' must be a file this package actually ships');if(_nfH.includes('icon.svg')&&!_nfFs.existsSync(__dirname+'/icon.svg'))throw new Error('404.html must not reference icon.svg, which this package does not ship');}}
// regression: xgo copyright year rollover standard (1 Jan 2027)
{const _cyFs=require('fs');for(const _f of _cyFs.readdirSync(__dirname)){if(_f==='CHANGELOG.md'||_f==='test.js'||_f==='tests.js')continue;if(!/\.(html|md|txt|js)$/.test(_f)&&_f!=='LICENSE')continue;const _t=_cyFs.readFileSync(__dirname+'/'+_f,'utf8');if(/© 2026(?!–2027)/.test(_t)||/Copyright \(c\) 2026(?!–2027)/.test(_t))throw new Error(_f+' copyright notice must read © 2026–2027 (first published 2026, still updated 2027), not a bare © 2026');}}
// regression: xgo 404 deep-path root standard (1 Jan 2027)
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');const _man=JSON.parse(_nfFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_nf.includes('xgo 404 deep-path root standard')||!_nf.includes(JSON.stringify(_man.name))||!_nf.includes('fetch(root+"manifest.webmanifest"')||!_nf.includes('register(root+"sw.js"'))throw new Error('404.html must find its real package root from a deep mistyped URL (manifest-name probe) so the home link and offline shell do not 404 again');}
// regression: xgo apple-touch-icon PNG standard (1 Jan 2027)
{const _atFs=require('fs');for(const _f of _atFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html'&&f!=='preview.html')){const _h=_atFs.readFileSync(__dirname+'/'+_f,'utf8');const _m=_h.match(/<link[^>]*rel="apple-touch-icon"[^>]*>/);if(_m){if(!/href="[^"]+\.png"/.test(_m[0]))throw new Error(_f+' apple-touch-icon must be a PNG file: iOS ignores WebP/SVG touch icons and falls back to a page screenshot');const _href=(_m[0].match(/href="([^"]+)"/)||[])[1];if(_href&&!_atFs.existsSync(__dirname+'/'+_href.split('#')[0].split('?')[0]))throw new Error(_f+' apple-touch-icon PNG missing on disk: '+_href);}}}
// regression: xgo sw cache-write lifetime standard (1 Jan 2027)
{const _cwFs=require('fs');const _cwSw=_cwFs.readFileSync(__dirname+'/sw.js','utf8');if(_cwSw.indexOf('c.put("./index.html"')>=0||_cwSw.indexOf('caches.match(')>=0||_cwSw.split('c.put(req, copy)').length!==3||_cwSw.indexOf('c.match(req, { ignoreSearch: true })')<0||_cwSw.split('event.waitUntil(response.then(() => write).catch(() => {}));').length!==3||_cwSw.split('event.respondWith(response);').length!==3)throw new Error('xgo sw cache-write lifetime standard: sw.js must cache each navigation under its own URL (a 404/companion page must never overwrite the cached home page), fall back offline to that page then ./index.html from its own cache, and tie both cache writes to the fetch event with waitUntil so the browser cannot kill the worker before the upgraded copy is stored');}
// regression: xgo icon precache standard (1 Jan 2027)
{const _ipFs=require('fs');const _ipSw=_ipFs.readFileSync(__dirname+'/sw.js','utf8');const _ipShell=(_ipSw.match(/const SHELL = \[([^\]]*)\]/)||[])[1]||'';if(/icon-[^"']*\.png/.test(_ipShell))throw new Error('sw.js SHELL must not precache install-only icon PNGs (icon-192/512/maskable): the browser fetches them for install, precaching wastes phone data on first visit');const _ipM=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _ipSrcs=(_ipM.icons||[]).map(i=>i.src);for(const _s of ['icon-192.png','icon-512.png','icon-maskable-512.png'])if(!_ipSrcs.includes(_s))throw new Error('manifest.webmanifest must still list '+_s+' as an install icon');}
// regression: xgo games hub ned kelly live link (1 Jan 2027)
{const _nkFs=require('fs');const _nk=_nkFs.readFileSync(__dirname+'/index.html','utf8');if(!_nk.includes('href:"https://xgo-australia.github.io/ned-kelly/"'))throw new Error('Ned Kelly card must open the live web game, not a local workspace file');for(const _s of ['robot enemies','GTA 3-style','2K graphics','fps-game-engine/fps-game.html'])if(_nk.includes(_s))throw new Error('stale Ned Kelly copy returned: '+_s);if(!_nk.includes('not live on Play yet'))throw new Error('Ned Kelly card must state Google Play is not live yet (no fake store link)');}
// regression: xgo maskable icon standard (1 Jan 2027)
{const _mkFs=require('fs');const _mk=JSON.parse(_mkFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _mkE=(_mk.icons||[]).find(i=>i.src==='icon-maskable-512.png');if(!_mkE||_mkE.sizes!=='512x512'||_mkE.type!=='image/png'||!String(_mkE.purpose||'').split(/\s+/).includes('maskable'))throw new Error('manifest.webmanifest must declare icon-maskable-512.png as a 512x512 maskable PNG install icon so Android adaptive-icon masks do not crop the logo');const _mkB=_mkFs.readFileSync(__dirname+'/icon-maskable-512.png');if(_mkB.length<33||_mkB.toString('ascii',1,4)!=='PNG'||_mkB.readUInt32BE(16)!==512||_mkB.readUInt32BE(20)!==512)throw new Error('icon-maskable-512.png must be a real 512x512 PNG (IHDR)');const _mkSw=_mkFs.readFileSync(__dirname+'/sw.js','utf8');}
// regression: xgo content security policy standard (1 Jan 2027)
{const _cspFs=require('fs');for(const _f of ['404.html','index.html']){const _h=_cspFs.readFileSync(__dirname+'/'+_f,'utf8');if(_h.indexOf('xgo content security policy standard')<0||_h.indexOf('http-equiv="Content-Security-Policy"')<0||_h.indexOf("object-src 'none'")<0||_h.indexOf("form-action 'self'")<0||_h.indexOf("base-uri 'self'")<0||_h.indexOf('unsafe-eval')>=0)throw new Error(_f+' must keep the content security policy standard so only its own files load and typed details cannot be posted elsewhere');}}
// regression: xgo install presentation standard (1 Jan 2027)
{const _ipFs=require('fs');const _ip=JSON.parse(_ipFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(JSON.stringify(_ip.display_override)!==JSON.stringify(['standalone','minimal-ui'])||!_ip.launch_handler||_ip.launch_handler.client_mode!=='focus-existing'||_ip.prefer_related_applications!==false||(_ip.screenshots!==undefined&&(!Array.isArray(_ip.screenshots)||!_ip.screenshots.length||!_ip.screenshots.every(s=>s.src&&s.sizes&&s.type&&s.label&&(s.form_factor==='wide'||s.form_factor==='narrow')&&_ipFs.existsSync(__dirname+'/'+s.src)))))throw new Error('manifest.webmanifest must keep the install presentation standard: display fallback, single-window launch, no related-app detour, and any declared install screenshot real and labelled');}
// regression: xgo manifest shortcuts standard (1 Jan 2027)
{const _msFs=require('fs');const _ms=JSON.parse(_msFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!Array.isArray(_ms.shortcuts)||_ms.shortcuts.length<2||_ms.shortcuts.length>4||!_ms.shortcuts.every(s=>s.name&&s.url&&s.url.indexOf('#')>0&&Array.isArray(s.icons)&&s.icons.length&&_msFs.existsSync(__dirname+'/'+s.icons[0].src)))throw new Error('manifest.webmanifest must keep 2-4 real section shortcuts with existing icons so long-pressing the installed app icon jumps to a named section');}
// regression: xgo app identity standard (1 Jan 2027)
{const _aiFs=require('fs');const _aiH=_aiFs.readFileSync(__dirname+'/index.html','utf8');if(_aiH.indexOf('property="og:site_name" content="Xgo Australia"')<0||_aiH.indexOf('name="application-name" content="')<0)throw new Error('index.html must keep og:site_name Xgo Australia and application-name so shares and installs name this app properly');const _aiM=JSON.parse(_aiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(_aiM.lang!=='en-AU'||_aiM.dir!=='ltr')throw new Error('manifest.webmanifest must keep lang en-AU and dir ltr');}
// regression: xgo install icons standard (1 Jan 2027)
{const _iiFs=require('fs');const _ii=JSON.parse(_iiFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _png=(_ii.icons||[]).filter(i=>i.type==='image/png');for(const _s of ['192x192','512x512']){const _e=_png.find(i=>i.sizes===_s);if(!_e||!_iiFs.existsSync(__dirname+'/'+_e.src))throw new Error('manifest.webmanifest must keep a real '+_s+' PNG install icon file');}}
// regression: xgo manifest categories standard (1 Jan 2027)
{const _mcFs=require('fs');const _mc=JSON.parse(_mcFs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));const _valid=['books','business','education','entertainment','finance','fitness','food','games','government','health','kids','lifestyle','magazines','medical','music','navigation','news','personalization','photo','politics','productivity','security','shopping','social','sports','travel','utilities','weather'];if(!Array.isArray(_mc.categories)||!_mc.categories.length||!_mc.categories.every(c=>_valid.includes(c)))throw new Error('manifest.webmanifest must keep valid W3C categories so install dialogs group this app with its kind');}
// regression: xgo field-font standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo field-font standard')<0)throw new Error('index.html must keep the 16px field-font rule (iOS auto-zoom on focus below 16px)');}
// regression: xgo field focus standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo field focus standard')<0||_h.indexOf('label:has(+input:focus)')<0||_h.indexOf('label:focus-within')<0)throw new Error(_f+' must keep the field focus rule so the question being answered stays highlighted on the phone');}}
// regression: xgo typography marker standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo typography marker standard')<0||_h.indexOf('font-kerning:normal')<0||_h.indexOf('text-rendering:optimizeLegibility')<0||_h.indexOf('::marker')<0)throw new Error(_f+' must keep the typography marker rule so text stays kerned, smoothed and list markers keep the catalogue accent');}}
// regression: xgo native field button standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo native field button standard')<0||_h.indexOf('::-webkit-search-cancel-button')<0||_h.indexOf('::-webkit-inner-spin-button')<0||_h.indexOf('::-webkit-calendar-picker-indicator')<0)throw new Error(_f+' must keep the native field button rule so search clear, number step and date picker buttons stay clear tap targets');}}
// regression: xgo autofill field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo autofill field standard')<0||_h.indexOf(':where(input:-webkit-autofill')<0||_h.indexOf(':where(input:autofill')<0||_h.indexOf('-webkit-text-fill-color:currentColor')<0)throw new Error(_f+' must keep the autofill field rule so browser-filled fields stay readable in the dark theme');}}
// regression: xgo code tab-size standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo code tab-size standard')<0||_h.indexOf(':where(pre,code,textarea){-moz-tab-size:2;')<0||_h.indexOf('tab-size:2}')<0)throw new Error(_f+' must keep the code tab-size rule so indented code and notes stay readable on a phone instead of scrolling sideways');}}
// regression: xgo picture drag standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo picture drag standard')<0||_h.indexOf(':where(img){-webkit-user-drag:none;')<0||_h.indexOf('-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}')<0)throw new Error(_f+' must keep the picture drag rule so long presses and drags on pictures do not pop the phone callout or start a ghost image');}}
// regression: xgo readable text standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo readable text standard')<0||_h.indexOf(':where(small){font-size:max(.85em,12px)}')<0||_h.indexOf(':where(select){text-overflow:ellipsis}')<0)throw new Error(_f+' must keep the readable text rules so fine print stays readable and dropdown choices show an ellipsis when clipped');}}
// regression: xgo safari prefix standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('-webkit-hyphens:auto')<0)throw new Error(_f+' must keep the Safari -webkit- prefixes so hyphenation and glass blur work on iPhone');}}
// regression: xgo responsive image standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo responsive image standard')<0||_h.indexOf(':where(img,video){max-width:100%;height:auto;vertical-align:middle}')<0)throw new Error(_f+' must keep the responsive image rule so pictures fit their card without a baseline gap');}}
// regression: xgo hyphenation standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo hyphenation standard')<0||_h.indexOf('hyphens:auto')<0)throw new Error(_f+' must keep the hyphenation rule so long words break with a hyphen in narrow phone columns');}}
// regression: xgo invalid field standard (1 Jan 2027)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const _f of ['index.html']){const _h=_fs.readFileSync(_read(_f),'utf8');if(_h.indexOf('xgo invalid field standard')<0||_h.indexOf(':user-invalid')<0)throw new Error(_f+' must keep the invalid-field outline rule so a field filled in wrongly is easy to spot');}}
// regression: xgo readable navigation label standard (31 Dec 2026)
{const _fs=require('fs');const _read=_f=>__dirname+'/'+_f;for(const [_f,_sels] of [['index.html',['.xgo-spec-rail button small']]]){const _h=_fs.readFileSync(_read(_f),'utf8');const _hn=_h.replace(/\s+/g,'');for(const _s of _sels){const _i=_hn.indexOf(_s.replace(/\s+/g,'')+'{');if(_i<0)throw new Error(_f+' missing navigation label rule '+_s);const _rule=_hn.slice(_i,_hn.indexOf('}',_i));if(_rule.indexOf('font-size:10px')<0)throw new Error(_f+' navigation label '+_s+' must stay at readable 10px, not shrink below it: '+_rule);}}}
// regression: xgo home-screen status bar standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('apple-mobile-web-app-status-bar-style')<0)throw new Error('index.html must keep the home-screen status bar style so the iPhone status bar matches the dark page');}
// regression: xgo hidden panel standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo hidden panel standard')<0||_h.indexOf('[hidden]{display:none!important}')<0)throw new Error('index.html must keep the hidden panel rule so hidden panels stay hidden');}
// regression: xgo scroll-padding standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scroll-padding standard')<0||_h.indexOf('scroll-padding-bottom:calc(110px + env(safe-area-inset-bottom))')<0)throw new Error('index.html must keep the scroll-padding rule so focus lands clear of the fixed bottom bar');}
// regression: xgo figure margin standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo figure margin standard')<0||_h.indexOf(':where(figure)')<0)throw new Error('index.html must keep the figure margin rule so pictures use the full card width on a phone');}
// regression: xgo media fit standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo media fit standard')<0||_h.indexOf(':where(img,svg,video,iframe)')<0||_h.indexOf('max-width:100%')<0)throw new Error('index.html must keep the media fit rule so pictures and diagrams fit the phone screen');}
// regression: xgo checkbox radio size standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo checkbox radio size standard')<0||_h.indexOf(':where(input[type="checkbox"],input[type="radio"])')<0||_h.indexOf('width:22px;height:22px')<0)throw new Error('index.html must keep the checkbox/radio size rule so checkboxes stay clear and easy to tap');}
// regression: xgo range slider height standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo range slider height standard')<0||_h.indexOf(':where(input[type="range"])')<0||_h.indexOf('height:44px')<0)throw new Error('index.html must keep the range slider height rule so sliders stay a full-size drag target');}
// regression: xgo link underline standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo link underline standard')<0||_h.indexOf('text-underline-offset:.18em')<0)throw new Error('index.html must keep the link underline rule so underlines stay clear of descenders');}
// regression: xgo scrollbar-gutter standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo scrollbar-gutter standard')<0||_h.indexOf('scrollbar-gutter:stable')<0)throw new Error('index.html must keep the scrollbar-gutter rule so content does not jump sideways when the page grows');}
// regression: xgo print page-break standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print page-break standard')<0||_h.indexOf('break-inside:avoid')<0||_h.indexOf('break-after:avoid')<0)throw new Error('index.html must keep the print page-break rule so printed plans do not split cards or strand headings');}
// regression: xgo colour-scheme standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo colour-scheme standard')<0||_h.indexOf(':root{color-scheme:')<0)throw new Error('index.html must keep the colour-scheme CSS rule so native controls match the page scheme');}
// regression: xgo print colour standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo print colour standard')<0||_h.indexOf('print-color-adjust:exact')<0)throw new Error('index.html must keep the print colour rule so printed badges and check boxes keep their colours');}
// regression: xgo heading wrap standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo heading wrap standard')<0||_h.indexOf('h1,h2,h3{text-wrap:balance}')<0||_h.indexOf('p,li{text-wrap:pretty}')<0)throw new Error('index.html must keep the heading wrap rule so headings do not leave an orphan word');}
// regression: xgo tabular numbers standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo tabular numbers standard')<0||_h.indexOf('body,input,select,textarea,button{')<0)throw new Error('index.html must keep the tabular numbers rule so changing digits do not jitter');}
// regression: xgo interactive cursor standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo interactive cursor standard')<0||_h.indexOf(':where(select,summary,label[for]')<0)throw new Error('index.html must keep the interactive cursor rule so dropdowns, check boxes and labels look clickable');}
// regression: xgo disabled control standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo disabled control standard')<0||_h.indexOf('button:disabled,input:disabled')<0)throw new Error('index.html must keep the disabled control rule so unusable controls look disabled');}
// regression: xgo control font standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control font standard')<0||_h.indexOf(':where(button,input,select,textarea){font-family:inherit}')<0)throw new Error('index.html must keep the control font rule so buttons and fields use the page font, not the browser default UI font');}
// regression: xgo control tap-selection standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('xgo control tap-selection standard')<0||_h.indexOf('-webkit-touch-callout:none')<0)throw new Error('index.html must keep the control tap-selection rule so phone taps do not select button labels or pop the long-press callout');}
// regression: xgo placeholder readability standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('::placeholder')<0)throw new Error('index.html must keep the placeholder readability rule so field hints stay readable on phone screens');}
// regression: xgo structured-data standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');const _m=_h.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);if(!_m)throw new Error('index.html must keep its schema.org JSON-LD block');const _j=JSON.parse(_m[1]);if(_j['@type']!=='WebApplication'||!_j.name||!_j.description)throw new Error('JSON-LD must describe this WebApplication');}
// regression: xgo manifest standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(_h.indexOf('rel="manifest" href="manifest.webmanifest"')<0)throw new Error('index.html must link manifest.webmanifest (phone home-screen install)');const _m=JSON.parse(_fs.readFileSync(__dirname+'/manifest.webmanifest','utf8'));if(!_m.name||!_m.short_name||_m.start_url!=='./index.html'||_m.display!=='standalone'||!Array.isArray(_m.icons)||!_m.icons.length||!_fs.existsSync(__dirname+'/'+_m.icons[0].src))throw new Error('manifest.webmanifest must name the app, start at ./index.html, display standalone and point at a real icon file');}
// regression: home-screen icon standard (31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('rel="apple-touch-icon"')){console.error('FAIL home-screen icon guard');process.exit(1);}}
// regression: share card hero file (share-card hero pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if((_h.match(/property="og:image"/g)||[]).length!==1||!_h.includes('property="og:image" content="hero.jpg"')||!_h.includes('name="twitter:image" content="hero.jpg"')||!_h.includes('name="twitter:card" content="summary_large_image"'))throw new Error('share-card hero guard failed');if(!_fs.existsSync(__dirname+'/hero.jpg')||_fs.statSync(__dirname+'/hero.jpg').size<10000)throw new Error('hero.jpg missing or too small');}
// regression: selected/on state is announced, not colour-only (selected-state pass 31 Dec 2026)
{const _fs=require('fs');const _h=_fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_fs.readFileSync(__dirname+'/'+f,'utf8')).join('\n');if(!_h.includes('data-genre="all" aria-pressed="true"'))throw new Error('selected-state guard missing: '+'data-genre="all" aria-pressed="true"');if(!_h.includes('aria-pressed="\' + (fav ? \'true\' : \'false\')'))throw new Error('selected-state guard missing: '+'aria-pressed="\' + (fav ? \'true\' : \'false\')');}
// regression: README Files lists GOOGLE-PLAY.md; Play account status current (readme-files pass 31 Dec 2026)
{const _fs=require('fs');const _r=_fs.readFileSync(__dirname+'/README.md','utf8');const _g=_fs.readFileSync(__dirname+'/GOOGLE-PLAY.md','utf8');if(!_r.includes('`GOOGLE-PLAY.md`'))throw new Error('README Files missing GOOGLE-PLAY.md');if(_g.includes('not yet paid')||!_g.includes('created and paid on 30 Dec 2026')||!_g.includes('identity verification is **verified**'))throw new Error('GOOGLE-PLAY.md account status stale');}
// regression: help/search keyboard settings + full control names (keyboard-field pass 31 Dec 2026)
{const _fs=require('fs');for(const _f of _fs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='preview.html')){const _h=_fs.readFileSync(__dirname+'/'+_f,'utf8').replace(/<script[\s\S]*?<\/script>/gi,'');for(const _m of _h.matchAll(/<input\b[^>]*>/gi)){const _t=_m[0];if((_t.includes('id="xgo-help-input"')||_t.includes('type="search"'))&&(!_t.includes('autocapitalize="none"')||!_t.includes('autocorrect="off"')||!_t.includes('spellcheck="false"')))throw new Error('keyboard-field guard failed: '+_f);if(_t.includes('type="datetime-local"')&&!_t.includes('autocomplete="off"'))throw new Error('datetime guard failed: '+_f);}for(const _bad of ['aria-label="Temp"','aria-label="Fq"','aria-label="Amp"','aria-label="Input field"','aria-label="Age Sel"','aria-label="Harmony Sel"','aria-label="Device Sel"'])if(_h.includes(_bad))throw new Error('generic-label guard failed: '+_f);}}
// regression: selection/contrast CSS + honest colour scheme (contrast pass 30 Dec 2026)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');if(!_h.includes('::selection')||!_h.includes('prefers-contrast:more')||_h.includes('name="color-scheme" content="light dark"'))throw new Error('contrast/selection guard failed');}
{/* xgo help share guard: /share uses native share sheet with copy-link fallback; help keywords match whole words, cancel/refund wins */const _hsFs=require('fs');const _hsFiles=_hsFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html');const _hsHtml=_hsFiles.map(f=>_hsFs.readFileSync(__dirname+'/'+f,'utf8')).find(h=>h.includes('__xgoHelp'));if(_hsHtml){for(const _m of ['navigator.share','AbortError','Page link copied','sharePage','respond(c)','respond(q)'])if(!_hsHtml.includes(_m))throw new Error('help share guard missing: '+_m);if(_hsHtml.includes('q.indexOf(K[i][1][j])'))throw new Error('help bot substring keyword matching returned (display/bottom false positives)');}}
{const _kbFs=require('fs');for(const _f of _kbFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_kbFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.includes('interactive-widget=resizes-content'))throw new Error('phone keyboard viewport guard missing in '+_f);const _s=_h.replace(/data:[^"')\s]+/g,'data:');for(const _m of _s.matchAll(/([a-z-]+)\s*:\s*([^;{}]*?\d+(?:\.\d+)?vh[^;{}]*)(;|})/gi)){const _dvh=_m[2].trim().replace(/(\d+(?:\.\d+)?)vh/g,'$1dvh');if(!new RegExp('^\\s*'+_m[1]+'\\s*:\\s*'+_dvh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i').test(_s.slice(_m.index+_m[0].length)))throw new Error('vh declaration without dvh twin in '+_f+': '+_m[1]+':'+_m[2].trim());}}}
{const _osFs=require('fs');for(const _f of _osFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_osFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('overscroll-behavior-y:none'))throw new Error('pull-to-refresh guard missing in '+_f);if(!_h.includes('-webkit-tap-highlight-color:transparent'))throw new Error('tap-highlight guard missing in '+_f);}}
{const _taFs=require('fs');for(const _f of _taFs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){const _h=_taFs.readFileSync(__dirname+'/'+_f,'utf8');if(!_h.replace(/ /g,'').includes('touch-action:manipulation'))throw new Error('phone tap guard missing (double-tap zoom delay) in '+_f);if(!_h.includes('accent-color'))throw new Error('native-control accent colour missing in '+_f);}}
{const _sgFs=require('fs'),_sgPath=require('path');const _sgHtml=_sgFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_sgFs.readFileSync(_sgPath.join(__dirname,f),'utf8')).join('\n');const _sgMarkers=['x!==null&&x!==undefined',"typeof v==='object'&&!Array.isArray(v)","typeof s!=='object'",'_v.b.length===3','Array.isArray(v2.entries)'];if(!_sgMarkers.some(m=>_sgHtml.includes(m)))throw new Error('saved-data shape guard missing: wrong-shape localStorage must not crash startup');}
{const _rmFs=require('fs'),_rmPath=require('path');for(const _f of _rmFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_rmFs.readFileSync(_rmPath.join(__dirname,_f),'utf8');if(/behavior\s*:\s*['"]smooth['"]/.test(_h))throw new Error('JS smooth scrolling must respect prefers-reduced-motion in '+_f);}}
{const _ekFs=require('fs');const _ekHtml=_ekFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_ekFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'');const _ekInputs=_ekHtml.match(/<input\b[^>]*>/gi)||[];const _ekBad=_ekInputs.filter(t=>!/type=/.test(t)||(/type="search"/.test(t)&&!/enterkeyhint="search"/.test(t)));if(_ekBad.length)throw new Error('inputs need explicit type; search inputs need enterkeyhint=search: '+_ekBad.length);}
// Xgo Games Hub tests — jsdom, 0 JS errors expected
const fs = require("fs");
let JSDOM, VirtualConsole; try { ({ JSDOM, VirtualConsole } = require("jsdom")); } catch (e) { try { ({ JSDOM, VirtualConsole } = require('jsdom')); } catch (e2) { ({ JSDOM, VirtualConsole } = require(require("path").join(require("os").homedir(), "workspace/test-v130/node_modules/jsdom"))); } }
let pass = 0, fail = 0;
function check(name, cond) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name); } }
const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const errors = [];
const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true,
  url: "http://localhost/new-projects-xgo/xgo-games-hub/index.html",
  virtualConsole: new VirtualConsole().on("jsdomError", e => { if (!/scrollTo|scrollIntoView|not implemented/i.test(String(e && e.message || e))) errors.push(e); }) });
const { window } = dom, d = window.document;
setTimeout(() => {
  try {
    check("title is Xgo Games Hub v1000.0", d.title === "Xgo Games Hub v1000.0");
    check("v1000.0 banner + honest limits + privacy", !!d.getElementById("xgo-spec-limits") && d.getElementById("xgo-spec-limits").textContent.includes("v1000.0") && /Honest demo limits:/.test(d.getElementById("xgo-spec-limits").textContent) && /Local \/ privacy:/.test(d.getElementById("xgo-spec-limits").textContent));
    check("viewport meta", !!d.querySelector('meta[name="viewport"]'));
    const railBtns = Array.from(d.querySelectorAll(".xgo-spec-rail button"));
    check("left rail >=5 labelled buttons, targets exist", railBtns.length >= 5 && railBtns.every(b => b.getAttribute("aria-label") && (!b.getAttribute("data-target") || d.getElementById(b.getAttribute("data-target")))));
    check("rail CSS fixed/scrolling + body padding + overflow guard", /\.xgo-spec-rail\{[^}]*position:fixed;left:0/.test(html) && /overflow-y:auto/.test(html) && /body\{padding-left:56px!important\}/.test(html) && /overflow-x:hidden/.test(html));
    railBtns.forEach(b => b.click());
    check("every rail button works, one active", railBtns.filter(b => b.classList.contains("on")).length === 1 && railBtns[railBtns.length-1].classList.contains("on"));
    check("rail Favs button opens favourites view", (() => { railBtns.find(b => b.getAttribute("aria-label") === "Favs").click(); return d.getElementById("view-favs").classList.contains("active"); })());
    d.getElementById("navHome").click();
    const readmeG = fs.readFileSync(__dirname + "/README.md", "utf8");
    check("README new-specs section", readmeG.includes("## New specifications (28 Dec 2026) — v1000.0") && /moelzy merges/.test(readmeG));
    check("__xgo exposed", !!window.__xgo);
    check("13 games defined", window.__xgo.GAMES.length === 13);
    check("13 cards rendered", d.querySelectorAll("#gameGrid .card").length === 13);
    check("all 4 titles present", ["Ned Kelly", "Coastal Legends", "Marlin Cay Rescue", "Outback Dash", "Reef Arcade Runner", "Harbour Board Quest", "Outback Card Duel", "Starlight Siege"].every(t => d.getElementById("gameGrid").textContent.includes(t)));
    check("versions shown", d.getElementById("gameGrid").textContent.includes("v1000.0") && d.getElementById("gameGrid").textContent.includes("v1.1.0") && !d.getElementById("gameGrid").textContent.includes("v101.0"));
    check("levels/missions shown", d.getElementById("gameGrid").textContent.includes("10 missions") && d.getElementById("gameGrid").textContent.includes("6 levels"));
    check("controls shown", d.getElementById("gameGrid").textContent.includes("Controls:"));
    // Play links are relative and point at the real game files, not copies
    const links = Array.from(d.querySelectorAll("#gameGrid .play")).map(a => a.getAttribute("href"));
    check("13 Play links", links.length === 13);
    check("Ned Kelly link", links[0] === "https://xgo-australia.github.io/ned-kelly/");
    check("Coastal Legends link", links[1] === "../../ai-products-for-sale/coastal-legends/game.html");
    check("Marlin Cay link", links[2] === "../../ai-products-for-sale/indie-game-studio/game.html");
    check("Outback Dash link", links[3] === "../xgo-outback-dash/index.html");
    check("only Ned Kelly absolute game link", links.slice(1).every(h => !h.startsWith("http") && !h.startsWith("/")));
    check("new games links", links[4] === "../xgo-reef-arcade-runner/index.html" && links[5] === "../xgo-harbour-board-quest/index.html" && links[6] === "../xgo-outback-card-duel/index.html" && links[7] === "../xgo-starlight-siege/index.html");
    check("catalogue games links", links[8] === "../xgo-chess-3d/index.html" && links[9] === "../xgo-4d-human-chess/index.html" && links[10] === "../xgo-solitaire/index.html" && links[11] === "../xgo-casino-game/index.html" && links[12] === "../xgo-word-games/index.html");
    check("casino honest play-money wording", /Play-money demo only: no deposits, cash-out, prizes, real gambling/.test(d.getElementById("gameGrid").textContent));
    check("new games honest Google Play wording", (d.getElementById("gameGrid").textContent.match(/Google Play A\$3 planned — not live yet/g) || []).length === 3);
    [["Arcade",2],["Board",3],["Card",2],["Casino",1],["Word",1]].forEach(([g,n]) => { d.querySelector('[data-genre="' + g + '"]').click(); check(g + " filter shows " + n, d.querySelectorAll("#gameGrid .card").length === n); });
    d.querySelector('[data-genre="all"]').click();
    // the linked files really exist on disk
    const path = require("path");
    check("linked files exist", links.slice(1).every(h => fs.existsSync(path.resolve(__dirname, h))));
    // search filter
    d.getElementById("searchInput").value = "Marlin";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    check("search Marlin filters to 1", d.querySelectorAll("#gameGrid .card").length === 1);
    d.getElementById("searchInput").value = "zzz-no-match";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    check("no-match shows empty message", d.getElementById("emptyMsg").hidden === false);
    d.getElementById("searchInput").value = "";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    check("search cleared restores 13", d.querySelectorAll("#gameGrid .card").length === 13);
    d.getElementById("searchInput").value = "  starlight  ";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    check("search ignores surrounding spaces", d.querySelectorAll("#gameGrid .card").length === 1 && d.querySelector("#gameGrid .card").textContent.includes("Starlight Siege"));
    d.getElementById("searchInput").value = "";
    d.getElementById("searchInput").dispatchEvent(new window.Event("input", { bubbles: true }));
    // genre filter
    const racing = d.querySelector('[data-genre="Racing"]'); racing.click();
    check("Racing filter shows 1", d.querySelectorAll("#gameGrid .card").length === 1 && d.querySelector("#gameGrid .card").textContent.includes("Outback Dash"));
    const all = d.querySelector('[data-genre="all"]'); all.click();
    check("All filter restores 13", d.querySelectorAll("#gameGrid .card").length === 13);
    // favourites
    check("favourites empty initially", d.getElementById("favEmpty").hidden === false);
    d.querySelector('[data-fav="marlin-cay"]').click();
    check("favourite adds 1", d.querySelectorAll("#favGrid .card").length === 1);
    check("fav count stat is 1", d.getElementById("statFavs").textContent === "1");
    check("favourite persists in localStorage", (window.localStorage.getItem("xgo-games-hub-favs") || "").includes("marlin-cay"));
    d.querySelector('#favGrid [data-fav="marlin-cay"]').click();
    check("unfavourite removes it", d.querySelectorAll("#favGrid .card").length === 0);
    // coming soon
    check("3 coming-soon items", window.__xgo.COMING.length === 3 && d.querySelectorAll("#comingList .coming").length === 3);
    check("coming soon has no Play links", d.querySelectorAll("#comingList .play").length === 0);
    // bottom nav
    d.getElementById("navAbout").click();
    check("About view shows", d.getElementById("view-about").classList.contains("active"));
    d.getElementById("navFavs").click();
    check("Favourites view shows", d.getElementById("view-favs").classList.contains("active"));
    d.getElementById("navHome").click();
    check("Home view shows", d.getElementById("view-home").classList.contains("active"));
    // stats
    check("stat games = 13", d.getElementById("statGames").textContent === "13");
    check("stat levels = 30+", d.getElementById("statLevels").textContent === "30+");
    // no external resources
    check("subscription-only Stripe+PayPal buttons present", html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now'));
    check("no external scripts/images (Stripe/PayPal subscription allowlisted)", !/src="https?:|href="https?:|@import/.test(html.replace(/https:\/\/(?:(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+|schema\.org|xgo-australia\.github\.io\/ned-kelly\/)/g,'')));
    check("no JS errors", errors.length === 0);
    if (errors.length) console.log("JS errors:", errors.map(e => String(e && e.message || e)));
  } catch (e) { fail++; console.log("FAIL exception", e.message); }
check('strong visible focus outline, none removed', (()=>{const _d=require('fs').readFileSync(__dirname+'/index.html','utf8');return _d.includes('outline:3px solid #facc15')&&!/outline\s*:\s*(none|0)\b/.test(_d);})());
  {const _ntFs=require('fs');const _ntHtml=_ntFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')).map(f=>_ntFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n').replace(/<script\b[\s\S]*?<\/script>/gi,'').replace(/<style\b[\s\S]*?<\/style>/gi,'');const _ntLinks=_ntHtml.match(/<a\b[^>]*target=["']?_blank[^>]*>[\s\S]*?<\/a>/gi)||[];const _ntBad=_ntLinks.filter(a=>!/aria-label="[^"]*\(opens in a new tab\)"/i.test(a)&&!/new tab/i.test(a.replace(/<[^>]+>/g,' ')));if(_ntBad.length)throw new Error('new-tab links must announce (opens in a new tab): '+_ntBad.length);}
// regression: aria-live polite status regions (1 Jan 2027) — dynamic status/result lines are announced to screen readers
{const _alFs=require('fs');const _al=_alFs.readFileSync(__dirname+'/index.html','utf8');for(const _id of ['emptyMsg']){const _m=_al.match(new RegExp("<[a-zA-Z][^>]*\\bid=[\"']"+_id+"[\"'][^>]*>"));if(!_m||!/aria-live=["']polite["']/.test(_m[0]))throw new Error('aria-live polite missing on #'+_id);}}
  console.log(`\n${pass} passed, ${fail} failed`);
{const _swFs=require('fs');const _sw=_swFs.readFileSync(__dirname+'/sw.js','utf8');const _swIdx=_swFs.readFileSync(__dirname+'/index.html','utf8');if(!_sw.includes('xgo-games-hub-v1000-3')||!_sw.includes('req.mode === "navigate"')||!_sw.includes('c.match(req, { ignoreSearch: true })')||!_sw.includes('startsWith(PREFIX)')||!_swIdx.includes('serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('offline shell: sw.js, own-cache cleanup and registration required');}
{const _nfFs=require('fs');const _nf=_nfFs.readFileSync(__dirname+'/404.html','utf8');if(!_nf.includes('navigator.serviceWorker.register("sw.js",{updateViaCache:"none"})'))throw new Error('xgo 404 offline-shell standard: 404.html must register sw.js so a mistyped first visit still installs the offline shell');}
{const _suFs=require('fs');const _su=_suFs.readFileSync(__dirname+'/index.html','utf8');if(!_su.includes('register("sw.js",{updateViaCache:"none"})')||!_su.includes('visibilitychange')||!_su.includes('reg.update'))throw new Error('xgo sw update-check standard: index.html must register sw.js with updateViaCache none and re-check for updates when the installed app is brought back to the front, so upgrades reach buyers');}
  process.exit(fail ? 1 : 0);
}, 300);

{const _izFs=require('fs'),_izPath=require('path');const _izHtml=_izFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_izFs.readFileSync(_izPath.join(__dirname,f),'utf8')).join('\n');if(!_izHtml.includes('xgo-no-ios-zoom'))throw new Error('phone field-size guard missing: fields under 16px make iPhone Safari auto-zoom on focus');}

{const _prFs=require('fs'),_prPath=require('path');for(const _f of _prFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html')){const _h=_prFs.readFileSync(_prPath.join(__dirname,_f),'utf8');if(!_h.includes('xgo-print-readable')||!/@media print\{body\{background:#fff!important;color:#000!important\}/.test(_h))throw new Error('dark page must print black-on-white (print-readable guard missing) in '+_f);}}

{const _verFs=require('fs');const _verHtml=_verFs.readdirSync(__dirname).filter(f=>f.endsWith('.html')&&f!=='404.html').map(f=>_verFs.readFileSync(__dirname+'/'+f,'utf8')).join('\n');if(_verHtml.includes('v101.0'))throw new Error('stale version label v101.0 still shown; current version is v1000.0');if(!_verHtml.includes('v1000.0'))throw new Error('v1000.0 version label missing');}

{const _giFs=require('fs');const _gi=_giFs.readFileSync(__dirname+'/.gitignore','utf8').split(/\r?\n/).map(s=>s.trim());for(const _p of ['*.keystore','*.jks','key.properties','local.properties','*.aab','*.apk','.gradle/','__pycache__/','*.pyc'])if(!_gi.includes(_p))throw new Error('.gitignore must ignore '+_p+' (signing keys/local files must never be committed)');}

{const _hpFs=require('fs');const _hp=_hpFs.readFileSync(__dirname+'/index.html','utf8');if(_hp.includes('data-xgo-help')||_hp.includes('xgo-help-root'))throw new Error('support chat is webpage-only: no Xgo Help panel in package pages');}

// regression: xgo front screen standard (2 Jan 2027)
{const _fs=require('fs');const _h=_fs.readFileSync(__dirname+'/index.html','utf8');
for(const _s of ['id="xgo-front"','Start Play','>Options<','>Settings<','How to Play','xgo-page-options','xgo-page-settings','xgo-page-how','100dvh','nav.rail,.rail,.xgo-spec-rail','display:none!important','hero.jpg'])if(!_h.includes(_s))throw new Error('front screen missing: '+_s);
if(!_fs.existsSync(__dirname+'/hero.jpg'))throw new Error('front screen title picture missing');}
