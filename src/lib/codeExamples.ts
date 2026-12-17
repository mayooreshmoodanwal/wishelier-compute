import type { CodeExampleTab } from "@/components/CodeTabs";

export const DEVELOPER_CODE_EXAMPLES: CodeExampleTab[] = [
  {
    id: "python",
    label: "Python (HTTP)",
    language: "python",
    filename: "run_agent_sandbox.py",
    note: "Illustrative HTTP requests using standard `requests`. No official `wishelier-sdk` PyPI package is published yet.",
    code: `import os
import requests

API_BASE_URL = os.environ["API_BASE_URL"]  # Configured upon pilot onboarding
API_KEY = os.environ["WISHELIER_API_KEY"]

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json",
}

sandbox_id = None
try:
    # 1. Create an isolated microVM sandbox in Delhi NCR
    create_res = requests.post(
        f"{API_BASE_URL}/v1/sandboxes",
        headers=headers,
        json={"region": "DEL-NCR-01", "vcpu": 2, "memory_gib": 4},
        timeout=30,
    )
    create_res.raise_for_status()
    sandbox_id = create_res.json()["sandbox_id"]

    # 2. Execute a command inside the guest Linux kernel
    exec_res = requests.post(
        f"{API_BASE_URL}/v1/sandboxes/{sandbox_id}/exec",
        headers=headers,
        json={"command": ["python3", "-c", "print('Hello from Wishelier Compute.')"]},
        timeout=60,
    )
    exec_res.raise_for_status()
    result = exec_res.json()
    print("stdout:", result.get("stdout"))
    print("exit_code:", result.get("exit_code"))

    # 3. Pause to stop per-second CPU/RAM compute charges
    pause_res = requests.post(
        f"{API_BASE_URL}/v1/sandboxes/{sandbox_id}/pause",
        headers=headers,
        timeout=15,
    )
    pause_res.raise_for_status()
except requests.RequestException as err:
    print(f"Sandbox request failed: {err}")
finally:
    # 4. Destroy ephemeral sandbox when task completes
    if sandbox_id:
        requests.delete(
            f"{API_BASE_URL}/v1/sandboxes/{sandbox_id}",
            headers=headers,
            timeout=15,
        )`,
  },
  {
    id: "typescript",
    label: "TypeScript (Server)",
    language: "typescript",
    filename: "sandbox-runner.ts",
    note: "Server-side only — never expose WISHELIER_API_KEY in browser-side JavaScript.",
    code: `// Run strictly on the server (Node.js / backend service)
const API_BASE_URL = process.env.API_BASE_URL!;
const WISHELIER_API_KEY = process.env.WISHELIER_API_KEY!;

interface SandboxResponse {
  sandbox_id: string;
  status: string;
}

export async function runIsolatedTask(): Promise<void> {
  const headers = {
    Authorization: \`Bearer \${WISHELIER_API_KEY}\`,
    "Content-Type": "application/json",
  };

  let sandboxId: string | undefined;

  try {
    const createRes = await fetch(\`\${API_BASE_URL}/v1/sandboxes\`, {
      method: "POST",
      headers,
      body: JSON.stringify({
        region: "DEL-NCR-01",
        vcpu: 2,
        memory_gib: 4,
      }),
    });

    if (!createRes.ok) {
      throw new Error(\`Create failed with HTTP \${createRes.status}\`);
    }

    const sandbox = (await createRes.json()) as SandboxResponse;
    sandboxId = sandbox.sandbox_id;

    const execRes = await fetch(
      \`\${API_BASE_URL}/v1/sandboxes/\${sandboxId}/exec\`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          command: ["node", "-e", "console.log('Isolated execution complete')"],
        }),
      }
    );

    if (!execRes.ok) {
      throw new Error(\`Exec failed with HTTP \${execRes.status}\`);
    }

    const output = await execRes.json();
    console.log(output);
  } finally {
    if (sandboxId) {
      await fetch(\`\${API_BASE_URL}/v1/sandboxes/\${sandboxId}\`, {
        method: "DELETE",
        headers,
      });
    }
  }
}`,
  },
  {
    id: "curl",
    label: "REST / cURL",
    language: "bash",
    filename: "lifecycle.sh",
    note: "Illustrative REST endpoints using API_BASE_URL and WISHELIER_API_KEY environment variables.",
    code: `# 1. Create a sandbox (2 vCPU, 4 GiB RAM = ₹9.00/active hour excl. GST)
curl -X POST "$API_BASE_URL/v1/sandboxes" \\
  -H "Authorization: Bearer $WISHELIER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"region": "DEL-NCR-01", "vcpu": 2, "memory_gib": 4}'

# 2. Execute a command inside the microVM
curl -X POST "$API_BASE_URL/v1/sandboxes/<sandbox-id>/exec" \\
  -H "Authorization: Bearer $WISHELIER_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{"command": ["python3", "main.py"]}'

# 3. Pause sandbox (compute charges drop to ₹0.00/sec)
curl -X POST "$API_BASE_URL/v1/sandboxes/<sandbox-id>/pause" \\
  -H "Authorization: Bearer $WISHELIER_API_KEY"

# 4. Resume sandbox
curl -X POST "$API_BASE_URL/v1/sandboxes/<sandbox-id>/resume" \\
  -H "Authorization: Bearer $WISHELIER_API_KEY"

# 5. Destroy sandbox
curl -X DELETE "$API_BASE_URL/v1/sandboxes/<sandbox-id>" \\
  -H "Authorization: Bearer $WISHELIER_API_KEY"`,
  },
];
