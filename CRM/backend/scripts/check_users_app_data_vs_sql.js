const pool = require('../src/config/db');

(async () => {
  try {
    const [keys] = await pool.execute(
      "SELECT module_key, updated_at FROM app_data WHERE module_key = 'users' OR module_key LIKE 'users_%' ORDER BY module_key"
    );

    const emailMap = new Map();
    for (const row of keys) {
      const [rows] = await pool.execute('SELECT data_json FROM app_data WHERE module_key = ?', [row.module_key]);
      let arr = [];
      try {
        arr = JSON.parse(rows[0]?.data_json || '[]');
      } catch {
        arr = [];
      }
      if (!Array.isArray(arr)) arr = [];
      for (const u of arr) {
        if (!u || !u.email) continue;
        const e = String(u.email).toLowerCase().trim();
        if (!emailMap.has(e)) {
          emailMap.set(e, { keys: new Set(), id: u.id, name: u.name });
        }
        const m = emailMap.get(e);
        m.keys.add(row.module_key);
        if (u.id) m.id = u.id;
        if (u.name) m.name = u.name;
      }
    }

    let sqlUsers = [];
    try {
      const [rows] = await pool.execute('SELECT id, email, full_name, deleted_at FROM users');
      sqlUsers = rows;
    } catch {
      const [rows] = await pool.execute('SELECT id, email, name AS full_name, deleted_at FROM users');
      sqlUsers = rows;
    }

    const sqlByEmail = new Map();
    for (const u of sqlUsers) {
      const e = String(u.email || '').toLowerCase().trim();
      if (e) sqlByEmail.set(e, u);
    }

    const appEmails = [...emailMap.keys()];
    const sqlEmails = [...sqlByEmail.keys()];
    const onlyApp = appEmails.filter((e) => !sqlByEmail.has(e));
    const onlySql = sqlEmails.filter((e) => !emailMap.has(e));
    const both = appEmails.filter((e) => sqlByEmail.has(e));

    console.log('=== APP_DATA KEYS ===');
    if (keys.length === 0) console.log('(none)');
    else keys.forEach((k) => console.log(`  ${k.module_key}  updated: ${k.updated_at}`));

    console.log('\n=== COUNTS ===');
    console.log('Unique emails in app_data:', appEmails.length);
    console.log('Rows in users table:', sqlUsers.length);
    console.log('Active SQL (deleted_at IS NULL):', sqlUsers.filter((u) => !u.deleted_at).length);
    console.log('Email in BOTH:', both.length);
    console.log('ONLY app_data:', onlyApp.length);
    console.log('ONLY SQL:', onlySql.length);

    if (onlyApp.length) {
      console.log('\n--- ONLY app_data (no SQL email) ---');
      onlyApp.forEach((e) => {
        const m = emailMap.get(e);
        console.log(`  ${e}  | keys: ${[...m.keys].join(', ')}  | name: ${m.name || '-'}`);
      });
    }

    if (onlySql.length) {
      console.log('\n--- ONLY SQL (not listed in app_data users keys) ---');
      const show = onlySql.slice(0, 50);
      show.forEach((e) => {
        const u = sqlByEmail.get(e);
        const del = u.deleted_at ? ' [deleted]' : '';
        console.log(`  ${e}  | id: ${u.id}  | ${u.full_name || ''}${del}`);
      });
      if (onlySql.length > 50) console.log(`  ... and ${onlySql.length - 50} more`);
    }

    console.log('\n=== VERDICT ===');
    if (onlyApp.length === 0) {
      console.log('OK: Every app_data user email exists in users table — no import needed for existing.');
    } else {
      console.log('ACTION: Import or create SQL rows for ONLY app_data emails above.');
    }

    process.exit(0);
  } catch (err) {
    console.error('ERR:', err.message);
    process.exit(1);
  }
})();