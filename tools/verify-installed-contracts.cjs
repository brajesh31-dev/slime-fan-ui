'use strict';
// Independent archive consumer gate. It never publishes, copies source runtime
// files into the consumer, fetches artwork, or modifies the original tests.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');

const BASELINE = '6c8e60f11a37f761d1608246cb45eb8df7a0686b';
const TESTS_SHA256 = 'e0c64372b88bbdd4c46db63e9c4bc43cbb124abf9645ddae221646f311be4b12';
const SCOPE = 'brajesh31-dev';
const REPO = 'brajesh31-dev/slime-fan-ui';
const HELD = ["market-stalls", "welcome-letter"];
const STATIC_ONLY = process.argv.length === 3 && process.argv[2] === '--static';
assert.ok(process.argv.length === 2 || STATIC_ONLY, 'Only --static is supported');
const root = STATIC_ONLY && process.env.SLIME_SOURCE
  ? path.resolve(process.env.SLIME_SOURCE)
  : path.resolve(__dirname, '..');
const auditPath = STATIC_ONLY && process.env.SLIME_AUDIT
  ? path.resolve(process.env.SLIME_AUDIT)
  : path.join(root, 'tools/source-audit.json');
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const readJSON = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const sorted = values => [...values].sort();
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const safeId = value => typeof value === 'string' && /^[A-Za-z][A-Za-z0-9_-]*$/.test(value);

function regularFile(file) {
  const st = fs.lstatSync(file);
  assert.ok(st.isFile() && !st.isSymbolicLink(), 'Not a regular file: ' + file);
  return fs.readFileSync(file);
}
function walk(dir, prefix = '') {
  const result = [];
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name);
    const st = fs.lstatSync(p);
    assert.ok(!st.isSymbolicLink(), 'Installed symlink: ' + p);
    const key = prefix + name;
    if (st.isDirectory()) result.push(...walk(p, key + '/'));
    else { assert.ok(st.isFile(), 'Installed nonregular path: ' + p); result.push(key); }
  }
  return result;
}

function extractTests(catalog) {
  const file = path.join(root, 'tools/test-components.cjs');
  const bytes = regularFile(file);
  assert.equal(sha256(bytes), TESTS_SHA256, 'Original component test source changed; review static snapshot and hash before proceeding');
  const source = bytes.toString('utf8');
  const startMarker = 'const tests=[\n';
  const endMarker = '\n];\n(async()=>{';
  const start = source.indexOf(startMarker), end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, 'Cannot find exact reviewed test array bounds');
  assert.equal(source.lastIndexOf(startMarker), start);
  assert.equal(source.lastIndexOf(endMarker), end);
  const array = source.slice(start + 'const tests='.length, end + 2);
  assert.ok(array.startsWith('[\n') && array.endsWith('\n]'));
  assert.equal(sha256(Buffer.from(array)), '204b4e12d1862107ca8a85295801e782e753a4d4f5f866e373f621d160ce2eff');
  // Static reviewed copy of only the 23 eligible original actions.
  // The source runner footer and held test bodies are never executed.
  const tests = [
{name:"market-inventory",run:async(page,downloadFile)=>{await page.locator('#category').selectOption('Craft');assert.equal(await page.locator('#summary').textContent(),'3 MATCHES');await page.locator('#sort').selectOption('stock');assert.match(await page.locator('#goods .card').first().textContent(),/Paper flowers/);}},
{name:"fabric-display",run:async(page,downloadFile)=>{await page.locator('#width').fill('20');await page.locator('#direction').selectOption('45');assert.match(await page.locator('#fabric').getAttribute('style'),/45deg/);assert.equal(await page.locator('#summary').textContent(),'20 PX STRIPES');}},
{name:"market-ledger",run:async(page,downloadFile)=>{await page.locator('#add').click();assert.equal(await page.locator('#balance').textContent(),'68 points left');await page.locator('#points').fill('75');await page.locator('#add').click();assert.match(await page.locator('#status').textContent(),/insufficient/);await page.locator('#undo').click();assert.equal(await page.locator('#balance').textContent(),'80 points left');}},
{name:"market-day",run:async(page,downloadFile)=>{await page.locator('#b').fill('90');assert.equal(await page.locator('#overlap').textContent(),'0 min overlap');await page.locator('#b').fill('30');assert.equal(await page.locator('#overlap').textContent(),'30 min overlap');}},
{name:"basket-share",run:async(page,downloadFile)=>{await page.locator('#units').fill('25');await page.locator('#count').fill('6');assert.equal(await page.locator('#baskets .card').count(),6);assert.equal(await page.locator('#left').textContent(),'1 left over');}},
{name:"crate-stack",run:async(page,downloadFile)=>{await page.locator('#goods').fill('26');await page.locator('#capacity').fill('6');assert.equal(await page.locator('#result').textContent(),'5 crates · 4 spare');assert.equal(await page.locator('#stack span').count(),5);}},
{name:"tea-table",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Place 1: Empty'}).click();await page.locator('#design').selectOption('Garden');await page.getByRole('button',{name:'Place 2: Empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/8 PLACED');await page.getByRole('button',{name:'Place 1: Turquoise'}).click();assert.equal(await page.locator('#summary').textContent(),'1/8 PLACED');}},
{name:"guest-rooms",run:async(page,downloadFile)=>{await page.locator('#people').fill('3');await page.locator('#assign').click();assert.match(await page.locator('#rooms .card').nth(1).textContent(),/Travelers/);await page.locator('#assign').click();assert.match(await page.locator('#status').textContent(),/duplicate/);await page.getByRole('button',{name:'Release Garden'}).click();assert.equal(await page.locator('#summary').textContent(),'3 AVAILABLE');}},
{name:"seating-cards",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Seat 1: Empty'}).click();await page.getByRole('button',{name:'Seat 2: Empty'}).click();assert.match(await page.locator('#status').textContent(),/already seated/);await page.getByRole('button',{name:'Seat 1: Ada'}).click();assert.equal(await page.locator('#summary').textContent(),'0/6 SEATED');}},
{name:"host-supplies",run:async(page,downloadFile)=>{await page.locator('#amount').fill('8');await page.locator('#update').click();assert.equal(await page.locator('#missing').textContent(),'4 missing');await page.locator('#item').selectOption('Napkins');await page.locator('#amount').fill('12');await page.locator('#update').click();assert.equal(await page.locator('#missing').textContent(),'0 missing');}},
{name:"napkin-pattern",run:async(page,downloadFile)=>{await page.locator('#rows').fill('5');assert.equal(await page.locator('#pattern span').count(),20);await page.locator('#motif').selectOption('◆');assert.equal(await page.locator('#pattern span').first().textContent(),'◆');}},
{name:"town-layout",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Plot 1: Empty'}).click();await page.locator('#feature').selectOption('Market');await page.getByRole('button',{name:'Plot 2: Empty'}).click();assert.match(await page.locator('#legend').textContent(),/Garden: 1 · Market: 1/);await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/9 USED');}},
{name:"garden-paths",run:async(page,downloadFile)=>{await page.locator('#route').selectOption('orchard');assert.equal(await page.locator('#path-map line').count(),2);await page.locator('#route').selectOption('direct');assert.equal(await page.locator('#path-map line').count(),1);}},
{name:"planter-colors",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Planter 1: Empty'}).click();await page.locator('#flower').selectOption('Pink');await page.getByRole('button',{name:'Planter 2: Empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/6 PLANTED');await page.getByRole('button',{name:'Planter 1: Turquoise'}).click();assert.equal(await page.locator('#summary').textContent(),'1/6 PLANTED');}},
{name:"civic-board",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Plant flowers'}).click();await page.getByRole('button',{name:'Plant flowers'}).click();assert.equal(await page.locator('#summary').textContent(),'2/4 FINISHED');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'1/4 FINISHED');}},
{name:"event-calendar",run:async(page,downloadFile)=>{await page.locator('#add').click();await page.locator('#add').click();assert.match(await page.locator('#status').textContent(),/already scheduled/);await page.getByRole('button',{name:'Remove Mon'}).click();assert.equal(await page.locator('#summary').textContent(),'0/7 DAYS');}},
{name:"resource-chart",run:async(page,downloadFile)=>{await page.locator('#garden').fill('20');await page.locator('#craft').fill('15');await page.locator('#event').fill('10');assert.equal(await page.locator('#progress').textContent(),'100% complete');assert.equal(await page.locator('#summary').textContent(),'45/45 POINTS');}},
{name:"patchwork-tiles",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Tile 2',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'2 COLORED');assert.equal(await page.locator('#patchwork button').nth(4).evaluate(e=>e.style.background),'rgb(22, 127, 128)');await page.locator('#undo').click();assert.equal(await page.locator('#summary').textContent(),'0 COLORED');}},
{name:"fruit-pairs",run:async(page,downloadFile)=>{await page.getByRole('button',{name:'Fruit card 1',exact:true}).click();await page.getByRole('button',{name:'Fruit card 6',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 MATCHED');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 MATCHED');}},
{name:"paper-strips",run:async(page,downloadFile)=>{await page.locator('#sheet').fill('53');await page.locator('#strip').fill('10');assert.equal(await page.locator('#result').textContent(),'5 strips · 3 left');assert.equal(await page.locator('#strips .left').textContent(),'3 left');}},
{name:"garden-maze",run:async(page,downloadFile)=>{await page.locator('#right').click();await page.locator('#down').click();assert.equal(await page.locator('#moves').textContent(),'1 steps');await page.locator('#right').click();await page.locator('#right').click();await page.locator('#down').click();await page.locator('#down').click();await page.locator('#down').click();assert.equal(await page.locator('#summary').textContent(),'ARRIVED');}},
{name:"lantern-ornaments",run:async(page,downloadFile)=>{await page.locator('#count').fill('7');assert.equal(await page.locator('#lanterns span').count(),7);await page.locator('#pattern').selectOption('Honey');assert.equal(await page.locator('#lanterns span').first().evaluate(e=>e.style.background),'rgb(237, 193, 121)');}},
{name:"town-story",run:async(page,downloadFile)=>{await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'TRY AGAIN');await page.getByRole('button',{name:'Up Prepare'}).click();await page.getByRole('button',{name:'Up Welcome guests'}).click();await page.locator('#check').click();assert.equal(await page.locator('#summary').textContent(),'CORRECT');}}
  ];
  const reviewed = new Map();
  const originalLines=array.slice(2,-2).split('\n');
  assert.equal(originalLines.length,catalog.components.length);
  for (const line of originalLines) {
    const match=/^\{name:"([^"]+)",run:(async\(page,downloadFile\)=>\{.*\})\},?$/.exec(line);
    assert.ok(match,'Unexpected reviewed test declaration format');
    assert.ok(!reviewed.has(match[1]),'Duplicate original test');
    reviewed.set(match[1],match[2]);
  }
  assert.deepEqual([...reviewed.keys()],catalog.components.map(c=>c.slug));
  assert.equal(tests.length,23);
  assert.deepEqual(tests.map(t=>t.name),catalog.components.map(c=>c.slug).filter(slug=>!HELD.includes(slug)));
  for(const t of tests) {
    assert.deepEqual(sorted(Object.keys(t)),['name','run']);
    assert.equal(typeof t.run,'function');
    let expected=reviewed.get(t.name);
    if(t.name==='seating-cards'){
      // The first neutral guest is Ada; preserve duplicate/release behavior
      // and all original count assertions exactly.
      const target=/Seat 1: (?!Empty')[^']+'/g;
      assert.equal((expected.match(target)||[]).length,1);
      expected=expected.replace(target,"Seat 1: Ada'");
    }
    assert.equal(t.run.toString(),expected,'Static original test body differs: '+t.name);
  }
  return new Map(tests.map(t=>[t.name,t.run]));
}

function makeFixture(component, entry) {
  const { slug, script, style } = component;
  const original = regularFile(path.join(root, slug, component.entry)).toString('utf8');
  assert.equal((original.match(/<figure\b[\s\S]*?<\/figure>/gi) || []).length, 1,
    slug + ': exactly one original cover-art figure expected');
  // This ephemeral host fixture is not shipped, nor copied into any archive.
  // Preserve the actual existing controls and native input attributes; remove
  // art and fan branding outside the interactive mechanism.
  let html = original.replace(/<figure\b[\s\S]*?<\/figure>/gi, '');
  assert.equal((html.match(/<title>[\s\S]*?<\/title>/gi) || []).length, 1);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '<title>Installed browser contract: ' + slug + '</title>');
  assert.equal((html.match(/<header>[\s\S]*?<\/header>/gi) || []).length, 1);
  html = html.replace(/<header>[\s\S]*?<\/header>/i, '<header><span>INSTALLED CODE CONTRACT</span></header>');
  assert.equal((html.match(/<footer>[\s\S]*?<\/footer>/gi) || []).length, 1);
  html = html.replace(/<footer>[\s\S]*?<\/footer>/i, '<footer><span>LOCAL TEST FIXTURE / NO ARTWORK</span></footer>');
  // Neutral guest sample options preserve order and distinct identity.
  // This private HTML fixture is never shipped in the code-only archive.
  if(slug==='seating-cards'){
    const target=/(<select id="guest">)([\s\S]*?)(<\/select>)/g;
    assert.equal((html.match(target)||[]).length,1);
    html=html.replace(target,(_,start,options,end)=>{
      let index=0;
      const names=['Ada','Bea','Cai','Dee'];
      const rewritten=options.replace(/<option>[^<]+<\/option>/g,()=>{
        assert.ok(index<names.length);
        return '<option>'+names[index++]+'</option>';
      });
      assert.equal(index,names.length);
      return start+rewritten+end;
    });
  }
  const scriptURL = '/runtime/' + slug + '/' + script;
  const styleURL = '/runtime/' + slug + '/' + style;
  assert.equal(html.split('src="' + script + '"').length, 2);
  assert.equal(html.split('href="' + style + '"').length, 2);
  html = html.replace('src="' + script + '"', 'src="' + scriptURL + '"')
             .replace('href="' + style + '"', 'href="' + styleURL + '"');
  assert.equal((html.match(/<script\b/gi) || []).length, 1);
  assert.equal((html.match(/<link\b/gi) || []).length, 1);
  assert.ok(!/<(?:img|picture|figure|audio|video|source|track|object|embed|iframe)\b/i.test(html),
    'Media remains in temporary fixture: ' + slug);
  assert.ok(!/\.webp\b|data:audio\//i.test(html), 'Excluded asset referenced: ' + slug);
  for (const field of entry.requiredDOM) {
    assert.ok(safeId(field.id), 'Unexpected native ID ' + field.id);
    const tag = (html.match(/<[a-z][^>]*>/gi) || []).filter(x => x.includes('id="' + field.id + '"'));
    assert.equal(tag.length, 1, slug + ': required native host ID missing or duplicated: ' + field.id);
    assert.equal(tag[0].match(/^<([a-z][a-z0-9-]*)/i)[1].toLowerCase(), field.element.toLowerCase(),
      slug + ': required native tag changed: ' + field.id);
  }
  return { html, scriptURL, styleURL, fixtureURL: '/fixture/' + slug + '/index.html' };
}

function sourceAudit() {
  const audit = readJSON(auditPath), libraryManifest = readJSON(path.join(root,'package.json'));
  assert.equal(libraryManifest.name,'@'+SCOPE+'/slime-fan-ui');
  const catalog = {components:libraryManifest.files.filter(slug=>safeSlug(slug)&&fs.existsSync(path.join(root,slug,'package.json'))).map(slug=>{
    const p=readJSON(path.join(root,slug,'package.json'));
    assert.equal(p.name,'@'+SCOPE+'/slime-'+slug);
    assert.equal(p.version,'0.1.0');
    const entry='index.html',script=slug+'.js',style=slug+'.css';
    for(const filename of [entry,script,style])assert.ok(p.files.includes(filename),'Missing original manifest entry '+slug+'/'+filename);
    return {slug,entry,script,style};
  })};
  assert.equal(audit.schemaVersion, 1);
  assert.equal(audit.sourceBaseline, BASELINE);
  assert.equal(audit.repo, REPO);
  assert.equal(audit.version, '0.1.0');
  assert.equal(audit.umbrellaBaseName, 'slime-fan-ui');
  assert.equal(audit.currentControls, catalog.components.length);
  assert.equal(catalog.components.length, 25);
  const catalogEntries = new Map(catalog.components.map(c => [c.slug, c]));
  assert.equal(catalogEntries.size, catalog.components.length);
  assert.deepEqual(sorted(audit.held.map(x => x.slug)), HELD);
  assert.equal(audit.eligible.length,23);
  const all = [...audit.eligible, ...audit.held];
  assert.equal(new Set(all.map(e => e.slug)).size, all.length);
  assert.deepEqual(sorted(all.map(e => e.slug)), sorted(catalogEntries.keys()));
  assert.equal(sha256(regularFile(path.join(root, 'LICENSE'))), audit.licenseSha256);
  for (const entry of all) {
    const c = catalogEntries.get(entry.slug);
    assert.ok(safeSlug(c.slug));
    assert.equal(c.entry, 'index.html');
    assert.equal(c.script, c.slug + '.js');
    assert.equal(c.style, c.slug + '.css');
    const expected = [c.slug + '/' + c.script, c.slug + '/' + c.style];
    assert.deepEqual(sorted(Object.keys(entry.sourceFiles)), sorted(expected));
    for (const relative of expected) {
      assert.match(entry.sourceFiles[relative], /^[0-9a-f]{64}$/);
      assert.equal(sha256(regularFile(path.join(root, relative))), entry.sourceFiles[relative], 'Source audit mismatch: ' + relative);
    }
  }
  for (const entry of audit.eligible) {
    assert.equal(entry.baseName, 'slime-' + entry.slug);
    assert.ok(safeSlug(entry.baseName));
    assert.ok(Array.isArray(entry.requiredDOM) && entry.requiredDOM.length > 0);
    assert.equal(new Set(entry.requiredDOM.map(f => f.id)).size, entry.requiredDOM.length);
  }
  for(const e of audit.eligible){
    const js=regularFile(path.join(root,e.slug,e.slug+'.js')).toString('utf8');
    assert.ok(!/\b(?:AudioContext|webkitAudioContext|speechSynthesis|SpeechSynthesisUtterance|new\s+Audio|HTMLAudioElement)\b|data:audio\//i.test(js),'Audio/speech runtime not permitted: '+e.slug);
  }
  const tests = extractTests(catalog);
  const fixtures = new Map(audit.eligible.map(entry => [entry.slug, makeFixture(catalogEntries.get(entry.slug), entry)]));
  return { audit, catalogEntries, tests, fixtures };
}

function installExact(work, archives, audit, baseName, entries, umbrella) {
  assert.ok(safeSlug(baseName));
  const archive = path.join(archives, 'github', SCOPE, 'archives', SCOPE + '-' + baseName + '-' + audit.version + '.tgz');
  assert.ok(fs.lstatSync(archive).isFile() && !fs.lstatSync(archive).isSymbolicLink(), 'Exact GitHub tarball required: ' + archive);
  const consumer = path.join(work, 'install-' + baseName);
  fs.mkdirSync(consumer);
  fs.writeFileSync(path.join(consumer,'package.json'), '{"name":"private-local-slime-consumer","private":true,"version":"0.0.0"}\n');
  const result = spawnSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', '--no-package-lock', '--no-save', archive], {
    cwd: consumer, encoding: 'utf8', timeout: 120000, maxBuffer: 4*1024*1024,
    env: {...process.env, npm_config_offline:'true',npm_config_audit:'false',npm_config_fund:'false',
      npm_config_update_notifier:'false',npm_config_cache:path.join(work,'npm-cache')}
  });
  assert.equal(result.status, 0, 'Offline install failed: ' + baseName + '\n' + (result.stderr || String(result.error || '')));
  const installed = path.join(consumer, 'node_modules', '@' + SCOPE, baseName);
  assert.equal(fs.realpathSync(installed), installed, 'Installed package must not redirect through symlink');
  const expectedFiles = ['LICENSE', 'NOTICE.md', 'README.md', 'package.json'];
  for (const e of entries) for (const src of Object.keys(e.sourceFiles))
    expectedFiles.push(umbrella ? src : src.slice(e.slug.length + 1));
  assert.deepEqual(sorted(walk(installed)), sorted(expectedFiles), 'Exact installed original-code allowlist: ' + baseName);
  const p = readJSON(path.join(installed,'package.json'));
  assert.equal(p.name, '@' + SCOPE + '/' + baseName);
  assert.equal(p.version, audit.version);
  assert.equal(p.license, 'MIT');
  assert.equal(p.publishConfig.registry, 'https://npm.pkg.github.com');
  assert.ok(!p.dependencies || Object.keys(p.dependencies).length === 0, 'Unexpected runtime dependencies');
  assert.equal(sha256(regularFile(path.join(installed,'LICENSE'))), audit.licenseSha256);
  return installed;
}

function exactRuntime(installed, entry, component, umbrella) {
  const data = {};
  for (const [src, expected] of Object.entries(entry.sourceFiles)) {
    const relative = umbrella ? src : src.slice(entry.slug.length + 1);
    const bytes = regularFile(path.join(installed, relative));
    assert.equal(sha256(bytes), expected, 'Installed source audit mismatch: ' + src);
    assert.deepEqual(bytes, regularFile(path.join(root, src)), 'Installed/source byte mismatch: ' + src);
    if (src.endsWith('/' + component.script)) data.script = bytes;
    else if (src.endsWith('/' + component.style)) data.style = bytes;
    else assert.fail('Unexpected audited path: ' + src);
  }
  assert.ok(data.script && data.style, 'Installed script and CSS required');
  return data;
}

const listen = server => new Promise((resolve,reject) => {
  server.once('error',reject);server.listen(0,'127.0.0.1',resolve);
});
const close = server => new Promise(resolve => server.close(resolve));

async function exercise({audit,catalogEntries,tests,fixtures}) {
  const mode = process.env.SLIME_MODE, archiveRoot = process.env.SLIME_ARCHIVES;
  assert.ok(['individual','umbrella'].includes(mode), 'Set SLIME_MODE=individual or umbrella');
  assert.ok(archiveRoot, 'Set SLIME_ARCHIVES to approved archive output directory');
  const archives = path.resolve(archiveRoot);
  const work = fs.mkdtempSync(path.join(os.tmpdir(),'slime-installed-'));
  let browser, server;
  try {
    // The request allowlist is built exclusively from bytes read from the
    // independently npm-installed packages; source is used only for comparison
    // and the temporary HTML host fixture. No source-directory serving occurs.
    const routes = new Map();
    const umbrella = mode === 'umbrella' ? installExact(work,archives,audit,audit.umbrellaBaseName,audit.eligible,true) : null;
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f = fixtures.get(entry.slug);
      const installed = umbrella || installExact(work,archives,audit,entry.baseName,[entry],false);
      const runtime = exactRuntime(installed, entry, c, Boolean(umbrella));
      routes.set(f.fixtureURL,{body:Buffer.from(f.html),type:'text/html; charset=utf-8'});
      routes.set(f.scriptURL,{body:runtime.script,type:'application/javascript; charset=utf-8'});
      routes.set(f.styleURL,{body:runtime.style,type:'text/css; charset=utf-8'});
    }
    assert.equal(routes.size, audit.eligible.length * 3, 'Every route must be unique');
    server = http.createServer((req,res) => {
      const target = routes.get(req.url);
      if (req.method !== 'GET' || !target) {res.writeHead(req.url === '/favicon.ico' ? 204 : 404);res.end();return;}
      res.writeHead(200,{'Content-Type':target.type,'Content-Length':target.body.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
      res.end(target.body);
    });
    await listen(server);
    const origin = 'http://127.0.0.1:' + server.address().port;
    const { chromium } = require(process.env.PLAYWRIGHT_MODULE || path.resolve(__dirname,'test-runtime/node_modules/playwright'));
    browser = await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE ?
      {executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE} : {})});
    let browserCases=0, responseChecks=0;
    const failures=[];
    for (const entry of audit.eligible) {
      const c = catalogEntries.get(entry.slug), f=fixtures.get(entry.slug);
      const run = tests.get(entry.slug);
      for (const width of [930,390,320]) {
        const page = await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});
        const errors=[], unexpected=[];
        page.on('pageerror', error=>errors.push(error.message));
        const urls = new Set([origin+f.fixtureURL,origin+f.scriptURL,origin+f.styleURL,origin+'/favicon.ico']);
        await page.route('**/*',route=>{
          const url = route.request().url();
          if (urls.has(url) || url.startsWith('blob:'+origin+'/')) return route.continue();
          unexpected.push(url);
          return route.abort('blockedbyclient');
        });
        page.setDefaultTimeout(15000);
        try {
          const js = page.waitForResponse(r=>r.url()===origin+f.scriptURL);
          const css = page.waitForResponse(r=>r.url()===origin+f.styleURL);
          const [scriptResponse,styleResponse] = await Promise.all([js,css,page.goto(origin+f.fixtureURL,{waitUntil:'load'})]);
          for (const [response,route] of [[scriptResponse,f.scriptURL],[styleResponse,f.styleURL]]) {
            assert.equal(response.status(),200);
            assert.deepEqual(await response.body(),routes.get(route).body,'Actual browser response not installed archive bytes: '+route);
            responseChecks++;
          }
          const assets = await page.evaluate(()=>({
            script:document.querySelector('script[src]')?.src,
            style:document.querySelector('link[rel=stylesheet]')?.href,
            stylesheets:[...document.styleSheets].map(s=>s.href),
            media:document.querySelectorAll('img,picture,figure,audio,video,iframe,object,embed').length
          }));
          assert.equal(assets.script,origin+f.scriptURL);
          assert.equal(assets.style,origin+f.styleURL);
          assert.ok(assets.stylesheets.includes(origin+f.styleURL),'Installed CSS did not load');
          assert.equal(assets.media,0,'Temporary browser fixture has excluded media');
          for (const field of entry.requiredDOM) {
            const el=page.locator('[id='+JSON.stringify(field.id)+']');
            assert.equal(await el.count(),1,'Required native element missing: '+field.id);
            assert.equal(await el.evaluate(e=>e.localName),field.element.toLowerCase());
          }
          assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Horizontal overflow at '+width);
          const downloadFile=async()=>{assert.fail('Exports are outside this installed behavioral gate');};
          await run(page,downloadFile);
          assert.deepEqual(errors,[],'Browser page errors');
          assert.deepEqual(unexpected,[],'Unexpected runtime request');
          browserCases++;
          console.log(mode,entry.slug,width,'PASS actual installed archive response bytes and original action contract');
        } catch(error) {
          failures.push(entry.slug+' '+width+': '+(error.stack||error.message));
          console.error(failures.at(-1));
        } finally {await page.close();}
      }
    }
    assert.equal(failures.length,0,failures.join('\n'));
    assert.equal(browserCases,audit.eligible.length*3);
    assert.equal(responseChecks,browserCases*2);
    console.log(mode,browserCases,'installed browser cases;',audit.eligible.length*2,'exact installed JS/CSS matches;',responseChecks,'exact browser JS/CSS response comparisons.');
  } finally {
    await browser?.close();
    if (server?.listening) await close(server);
    fs.rmSync(work,{recursive:true,force:true});
  }
}

try {
  const validated=sourceAudit();
  console.log('PASS exact source/test audit and private art-free host fixture construction:',validated.audit.eligible.length,'eligible; held:',validated.audit.held.map(e=>e.slug).join(', '));
  if (!STATIC_ONLY) exercise(validated).catch(error=>{console.error(error);process.exitCode=1;});
} catch(error) {console.error(error);process.exitCode=1;}

