import { VerifyEmail } from "@/components/auth-forms";
import FallingLeaves from "@/components/falling-leaves";
export const metadata = { title: "Verify email", robots: { index: false } };
export default function Page() {
    return <>
        <FallingLeaves fullScreen shapes={['maple']} />
        <VerifyEmail />
    </>;
}
