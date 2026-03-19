import VerifyCode from "@/features/auth/components/VerifyCode ";

export default async function VerifyCodePage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string }>;
}) {
  const { email } = await searchParams;

  return <VerifyCode email={email ?? "example@email.com"} />;
}

