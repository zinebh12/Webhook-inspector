import { describe, it, expect, jest } from "@jest/globals";
import { formatTimeAgo } from "@/utils/formatTimeAgo";

describe("formatTimeAgo", () => {
  const mockCurrentDate = new Date("2026-12-14T12:00:00Z");

  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(mockCurrentDate);
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("returns just now for a date object less than a minute ago", () => {
    const date = new Date("2026-12-14T11:59:30Z");
    expect(formatTimeAgo(date)).toBe("just now");
  });

  it("accepts a date string", () => {
    const date = "2026-12-14T11:59:30Z";
    expect(formatTimeAgo(date)).toBe("just now");
  });

  it("returns minutes ago", () => {
    const date = new Date("2026-12-14T11:55:00Z");
    expect(formatTimeAgo(date)).toBe("5 minutes ago");
  });

  it("returns hours ago", () => {
    const date = new Date("2026-12-14T10:00:00Z");
    expect(formatTimeAgo(date)).toBe("2 hours ago");
  });

  it("returns days ago", () => {
    const date = new Date("2026-12-12T10:00:00Z");
    expect(formatTimeAgo(date)).toBe("2 days ago");
  });

  it("returns months ago", () => {
    const date = new Date("2026-10-14T10:00:00Z");
    expect(formatTimeAgo(date)).toBe("2 months ago");
  });

  it("returns years ago", () => {
    const date = new Date("2024-12-14T10:00:00Z");
    expect(formatTimeAgo(date)).toBe("2 years ago");
  });

  it("uses one format per unit", () => {
    const date = new Date("2026-12-14T11:00:00Z");
    expect(formatTimeAgo(date)).toBe("1 hour ago");
  });
});
