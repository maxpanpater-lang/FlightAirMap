const fs = require('node:fs');
const assert = require('node:assert/strict');
const {DatabaseSync} = require('node:sqlite');
const db = new DatabaseSync(':memory:');
const cols = ['flightaware_id','ident','date','latitude','longitude','altitude'];
for (const name of ['spotter_live','spotter_output','spotter_archive']) {
  const sql = fs.readFileSync((process.argv[2] || 'db')+'/'+name+'.sql','utf8');
  const fields = [...sql.matchAll(/^\s*\x60(\w+)\x60/gm)].map(m=>m[1]);
  for (const col of cols) assert(fields.includes(col),name+' missing '+col);
  db.exec('CREATE TABLE '+name+' ('+cols.join(',')+')');
  const add = db.prepare('INSERT INTO '+name+' VALUES (?,?,?,?,?,?)');
  add.run('fixture-1','DEMO01','2026-01-01 10:00:00',52.46,9.68,1200);
  add.run('fixture-1','DEMO01','2026-01-01 10:01:00',52.48,9.71,1800);
  assert.equal(db.prepare('SELECT altitude FROM '+name+' WHERE ident=? ORDER BY date DESC LIMIT 1').get('DEMO01').altitude,1800);
  assert.equal(db.prepare('SELECT COUNT(DISTINCT flightaware_id) AS n FROM '+name).get().n,1);
  console.log(name+' PASS (six-column projection only)');
}
db.close();
