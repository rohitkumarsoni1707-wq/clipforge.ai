import { spawn } from 'child_process';
import config from '../config/index.js';

/**
 * Run a Python script and return parsed JSON output
 */
export function runPythonScript(scriptPath, args = []) {
  return new Promise((resolve, reject) => {
    const proc = spawn(config.processing.pythonPath, [scriptPath, ...args], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', (data) => {
      stdout += data.toString();
    });

    proc.stderr.on('data', (data) => {
      stderr += data.toString();
    });

    proc.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Python script exited with code ${code}: ${stderr}`));
        return;
      }
      try {
        // Try to parse the last JSON object from stdout
        const lines = stdout.trim().split('\n');
        const jsonLine = lines.reverse().find(line => {
          try { JSON.parse(line); return true; } catch { return false; }
        });
        if (jsonLine) {
          resolve(JSON.parse(jsonLine));
        } else {
          resolve({ raw: stdout.trim() });
        }
      } catch (e) {
        resolve({ raw: stdout.trim() });
      }
    });

    proc.on('error', (err) => {
      reject(new Error(`Failed to start Python: ${err.message}. Make sure Python is installed.`));
    });
  });
}
