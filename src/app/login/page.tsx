import { LoginForm } from "@/features/auth/components/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="flex min-h-screen items-center justify-center bg-transparent relative overflow-hidden selection:bg-blue-500/30">
      {/* Dynamic Background Effects */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[160px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[160px] rounded-full animate-pulse [animation-delay:2s]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-indigo-600/5 blur-[120px] rounded-full" />
      
      <div className="w-full max-w-md relative z-10 p-6">
        <LoginForm initialError={params.error} initialMessage={params.message} />
        
        <div className="mt-12 flex items-center justify-center gap-6">
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Secured by Supabase</p>
          <div className="w-1 h-1 bg-white/10 rounded-full" />
          <p className="text-[10px] font-bold text-gray-600 uppercase tracking-widest">Next.js 16 Ready</p>
        </div>
      </div>
    </div>
  );
}
