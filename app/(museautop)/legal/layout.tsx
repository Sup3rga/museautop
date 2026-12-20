import type {ReactNode} from "react";

export default function LegalLayout({children}: Readonly<{children: ReactNode}>) {
    return <main className="page legal">{children}</main>;
}
