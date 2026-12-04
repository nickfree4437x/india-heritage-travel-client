import Image from "next/image";
import Link from "next/link";

export default function FooterLogo() {
  return (
    <div className="flex justify-center sm:justify-start">
      <Link href="/" aria-label="India Heritage Travel Home">
        <Image
          src="https://res.cloudinary.com/dhfsyt4x9/image/upload/v1779742948/logo2_yhlwmt.png"
          alt="India Heritage Travel"
          width={220}
          height={100}
          className="mb-6 w-auto h-auto"
          style={{ maxWidth: "250px" }}
          priority
        />
      </Link>
    </div>
  );
}