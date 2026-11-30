import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source=JSON.parse(readFileSync(new URL('../../frontend/themes.json',import.meta.url),'utf8'));
const built=JSON.parse(readFileSync(new URL('../../custom_components/retro_space_ui/frontend/themes.json',import.meta.url),'utf8'));
const luminance=hex=>{
  const rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)/255);
  const linear=rgb.map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
  return linear.reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
};
const contrast=(a,b)=>{
  const values=[luminance(a),luminance(b)].sort((x,y)=>x-y);
  return (values[1]+.05)/(values[0]+.05);
};

test('built theme definitions exactly match editable source',()=>{
  assert.deepEqual(built,source);
});

test('all ten theme definitions explicitly pair readable input foreground and background tokens',()=>{
  assert.equal(Object.keys(source).length,10);
  for(const [name,theme] of Object.entries(source)){
    assert.equal(theme['ha-color-form-background'],theme['card-background-color'],name);
    assert.equal(theme['ha-color-form-background-hover'],theme['card-background-color'],name);
    assert.equal(theme['input-fill-color'],theme['card-background-color'],name);
    assert.equal(theme['input-ink-color'],theme['primary-text-color'],name);
    assert.equal(theme['input-label-ink-color'],theme['secondary-text-color'],name);
    assert.equal(theme['ha-color-text-secondary'],theme['secondary-text-color'],name);
    assert.ok(contrast(theme['primary-text-color'],theme['ha-color-form-background'])>=4.5,name);
    assert.ok(contrast(theme['input-label-ink-color'],theme['input-fill-color'])>=4.5,name+' label');
  }
});

test('Mars secondary text remains readable on both the red page and cream cards',()=>{
  const theme=source['Retro Space - Mars Modern'];
  for(const background of ['primary-background-color','card-background-color']){
    assert.ok(contrast(theme['secondary-text-color'],theme[background])>=4.5,background);
  }
  assert.equal(theme['primary-background-color'],'#e9402d');
  assert.equal(theme['card-background-color'],'#ffedbd');
});
