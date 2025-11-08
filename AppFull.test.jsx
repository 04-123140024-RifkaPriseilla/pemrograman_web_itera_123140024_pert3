// AppFull.test.jsx

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";
import { BookProvider } from "./src/context/BookContext.jsx";

// Mock komponen tambahan untuk pengujian props
function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>;
}

describe("Pengujian Gabungan Komponen App", () => {
  test("0. Aplikasi dapat dirender di dalam BookProvider tanpa error", () => {
    render(
      <BookProvider>
        <App />
      </BookProvider>
    );
    expect(screen.getByTestId("app-root")).toBeInTheDocument();
  });

  test("1. Komponen App dapat dirender tanpa error", () => {
    render(<App />);
    expect(screen.getByTestId("app-root")).toBeInTheDocument();
  });

  test("2. Menampilkan teks utama aplikasi", () => {
    render(<App />);
    const headerText = screen.getByText(/Aplikasi Manajemen Buku Pribadi/i);
    expect(headerText).toBeInTheDocument();
  });

  test("3. Tombol dapat diklik dan mengubah tampilan", () => {
    render(<App />);
    const button = screen.getByRole("button", { name: /tambah/i });
    fireEvent.click(button);
    const updated = screen.getByText(/berhasil ditambahkan/i);
    expect(updated).toBeInTheDocument();
  });

  test("4. Komponen Greeting menerima props dengan benar", () => {
    render(<Greeting name="Dewi" />);
    expect(screen.getByText("Hello, Dewi!")).toBeInTheDocument();
  });

  test("5. Snapshot test komponen App", () => {
    const { asFragment } = render(<App />);
    expect(asFragment()).toMatchSnapshot();
  });
});
