import test from 'node:test';
import assert from 'node:assert/strict';
import { generateMicrositeFromBrief } from '../src/data/aiBriefEngine.js';
import { parseDesignUrl, convertDesignToMicrosite } from '../src/data/figmaLovableEngine.js';

test('empty and unsupported design links are rejected', () => {
  for (const url of ['', 'not a link', 'ftp://example.org']) assert.equal(parseDesignUrl(url).isValid, false);
});
test('classifies Figma, Lovable and generic links', () => {
  for (const [url, platform] of [['https://figma.com/design/abc/Test','figma'],['https://lovable.dev/projects/demo','lovable'],['https://example.org','generic']]) {
    const result = parseDesignUrl(url);
    assert.equal(result.isValid, true);
    assert.equal(result.platform, platform);
  }
});
test('template conversion returns six distinct editable sections', () => {
  const result = convertDesignToMicrosite('https://figma.com/design/abc/Test', {customTitle:'Demo'});
  assert.equal(result.meta.title, 'Demo');
  assert.equal(result.slides.length, 6);
  assert.equal(result.meta.slidesCount, 6);
  assert.equal(new Set(result.slides.map(s => s.id)).size, 6);
  assert.ok(result.slides.every(s => s.type && s.title));
});
test('brief generation returns consistent section metadata', () => {
  for (const brief of ['', 'Enterprise cloud technology summit', 'Electric vehicle fleet launch']) {
    const result = generateMicrositeFromBrief(brief, {customTitle:'Test microsite'});
    assert.equal(result.meta.title, 'Test microsite');
    assert.ok(result.slides.length > 0);
    assert.equal(result.meta.slideCount, result.slides.length);
    assert.equal(new Set(result.slides.map(s => s.id)).size, result.slides.length);
    assert.ok(result.slides.every(s => s.type && s.title));
  }
});
