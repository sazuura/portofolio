import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "./Badge";
import { Button } from "./Button";
import { Input } from "./Input";
import { Pill } from "./Pill";
import { Textarea } from "./Textarea";

describe("Reusable Atom components", () => {
  it("renders Button as native button, Router Link, and anchor", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <MemoryRouter>
        <Button variant="accent" onClick={onClick}>
          Submit
        </Button>
        <Button variant="pill" to="/karya/web-uiux">
          Back
        </Button>
        <Button variant="ghost" href="https://example.com" className="video-yt-link">
          External
        </Button>
      </MemoryRouter>
    );

    const btn = screen.getByRole("button", { name: "Submit" });
    expect(btn).toHaveClass("btn-accent");
    await user.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    const link = screen.getByRole("link", { name: "Back" });
    expect(link).toHaveAttribute("href", "/karya/web-uiux");
    expect(link).toHaveClass("back-pill");

    const external = screen.getByRole("link", { name: "External" });
    expect(external).toHaveAttribute("href", "https://example.com");
  });

  it("renders Input and Textarea with labels and accessible error alerts", () => {
    render(
      <>
        <Input id="name" label="Nama" error="Nama wajib diisi." />
        <Textarea id="msg" label="Pesan" error="Pesan wajib diisi." />
      </>
    );

    expect(screen.getByLabelText("Nama")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByLabelText("Pesan")).toHaveAttribute("aria-invalid", "true");
    expect(screen.getAllByRole("alert")).toHaveLength(2);
  });

  it("renders Badge and Pill variants", () => {
    render(
      <>
        <Badge variant="video-yt">✓ YouTube</Badge>
        <Pill variant="primary">Video Editing</Pill>
      </>
    );

    expect(screen.getByText("✓ YouTube")).toHaveClass("video-badge", "video-badge--yt");
    expect(screen.getByText("Video Editing")).toHaveClass("interest-chip", "interest-chip--primary");
  });
});
