const { exec } = require('child_process');

function runCommand(cmd) {
  return new Promise((resolve, reject) => {
    const process = exec(cmd, { cwd: __dirname }, (error, stdout, stderr) => {
      if (error) reject(error);
      else resolve({ stdout, stderr });
    });

    process.stdout.pipe(process.stdout);
    process.stderr.pipe(process.stderr);
  });
}

async function resetDatabase() {
  try {
    console.log('🔹 Cofanie wszystkich migracji...');
    await runCommand('npx sequelize-cli db:migrate:undo:all');

    console.log('🔹 Wykonywanie migracji...');
    await runCommand('npx sequelize-cli db:migrate');

    console.log('🔹 Uruchamianie seedów...');
    await runCommand('npx sequelize-cli db:seed:all');

    console.log('✅ Baza danych zresetowana i gotowa');
    process.exit(0);
  } catch (error) {
    console.error('❌ Błąd przy resetowaniu bazy:', error);
    process.exit(1);
  }
}

resetDatabase();
