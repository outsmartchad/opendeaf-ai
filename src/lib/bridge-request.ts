import examples from '@/data/bridge-examples.json';

export type Preset = keyof typeof examples;
export type Client = 'curl' | 'javascript' | 'python';

// Only the request text is editable. Never interpolate it into a shell command as syntax.
export function buildRequest(key: Preset, client: Client, text: string): string {
  const preset = examples[key];
  const url = 'http://127.0.0.1:8731' + preset.path;
  const payload = preset.body ? JSON.stringify({ ...preset.body, text }) : '';
  switch (client) {
    case 'curl':
      return 'curl -fsS ' + url + (payload
        ? ' \\\n  -H "Content-Type: application/json" \\\n  --data-binary @- <<\'BODY\'\n' + payload + '\nBODY'
        : '');
    case 'javascript':
      return 'const res = await fetch("' + url + '"' + (payload
        ? ', {\n  method: "POST",\n  headers: { "Content-Type": "application/json" },\n  body: JSON.stringify(' + payload + '),\n}'
        : '') + ');\nif (!res.ok) throw new Error("HTTP " + res.status);\nconsole.log(await res.json());';
    case 'python':
      return 'import json\nfrom urllib.request import Request, urlopen\n\n' +
        (payload ? 'data = ' + JSON.stringify(payload) + '.encode("utf-8")\n' : '') +
        'req = Request("' + url + '"' + (payload ? ',\n    data=data, headers={"Content-Type": "application/json"}' : '') +
        ')\nwith urlopen(req, timeout=30) as res:\n    print(json.load(res))';
  }
}
