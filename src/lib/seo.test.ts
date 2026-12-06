import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PLAYFUL_SEO } from './seo.ts';

const SOCIAL_TEXT =
  'Playful by Smarlify - Free Online Games Hub | CrossyRoad, TrafficRun & Marooned';

const CROSSY_SHARE_IMAGE = '/game-assets/crossy-road.png';

describe('Playful social and SEO copy', () => {
  it('uses Dave’s game list in the title and description', () => {
    assert.equal(PLAYFUL_SEO.title, SOCIAL_TEXT);
    assert.equal(PLAYFUL_SEO.description, SOCIAL_TEXT);
    assert.equal(PLAYFUL_SEO.title.includes('Space Shooter'), false);
    assert.equal(PLAYFUL_SEO.description.includes('Space Shooter'), false);
    assert.equal(PLAYFUL_SEO.title.includes('GTA'), false);
    assert.equal(PLAYFUL_SEO.description.includes('GTA'), false);
    assert.equal(PLAYFUL_SEO.title.startsWith('Playful by Smarlify - Free Online Games Hub | CrossyRoad'), true);
  });

  it('uses the CrossyRoad screenshot for the hub share image', () => {
    assert.equal(PLAYFUL_SEO.ogImage, CROSSY_SHARE_IMAGE);
    assert.equal(PLAYFUL_SEO.twitterImage, CROSSY_SHARE_IMAGE);
    assert.equal(PLAYFUL_SEO.ogImage.includes('gta'), false);
    assert.equal(PLAYFUL_SEO.twitterImage.includes('gta'), false);
  });

  it('does not repeat the old game list in JSON-LD descriptions', () => {
    const structured = JSON.stringify(PLAYFUL_SEO.structuredData);
    assert.equal(structured.includes('Space Shooter'), false);
    assert.equal(structured.includes('Traffic Run, Crossy Road'), false);
  });
});
