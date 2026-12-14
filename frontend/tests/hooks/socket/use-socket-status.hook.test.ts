import { describe, it, expect, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { useSocketStatus } from "@/features/socketStatus/hooks/use-socket-status.hook";
import { socket } from "@/lib/socket";

jest.mock("@/lib/socket", () => ({
  socket: {
    connected: false,
    on: jest.fn(),
    off: jest.fn(),
  },
}));

describe("use socket status", () => {
  const mockHandlers: Record<string, (...args: unknown[]) => void> = {};

  beforeEach(() => {
    jest.clearAllMocks();

    Object.defineProperty(socket, "connected", {
      configurable: true,
      value: false,
    });

    Object.keys(mockHandlers).forEach((key) => {
      delete mockHandlers[key];
    });

    jest.mocked(socket.on).mockImplementation((event, handler) => {
      mockHandlers[event] = handler as (...args: unknown[]) => void;
      return socket;
    });
  });

  it("returns the initial socket status", () => {
    Object.defineProperty(socket, "connected", {
      configurable: true,
      value: true,
    });

    const { result } = renderHook(() => useSocketStatus());

    expect(result.current.isConnected).toBe(true);
    expect(result.current.connectionError).toBeNull();
  });

  it("sets isConnected to true when socket connects", () => {
    Object.defineProperty(socket, "connected", {
      configurable: true,
      value: false,
    });

    const { result } = renderHook(() => useSocketStatus());

    act(() => {
      mockHandlers.connect();
    });

    expect(result.current.isConnected).toBe(true);
    expect(result.current.connectionError).toBeNull();
  });

  it("sets isConnected to false when socket disconnects", () => {
    Object.defineProperty(socket, "connected", {
      configurable: true,
      value: true,
    });

    const { result } = renderHook(() => useSocketStatus());

    act(() => {
      mockHandlers.disconnect();
    });

    expect(result.current.isConnected).toBe(false);
  });

  it("stores the connection error when connection fails", () => {
    const { result } = renderHook(() => useSocketStatus());

    const error = new Error("Connection failed");

    act(() => {
      mockHandlers.connect_error(error);
    });

    expect(result.current.isConnected).toBe(false);
    expect(result.current.connectionError).toBe(error.message);
  });

  it("clears the connection error when socket reconnects", () => {
    const { result } = renderHook(() => useSocketStatus());
    const error = new Error("Connection failed");

    act(() => {
      mockHandlers.connect_error(error);
    });

    expect(result.current.connectionError).toBe(error.message);

    act(() => {
      mockHandlers.connect();
    });

    expect(result.current.isConnected).toBe(true);
    expect(result.current.connectionError).toBeNull();
  });

  it("removes listeners on unmount", () => {
    const { unmount } = renderHook(() => useSocketStatus());

    const connectHandler = mockHandlers.connect;
    const disconnectHandler = mockHandlers.disconnect;
    const errorHandler = mockHandlers.connect_error;

    unmount();

    expect(socket.off).toHaveBeenCalledWith("connect", connectHandler);
    expect(socket.off).toHaveBeenCalledWith("disconnect", disconnectHandler);
    expect(socket.off).toHaveBeenCalledWith("connect_error", errorHandler);
  });
});
