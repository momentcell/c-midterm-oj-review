# -*- coding: utf-8 -*-
"""
可选本地离线 GCC 判题服务（纯 Python 3 标准库，仅监听 127.0.0.1）。
自动在 PATH 及常见 Windows/macOS/Linux 路径（MSYS2、Dev-C++、Code::Blocks 等）中探测 gcc/clang。
"""
import argparse
import difflib
import http.server
import json
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import threading
import time
import webbrowser

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SITE_DIR = os.path.dirname(SCRIPT_DIR)

MAX_BODY_BYTES = 128 * 1024      # 128 KB
MAX_OUTPUT_BYTES = 256 * 1024    # 256 KB
COMPILE_TIMEOUT_SEC = 6.0
DEFAULT_RUN_TIMEOUT_MS = 2000


def find_compiler():
    """Find gcc (or clang) on PATH or common student IDE installation directories."""
    for name in ('gcc', 'cc', 'clang'):
        p = shutil.which(name)
        if p:
            return p

    common_windows = [
        r'C:\msys64\ucrt64\bin\gcc.exe',
        r'C:\msys64\mingw64\bin\gcc.exe',
        r'C:\Program Files (x86)\Dev-Cpp\MinGW64\bin\gcc.exe',
        r'C:\Program Files\Dev-Cpp\MinGW64\bin\gcc.exe',
        r'C:\Dev-Cpp\MinGW64\bin\gcc.exe',
        r'C:\Program Files\CodeBlocks\MinGW\bin\gcc.exe',
        r'C:\Program Files (x86)\CodeBlocks\MinGW\bin\gcc.exe',
        r'C:\MinGW\bin\gcc.exe',
        r'C:\TDM-GCC-64\bin\gcc.exe',
    ]
    for path in common_windows:
        if os.path.isfile(path):
            return path
    return None


COMPILER_PATH = find_compiler()
COMPILER_VERSION = ''
if COMPILER_PATH:
    try:
        out = subprocess.check_output(
            [COMPILER_PATH, '--version'],
            stderr=subprocess.STDOUT, text=True, encoding='utf-8', errors='replace', timeout=5
        )
        COMPILER_VERSION = out.splitlines()[0].strip() if out else os.path.basename(COMPILER_PATH)
    except Exception:
        COMPILER_VERSION = os.path.basename(COMPILER_PATH)


def normalize_lines(s: str):
    s = s.replace('\r\n', '\n').replace('\r', '\n')
    lines = s.split('\n')
    while lines and lines[-1] == '':
        lines.pop()
    return lines


def judge_output(actual: str, expected: str):
    act_lines = normalize_lines(actual)
    exp_lines = normalize_lines(expected)

    # Strict check (allow ignoring trailing spaces on each line? Wait: OJ PE detects trailing spaces!)
    if act_lines == exp_lines:
        return 'AC', []

    # Check if ignoring line-end trailing spaces and blank-line count / whitespace yields identical tokens
    act_tokens = actual.split()
    exp_tokens = expected.split()
    diff_rows = []
    max_len = max(len(act_lines), len(exp_lines))
    for i in range(max_len):
        e = exp_lines[i] if i < len(exp_lines) else None
        a = act_lines[i] if i < len(act_lines) else None
        if e != a:
            diff_rows.append({'line': i + 1, 'expected': e, 'actual': a})

    if act_tokens == exp_tokens:
        return 'PE', diff_rows[:30]
    return 'WA', diff_rows[:30]


def run_local_gcc(code: str, stdin_text: str, expected: str, mode: str, time_limit_ms: int):
    if not COMPILER_PATH:
        return {
            'verdict': 'ERR',
            'message': '未在系统中找到 gcc/clang 编译器，可切换至页面内置的云端 GCC 引擎继续判题。'
        }

    time_limit_s = max(0.5, min(5.0, (time_limit_ms or DEFAULT_RUN_TIMEOUT_MS) / 1000.0))

    with tempfile.TemporaryDirectory(prefix='c_oj_') as tmpdir:
        c_file = os.path.join(tmpdir, 'main.c')
        exe_file = os.path.join(tmpdir, 'main.exe' if os.name == 'nt' else 'main')
        with open(c_file, 'w', encoding='utf-8') as f:
            f.write(code)

        # Compile
        t0 = time.perf_counter()
        try:
            comp = subprocess.run(
                [COMPILER_PATH, '-O2', '-Wall', '-Wextra', '-std=c11', c_file, '-o', exe_file, '-lm'],
                capture_output=True, text=True, encoding='utf-8', errors='replace',
                timeout=COMPILE_TIMEOUT_SEC
            )
        except subprocess.TimeoutExpired:
            return {'verdict': 'CE', 'compileLog': '编译超时（超过 6 秒）。'}

        compile_log = (comp.stderr or comp.stdout or '').replace(c_file, 'main.c').strip()
        if comp.returncode != 0:
            return {
                'verdict': 'CE',
                'compileLog': compile_log,
                'elapsedMs': int((time.perf_counter() - t0) * 1000)
            }

        # Run
        run_stdin = stdin_text.replace('\r\n', '\n').replace('\r', '\n')
        if run_stdin and not run_stdin.endswith('\n'):
            run_stdin += '\n'

        t1 = time.perf_counter()
        try:
            proc = subprocess.run(
                [exe_file],
                input=run_stdin.encode('utf-8'),
                capture_output=True,
                timeout=time_limit_s
            )
        except subprocess.TimeoutExpired:
            return {
                'verdict': 'TLE',
                'compileLog': compile_log,
                'elapsedMs': int(time_limit_s * 1000),
                'stderr': f'程序运行超过 {int(time_limit_s * 1000)} ms（请检查是否存在死循环或缺少 EOF 判断）'
            }

        elapsed_ms = int((time.perf_counter() - t1) * 1000)
        stdout_bytes = proc.stdout[:MAX_OUTPUT_BYTES]
        stderr_bytes = proc.stderr[:MAX_OUTPUT_BYTES]
        truncated = len(proc.stdout) > MAX_OUTPUT_BYTES

        actual = stdout_bytes.decode('utf-8', errors='replace')
        err_out = stderr_bytes.decode('utf-8', errors='replace')
        if truncated:
            actual += '\n...[输出超过 256KB 已截断]'

        if proc.returncode != 0:
            return {
                'verdict': 'RE',
                'exitCode': proc.returncode,
                'compileLog': compile_log,
                'stdout': actual,
                'stderr': err_out or f'程序异常退出（退出码 {proc.returncode}，请检查数组越界、除零或空指针）',
                'elapsedMs': elapsed_ms
            }

        if mode == 'custom' or expected is None or expected == '':
            return {
                'verdict': 'RUN',
                'compileLog': compile_log,
                'stdout': actual,
                'stderr': err_out,
                'elapsedMs': elapsed_ms
            }

        verdict, diff_rows = judge_output(actual, expected)
        return {
            'verdict': verdict,
            'compileLog': compile_log,
            'stdout': actual,
            'stderr': err_out,
            'diff': diff_rows,
            'elapsedMs': elapsed_ms
        }


class OJHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=SITE_DIR, **kwargs)

    def log_message(self, format, *args):
        # Clean concise log
        sys.stdout.write('[LocalJudge] %s\n' % (format % args))

    def _send_json(self, code: int, data: dict):
        body = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.end_headers()

    def do_GET(self):
        if self.path.split('?')[0] == '/api/health':
            self._send_json(200, {
                'ok': bool(COMPILER_PATH),
                'compiler': COMPILER_VERSION or '未检测到 gcc',
                'engine': 'local-gcc'
            })
            return
        super().do_GET()

    def do_POST(self):
        if self.path.split('?')[0] != '/api/judge':
            self._send_json(404, {'error': 'Not Found'})
            return
        try:
            length = int(self.headers.get('Content-Length', '0'))
        except ValueError:
            length = 0
        if length <= 0 or length > MAX_BODY_BYTES:
            self._send_json(400, {'verdict': 'ERR', 'message': '请求体为空或超过 128 KB 限制'})
            return

        raw = self.rfile.read(length)
        try:
            req = json.loads(raw.decode('utf-8'))
        except Exception:
            self._send_json(400, {'verdict': 'ERR', 'message': '无效的 JSON 请求'})
            return

        code = str(req.get('code', ''))
        stdin_text = str(req.get('stdin', ''))
        expected = req.get('expected', None)
        mode = str(req.get('mode', 'judge'))
        time_limit = int(req.get('timeLimitMs', DEFAULT_RUN_TIMEOUT_MS))

        result = run_local_gcc(code, stdin_text, expected, mode, time_limit)
        self._send_json(200, result)


def pick_port(preferred: int) -> int:
    for port in range(preferred, preferred + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('127.0.0.1', port))
                return port
            except OSError:
                continue
    return preferred


def main():
    parser = argparse.ArgumentParser(description='C 语言期中复习工作台 · 本地 GCC 判题服务')
    parser.add_argument('--port', type=int, default=8765, help='监听端口（默认 8765）')
    parser.add_argument('--no-open', action='store_true', help='不自动打开浏览器')
    args = parser.parse_args()

    port = pick_port(args.port)
    server = http.server.ThreadingHTTPServer(('127.0.0.1', port), OJHandler)
    url = f'http://127.0.0.1:{port}/'
    print('=' * 56)
    print('  C 语言期中上机复习工作台 · 本地 GCC 判题服务已启动')
    print(f'  访问地址: {url}')
    print(f'  本机编译器: {COMPILER_VERSION or "未找到 gcc（将自动回退云端编译）"}')
    print('  按 Ctrl+C 可停止服务')
    print('=' * 56)

    if not args.no_open:
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\n服务已停止。')
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
