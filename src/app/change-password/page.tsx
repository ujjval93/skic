import { TaskResetPassword } from "@clerk/nextjs";

export default function ChangePassword() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 p-4">
      <TaskResetPassword redirectUrlComplete="/sign-in" />
    </main>
  );
}
