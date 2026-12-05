import { describe, expect, it, vi } from "vitest";
import { boundedJson, safeInternalPath } from "../../src/server/security";

const endpoint = "https://rycode.example/api/leads";

describe("Bounded request bodies", () => {
  it("parses JSON with a case-insensitive media type and parameters", async () => {
    const request = new Request(endpoint, {
      method: "POST",
      headers: { "content-type": "Application/JSON; charset=utf-8" },
      body: '{"name":"رایکد"}',
    });
    await expect(boundedJson(request)).resolves.toEqual({ name: "رایکد" });
    expect(request.body?.locked).toBe(false);
  });

  it("rejects a different media type with a JSON-looking parameter", async () => {
    const request = new Request(endpoint, {
      method: "POST",
      headers: { "content-type": "text/plain; profile=application/json" },
      body: "{}",
    });
    await expect(boundedJson(request)).rejects.toMatchObject({ status: 415 });
  });

  it("counts bytes for streamed requests and cancels oversized bodies", async () => {
    const cancel = vi.fn();
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('"فارسی'));
        controller.enqueue(new TextEncoder().encode(' رایکد"'));
      },
      cancel,
    });
    const request = new Request(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: stream,
      duplex: "half",
    } as RequestInit);
    await expect(boundedJson(request, 15)).rejects.toMatchObject({
      status: 413,
    });
    expect(cancel).toHaveBeenCalledOnce();
    expect(request.body?.locked).toBe(false);
  });
});

describe("Normalized internal paths", () => {
  it("rejects a normalized path with a network-path prefix", () => {
    expect(() => safeInternalPath("/folder/..//")).toThrow();
  });

  it("preserves a normal relative redirect with query and fragment", () => {
    expect(safeInternalPath("/folder/../services?q=build#process")).toBe(
      "/services?q=build#process",
    );
  });
});
