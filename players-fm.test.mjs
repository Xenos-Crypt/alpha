import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileKind, pickNext } from './players-fm.js';
test('only sound files', () => { assert.equal(fileKind('My Song.MP3'), 'mp3'); assert.equal(fileKind('a.wav'), 'wav'); for (const f of ['x.exe', 'x.mp3.html', 'mp3', '']) assert.equal(fileKind(f), null); });
test('every song gets its turn before any comes round again', () => {
  const l = [1, 2, 3].map(id => ({ id })); let heard = []; for (let i = 0; i < 3; i++) heard.push(pickNext(l, heard).id); assert.deepEqual([...heard].sort(), [1, 2, 3]);
  for (let i = 0; i < 20; i++) assert.notEqual(pickNext(l, heard).id, heard.at(-1)); assert.equal(pickNext([{ id: 9 }], [9]).id, 9); assert.equal(pickNext([], []), null);
});
test('the database, not the game, holds the rules: closed tables, signed-in people only, one song, admin decides', () => {
  const sql = readFileSync('players-fm.sql', 'utf8'); assert.match(sql, /revoke all on public\.player_songs/); assert.match(sql, /'player-songs', false/); assert.match(sql, /song_allowance\(\).*select 1;/);
  for (const f of sql.matchAll(/create or replace function public\.(\w+)/g)) assert.ok(new RegExp(`'${f[1]}\\(`).test(sql.slice(sql.indexOf('foreach f'))), f[1] + ' is closed to strangers');
  assert.doesNotMatch(sql, /for update to/, 'a file can never be swapped after it was approved');
});
