import { ogImage, OG_SIZE } from "@/lib/og";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "FinoVeda: your finance back office, kept by the book.";
export default function Image() { return ogImage({ kicker: "FinoVeda Veritas", title: "Your finance back office, kept by the book." }); }
