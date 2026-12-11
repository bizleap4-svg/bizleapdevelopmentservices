import fs from 'fs';
import path from 'path';
import http from 'http';
import https from 'https';

const SITEMAP_PATH = path.resolve(process.cwd(), 'public/sitemap.xml');
const ROBOTS_PATH = path.resolve(process.cwd(), 'public/robots.txt');
const BASE_ORIGIN = process.env.BASE_ORIGIN || (process.env.PORT ? `http://localhost:${process.env.PORT}` : 'http://localhost:3005');
const PRODUCTION_ORIGIN = 'https://www.bizdevelopment.in';

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

function requestRaw(urlStr, headers = {}) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(urlStr);
    const mod = parsed.protocol === 'https:' ? https : http;
    const req = mod.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
        path: parsed.pathname + parsed.search,
        method: 'GET',
        headers,
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => {
          body += chunk;
        });
        res.on('end', () => {
          resolve({ status: res.statusCode, headers: res.headers, body });
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

function checkHeadingOrder(html) {
  const headings = [...html.matchAll(/<(h[1-6])[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) =>
    Number(m[1][1])
  );
  for (let i = 1; i < headings.length; i++) {
    if (headings[i] > headings[i - 1] + 1) {
      return `H${headings[i - 1]}->H${headings[i]}`;
    }
  }
  return null;
}

async function verifyAll() {
  console.log('🔍 Starting comprehensive SEO & URL audit against production build...\n');

  // 1. Verify robots.txt
  const robotsContent = fs.readFileSync(ROBOTS_PATH, 'utf8');
  const hasCorrectSitemap = robotsContent.includes(`Sitemap: ${PRODUCTION_ORIGIN}/sitemap.xml`);
  const hasAllowAll = robotsContent.includes('Allow: /');
  console.log(`🤖 robots.txt:
  - Sitemap directive points to ${PRODUCTION_ORIGIN}/sitemap.xml: ${hasCorrectSitemap ? '✅ PASS' : '❌ FAIL'}
  - Allow: / directive present: ${hasAllowAll ? '✅ PASS' : '❌ FAIL'}\n`);

  // 2. Parse Sitemap
  const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const locRegex = /<loc>(https:\/\/www\.bizdevelopment\.in[^<]*)<\/loc>/g;
  const urls = [];
  let match;
  while ((match = locRegex.exec(sitemapXml)) !== null) {
    urls.push(match[1]);
  }

  console.log(`🗺️ Found ${urls.length} URLs in sitemap.xml to verify.\n`);

  const results = [];
  const titles = new Map();
  const descriptions = new Map();
  const internalTargets = new Set();

  for (const fullUrl of urls) {
    const pathname = fullUrl.replace(PRODUCTION_ORIGIN, '') || '/';
    const localUrl = `${BASE_ORIGIN}${pathname}`;

    try {
      const res = await fetch(localUrl, {
        headers: {
          host: 'www.bizdevelopment.in',
          'x-forwarded-proto': 'https',
        },
        redirect: 'manual',
      });

      const status = res.status;
      const html = await res.text();

      const canonicalMatch =
        html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i) ||
        html.match(/<link[^>]*href=["']([^"']*)["'][^>]*rel=["']canonical["']/i);
      const canonical = canonicalMatch ? canonicalMatch[1] : null;
      const canonicalMatches = canonical === fullUrl;

      const robotsMetaMatch = html.match(/<meta[^>]*name=["']robots["'][^>]*content=["']([^"']*)["']/i);
      const robotsMeta = robotsMetaMatch ? robotsMetaMatch[1].toLowerCase() : '';
      const hasNoindex = robotsMeta.includes('noindex');

      const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
      const title = decodeHtml(titleMatch ? titleMatch[1].trim() : '');

      const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
      const description = decodeHtml(descMatch ? descMatch[1].trim() : '');

      const h1Matches = html.match(/<h1[\s>]/gi) || [];
      const h1Count = h1Matches.length;

      const headingSkip = checkHeadingOrder(html);
      const opacityZeroCount = (html.match(/opacity:\s*0(?![.\d])/gi) || []).length;

      const jsonLdMatches = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      let jsonLdValid = jsonLdMatches.length > 0;
      for (const jm of jsonLdMatches) {
        try {
          JSON.parse(jm[1]);
        } catch {
          jsonLdValid = false;
        }
      }

      // Collect internal links
      const hrefMatches = [...html.matchAll(/href=["'](\/[^"'#?]*)/gi)];
      for (const hm of hrefMatches) {
        if (!hm[1].startsWith('/_next') && !hm[1].startsWith('/images') && !hm[1].startsWith('/logos')) {
          internalTargets.add(hm[1] || '/');
        }
      }

      if (titles.has(title)) {
        titles.get(title).push(fullUrl);
      } else {
        titles.set(title, [fullUrl]);
      }

      if (descriptions.has(description)) {
        descriptions.get(description).push(fullUrl);
      } else {
        descriptions.set(description, [fullUrl]);
      }

      results.push({
        url: fullUrl,
        path: pathname,
        status,
        canonical,
        canonicalMatches,
        hasNoindex,
        title,
        description,
        h1Count,
        headingSkip,
        opacityZeroCount,
        jsonLdValid,
      });
    } catch (err) {
      results.push({
        url: fullUrl,
        path: pathname,
        status: `ERROR: ${err.message}`,
        canonical: null,
        canonicalMatches: false,
        hasNoindex: false,
        title: '',
        description: '',
        h1Count: 0,
        headingSkip: 'ERROR',
        opacityZeroCount: -1,
        jsonLdValid: false,
      });
    }
  }

  // 3. Check Redirects (via Node http.request so custom Host headers are not stripped by Fetch API)
  console.log('🔄 Checking 301/308 Redirect Rules (bare domain, http, trailing slash)...');

  const bareRes = await requestRaw(`${BASE_ORIGIN}/services/website-development-nagpur`, {
    Host: 'bizdevelopment.in',
  });
  const bareRedirectLocation = bareRes.headers.location;
  const bareOk = (bareRes.status === 301 || bareRes.status === 308) && bareRedirectLocation?.startsWith('https://www.bizdevelopment.in/');
  console.log(`  - Bare domain (bizdevelopment.in) -> ${bareRes.status} Location: ${bareRedirectLocation} [${bareOk ? '✅ PASS' : '❌ FAIL'}]`);

  const httpRes = await requestRaw(`${BASE_ORIGIN}/about`, {
    Host: 'www.bizdevelopment.in',
    'X-Forwarded-Proto': 'http',
  });
  const httpRedirectLocation = httpRes.headers.get ? httpRes.headers.get('location') : httpRes.headers.location;
  const httpOk = (httpRes.status === 301 || httpRes.status === 308) && httpRedirectLocation?.startsWith('https://www.bizdevelopment.in/');
  console.log(`  - HTTP request -> ${httpRes.status} Location: ${httpRedirectLocation} [${httpOk ? '✅ PASS' : '❌ FAIL'}]`);

  const slashRes = await requestRaw(`${BASE_ORIGIN}/services/`, {
    Host: 'www.bizdevelopment.in',
    'X-Forwarded-Proto': 'https',
  });
  const slashRedirectLocation = slashRes.headers.location;
  const slashOk = (slashRes.status === 301 || slashRes.status === 308) && !slashRedirectLocation?.endsWith('/');
  console.log(`  - Trailing slash (/services/) -> ${slashRes.status} Location: ${slashRedirectLocation} [${slashOk ? '✅ PASS' : '❌ FAIL'}]\n`);

  // 4. Verify no broken internal route targets
  let brokenInternalLinks = 0;
  for (const target of internalTargets) {
    if (target === '/icon.png' || target === '/favicon.ico' || target === '/manifest.webmanifest') continue;
    const r = await fetch(`${BASE_ORIGIN}${target}`, {
      headers: { host: 'www.bizdevelopment.in', 'x-forwarded-proto': 'https' },
      redirect: 'manual',
    });
    if (r.status >= 400) {
      brokenInternalLinks++;
      console.error(`❌ Broken internal link detected: ${target} -> HTTP ${r.status}`);
    }
  }
  console.log(`🔗 Checked ${internalTargets.size} unique internal targets: ${brokenInternalLinks === 0 ? '✅ 0 BROKEN LINKS' : `❌ ${brokenInternalLinks} BROKEN`}\n`);

  // 5. Output Summary Table
  console.log('📊 SITEMAP URL AUDIT RESULTS:');
  console.log('------------------------------------------------------------------------------------------------------------------------------------------------------------');
  console.log(
    'URL Path'.padEnd(46) +
    'Status'.padEnd(8) +
    'Canonical'.padEnd(12) +
    'NoIndex'.padEnd(10) +
    'H1s'.padEnd(5) +
    'Schema'.padEnd(8) +
    'Op0'.padEnd(5) +
    'H-Order'.padEnd(10) +
    'Title (truncated)'.padEnd(40)
  );
  console.log('------------------------------------------------------------------------------------------------------------------------------------------------------------');

  let allPassed = hasCorrectSitemap && hasAllowAll && bareOk && httpOk && slashOk && brokenInternalLinks === 0;

  for (const r of results) {
    const statusOk = r.status === 200;
    const canOk = r.canonicalMatches;
    const noIndexOk = !r.hasNoindex;
    const h1Ok = r.h1Count === 1;
    const schemaOk = r.jsonLdValid;
    const op0Ok = r.opacityZeroCount === 0;
    const hOrderOk = !r.headingSkip;

    if (!statusOk || !canOk || !noIndexOk || !h1Ok || !schemaOk || !op0Ok || !hOrderOk) {
      allPassed = false;
    }

    console.log(
      r.path.padEnd(46) +
      String(r.status).padEnd(8) +
      (canOk ? '✅ MATCH' : '❌ FAIL').padEnd(12) +
      (noIndexOk ? '✅ NONE' : '❌ NOIND').padEnd(10) +
      (h1Ok ? '1' : `❌ ${r.h1Count}`).padEnd(5) +
      (schemaOk ? '✅ OK' : '❌ BAD').padEnd(8) +
      String(r.opacityZeroCount).padEnd(5) +
      (hOrderOk ? '✅ OK' : `⚠️ ${r.headingSkip}`).padEnd(10) +
      r.title.slice(0, 38).padEnd(40)
    );
  }

  console.log('------------------------------------------------------------------------------------------------------------------------------------------------------------\n');

  let duplicateTitles = 0;
  for (const [title, urlList] of titles.entries()) {
    if (urlList.length > 1) {
      duplicateTitles++;
      allPassed = false;
      console.warn(`⚠️ Duplicate title found for ${urlList.length} URLs: "${title}"`);
      for (const u of urlList) console.warn(`   - ${u}`);
    }
  }

  let duplicateDescriptions = 0;
  for (const [desc, urlList] of descriptions.entries()) {
    if (urlList.length > 1) {
      duplicateDescriptions++;
      allPassed = false;
      console.warn(`⚠️ Duplicate description found for ${urlList.length} URLs: "${desc}"`);
      for (const u of urlList) console.warn(`   - ${u}`);
    }
  }

  if (duplicateTitles === 0 && duplicateDescriptions === 0) {
    console.log('✅ All titles and meta descriptions are 100% UNIQUE across all sitemap pages.\n');
  }

  // 6. Case Study Title & Meta Description Audit
  console.log('📚 Case Study Title & Meta Description Audit:');
  const caseStudies = results.filter((r) => r.path.startsWith('/work/'));
  let caseStudiesPassed = true;
  const caseStudyTitles = new Map();

  for (const cs of caseStudies) {
    const titleLen = cs.title.length;
    const descLen = cs.description.length;
    const tOk = titleLen >= 50 && titleLen <= 60;
    const dOk = descLen >= 140 && descLen <= 160;

    if (!tOk || !dOk) {
      caseStudiesPassed = false;
      allPassed = false;
    }

    if (caseStudyTitles.has(cs.title)) {
      caseStudyTitles.get(cs.title).push(cs.url);
    } else {
      caseStudyTitles.set(cs.title, [cs.url]);
    }

    console.log(
      `  - ${cs.path.padEnd(25)} Title: ${String(titleLen).padStart(2)} chars [${tOk ? '✅ PASS' : '❌ FAIL'}] | ` +
      `Desc: ${String(descLen).padStart(3)} chars [${dOk ? '✅ PASS' : '❌ FAIL'}]`
    );
  }

  let duplicateCaseStudyTitles = 0;
  for (const [t, list] of caseStudyTitles.entries()) {
    if (list.length > 1) {
      duplicateCaseStudyTitles++;
      caseStudiesPassed = false;
      allPassed = false;
      console.warn(`  ❌ Duplicate case study title found: "${t}" across ${list.join(', ')}`);
    }
  }

  if (caseStudies.length > 0 && duplicateCaseStudyTitles === 0 && caseStudiesPassed) {
    console.log(`\n  ✅ All ${caseStudies.length} case study titles (50-60 chars) and meta descriptions (140-160 chars) are 100% compliant and unique.`);
  } else if (caseStudies.length > 0) {
    console.warn(`\n  ⚠️ Some case studies failed title/description length or uniqueness checks.`);
  }

  if (allPassed && duplicateTitles === 0 && caseStudiesPassed) {
    console.log('\n🎉 ALL SITEMAP VERIFICATION CHECKS PASSED PERFECTLY!');
  } else {
    console.error('\n⚠️ Some verification checks require attention.');
    process.exitCode = 1;
  }
}

verifyAll();
