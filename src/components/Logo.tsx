import { LOGO_SVG } from "./logo-svg";
export default function Logo() { return <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: LOGO_SVG }} />; }
